"""Capture or verify all 29 Basement Circuit session scores and full stereo masters."""
import argparse
import gzip
import hashlib
import http.server
import json
import os
from pathlib import Path
import shutil
import subprocess
import tempfile
import threading
from functools import partial

from playwright.sync_api import sync_playwright

TESTS = Path(__file__).resolve().parent
BASELINE_MANIFEST = '0a8e8b316e08b5d1562fa045940548b588b739b0c8d74d01ce44530828ad6a3e'


def digest(data):
    return hashlib.sha256(data).hexdigest()


def validate_baseline(root):
    manifest = (root / 'CHECKSUMS.sha256').read_bytes()
    if digest(manifest) != BASELINE_MANIFEST:
        raise ValueError('Capture requires the verified original v0.19.0 release.')
    for line in manifest.decode().splitlines():
        expected, name = line.split(maxsplit=1)
        if digest((root / name).read_bytes()) != expected:
            raise ValueError(f'Baseline file differs: {name}')


class StaticServer(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def snapshot(page, index):
    page.select_option('#song18', str(index))
    # The transport button can be outside the viewport after it switches tabs.
    page.evaluate("document.querySelector('#cue18').click()")
    page.wait_for_function('''() => RNR_WORKSHOP.state.mixedMaster &&
        RNR_WORKSHOP.getTransportState().transportState === 'playing' ''')
    page.evaluate('RNR_WORKSHOP.stopPlay()')
    score = page.evaluate('JSON.stringify(RNR_WORKSHOP.state.song)')
    details = page.evaluate('''async () => {
        const {title, seed, mixedMaster: mix, stemBundle: bundle} = RNR_WORKSHOP.state;
        const hash = async view => Array.from(new Uint8Array(await crypto.subtle.digest(
            'SHA-256', view))).map(byte => byte.toString(16).padStart(2,'0')).join('');
        return {title, seed, frames: mix.left.length, rate: mix.sampleRate,
            presets: bundle.actualPresets, float32_left: await hash(mix.left),
            float32_right: await hash(mix.right),
            wav_sha256: await hash(RockNRollaEngine.encodeStereoWAV(mix.left,mix.right,mix.sampleRate))};
    }''')
    details['score_sha256'] = digest(score.encode())
    if details['frames'] == 0 or details['rate'] != 44100:
        raise ValueError(f'Unexpected audio format: {details}')
    return score.encode(), details


def ffmpeg(*args):
    subprocess.run(['ffmpeg', '-nostdin', '-hide_banner', '-loglevel', 'error', '-y', *args], check=True)


def archive(page, directory, prefix, score, details):
    with tempfile.TemporaryDirectory() as tmp:
        wav = Path(tmp) / 'master.wav'
        # Exercise the application's public WAV export, then verify it against playback.
        with page.expect_download() as download:
            page.evaluate("document.querySelector('#exportWavBtn').click()")
        download.value.save_as(wav)
        if digest(wav.read_bytes()) != details['wav_sha256']:
            raise ValueError('WAV export differs from playback')
        flac = directory / f'{prefix}.flac'
        ffmpeg('-i', str(wav), '-map_metadata', '-1', '-c:a', 'flac', '-compression_level', '5', str(flac))
        raw = Path(tmp) / 'decoded.pcm'
        ffmpeg('-i', str(flac), '-f', 's16le', str(raw))
        if digest(raw.read_bytes()) != digest(wav.read_bytes()[44:]):
            raise ValueError('Lossless FLAC round trip failed')
        details['flac_sha256'] = digest(flac.read_bytes())
    (directory / f'{prefix}.json.gz').write_bytes(gzip.compress(score, mtime=0))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--root', type=Path, default=TESTS.parent)
    parser.add_argument('--fixtures', type=Path, default=TESTS / 'fixtures/v019_baseline')
    parser.add_argument('--capture', action='store_true', help='Capture using an intact v0.19.0 installation')
    args = parser.parse_args()
    root, directory = args.root.resolve(), args.fixtures.resolve()
    manifest = directory / 'manifest.json'
    if args.capture:
        validate_baseline(root)
        if manifest.exists():
            parser.error('Existing baseline manifest is immutable. Use a new --fixtures directory.')
        directory.mkdir(parents=True, exist_ok=True)
        records = {'source_manifest_sha256': BASELINE_MANIFEST, 'sessions': {}}
    else:
        records = json.loads(manifest.read_text())
        if records['source_manifest_sha256'] != BASELINE_MANIFEST:
            raise ValueError('Fixture manifest was captured from an unexpected baseline')

    with http.server.ThreadingHTTPServer(('127.0.0.1', 0), partial(StaticServer, directory=root)) as server:
        threading.Thread(target=server.serve_forever, daemon=True).start()
        origin = f'http://127.0.0.1:{server.server_port}'
        with sync_playwright() as pw:
            browser = pw.chromium.launch(executable_path=os.getenv('CHROME17') or shutil.which('chromium'),
                args=['--disable-dev-shm-usage', '--disable-gpu', '--mute-audio'])
            page = browser.new_page(accept_downloads=True)
            page.set_default_timeout(240000)
            page.route('**/*', lambda route: route.continue_() if route.request.url.startswith(origin + '/') else route.abort())
            errors = []
            page.on('pageerror', lambda e: errors.append(str(e)))
            page.goto(origin)
            page.wait_for_function('window.RNR_WORKSHOP?.state.mixedMaster != null')
            if args.capture:
                records['chromium'] = browser.version
            for index in range(29):
                prefix = f'session_{index + 1:02d}'
                score, details = snapshot(page, index)
                if errors:
                    raise RuntimeError(errors)
                if args.capture:
                    archive(page, directory, prefix, score, details)
                    records['sessions'][prefix] = details
                else:
                    expected = records['sessions'][prefix]
                    for key, value in details.items():
                        if value != expected[key]:
                            raise ValueError(f'{prefix} {key}: expected {expected[key]}, got {value}')
                    if gzip.decompress((directory / f'{prefix}.json.gz').read_bytes()) != score:
                        raise ValueError(f'{prefix}: stored score differs')
                    if digest((directory / f'{prefix}.flac').read_bytes()) != expected['flac_sha256']:
                        raise ValueError(f'{prefix}: stored master differs')
                print(f'{prefix} {details["title"]} {details["frames"]} frames', flush=True)
            browser.close()
    if args.capture:
        manifest.write_text(json.dumps(records, indent=2) + '\n')
    print('PASS 29 complete scores and stereo masters')


if __name__ == '__main__':
    main()
