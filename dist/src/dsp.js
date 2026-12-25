import {eraMix,eraTarget} from "./eras.js";
import {printRecord} from "./studio.js";
// Rock N Rolla Song Workshop v0.12.0 — Room DSP, Mix/Master Pipeline, WAV Encoder & Trustworthy QA

import { clamp } from "./composer.js";

export function applyRoomDSP(L, R, sr, roomId) {
  const len = L.length;
  if (roomId === "surf_spring_tank") {
    const d1 = Math.floor(0.039 * sr), d2 = Math.floor(0.067 * sr);
    for (let i = d2; i < len; i++) {
      const wetL = L[i - d1] * 0.34 - R[i - d2] * 0.22;
      const wetR = R[i - d1] * 0.34 + L[i - d2] * 0.22;
      L[i] += wetL; R[i] += wetR;
    }
  } else if (roomId === "sun_slapback_tape") {
    const d = Math.floor(0.095 * sr);
    for (let i = d; i < len; i++) {
      L[i] += L[i - d] * 0.26;
      R[i] += R[i - d] * 0.26;
    }
  } else if (roomId === "parlor_1910_horn") {
    let lp = 0;
    for (let i = 0; i < len; i++) {
      const m = (L[i] + R[i]) * 0.5;
      lp = lp + 0.38 * (m - lp);
      L[i] = R[i] = lp;
    }
  } else if (roomId === "hiphop_12bit_vinyl") {
    let holdL = 0, holdR = 0;
    for (let i = 0; i < len; i++) {
      if ((i & 1) === 0) {
        holdL = Math.round(L[i] * 256) / 256;
        holdR = Math.round(R[i] * 256) / 256;
      }
      L[i] = holdL; R[i] = holdR;
    }
  }
}

// Stereo BS.1770 meter. Recalculate K-weighting for the actual sample rate.
// Store only 100 ms energies, then gate overlapping 400 ms blocks.
function integratedLoudness(left, right, sr) {
  const k = Math.tan(Math.PI * 1681.974450955533 / sr);
  const r = k / 0.7071752369554196;
  const d = 1 + r + k*k;
  const vh = 10 ** (3.999843853973347 / 20);
  const vb = vh ** 0.4996667741545416;
  const b0 = (vh + vb*r + k*k)/d, b1 = 2*(k*k - vh)/d, b2 = (vh - vb*r + k*k)/d;
  const a1 = 2*(k*k - 1)/d, a2 = (1 - r + k*k)/d;
  const h = Math.tan(Math.PI * 38.13547087602444 / sr);
  const q = h / 0.5003270373238773;
  const c1 = 2*(h*h - 1)/(1 + q + h*h), c2 = (1 - q + h*h)/(1 + q + h*h);
  const hop = Math.round(sr * 0.1);
  const hops = Math.max(4, Math.floor(left.length / hop));
  const energy = new Float64Array(hops);
  for (const channel of [left, right]) {
    let s1=0, s2=0, t1=0, t2=0;
    for (let j=0, i=0; j<hops; j++) {
      const stop = Math.min(channel.length, i+hop);
      let sum = 0;
      for (; i<stop; i++) {
        const x = channel[i];
        const y = b0*x+s1;
        s1 = b1*x-a1*y+s2;
        s2 = b2*x-a2*y;
        const z = y+t1;
        t1 = -2*y-c1*z+t2;
        t2 = y-c2*z;
        sum += z*z;
      }
      energy[j] += sum / (4*hop);
    }
  }
  const absolute = 10 ** ((-70 + 0.691) / 10);
  function gated(threshold) {
    let count=0, sum=0;
    for (let j=3; j<hops; j++) {
      const v = energy[j]+energy[j-1]+energy[j-2]+energy[j-3];
      if (v>threshold) { count++; sum+=v; }
    }
    return count ? sum/count : 0;
  }
  const mean = gated(absolute);
  return mean ? 10*Math.log10(gated(Math.max(absolute,mean/10))) - 0.691 : -Infinity;
}

// Estimate reconstructed peaks between hot samples using three fractional phases.
// A 24-tap windowed sinc and a small safety margin cover musical transients.
const phases=[.25,.5,.75].map(f=>{
  const weights=Array.from({length:24},(_,j)=>{
    const t=Math.PI*(j-11-f);
    return Math.sin(t)/t*(.5+.5*Math.cos(t/12));
  });
  const sum=weights.reduce((a,b)=>a+b);
  return weights.map(v=>v/sum);
});
function reconstructedPeak(l,r,i,pk){
  for(const coeff of phases){
    let x=0,y=0;
    for(let j=0;j<24;j++){x+=coeff[j]*l[i+j-11];y+=coeff[j]*r[i+j-11];}
    pk=Math.max(pk,Math.abs(x),Math.abs(y));
  }
  return pk;
}
// Unity below threshold. Anticipate peaks with a reverse envelope and
// release the linked stereo gain over 65 ms to avoid clipping transients.
function masterGain(left, right, sr, gain, peak, ceiling, fast=false) {
  if (gain*peak <= ceiling*.50) {
    for (let i=0; i<left.length; i++) { left[i]*=gain; right[i]*=gain; }
    return;
  }
  // Store only pages that require attenuation. Below the ceiling, neither
  // an attack sample nor its monotonically decaying release can change gain.
  // Compare after Float32 rounding to preserve the original limiter exactly.
  const env = new Array(Math.ceil(left.length / 1024));
  const attack = Math.exp(-1/(sr*(fast?.00065:.004))), release = Math.exp(-1/(sr*(fast?.008:.065)));
  let p = 0;
  for (let i=left.length-1; i>=0; i--) {
    let pk = Math.max(Math.abs(left[i]), Math.abs(right[i]));
    if(i>=11 && i+12<left.length && Math.max(pk,Math.abs(left[i+1]),Math.abs(right[i+1]))*gain>ceiling*.56)
      pk=reconstructedPeak(left,right,i,pk);
    p = Math.max(p*attack,pk);
    const value = Math.fround(p);
    if (value*gain>ceiling) {
      const page = env[i>>>10] ??= new Float32Array(1024);
      page[i&1023] = value;
    }
  }
  p=0;
  for (let i=0; i<left.length; i++) {
    p = Math.max(env[i>>>10]?.[i&1023] ?? 0, p*release);
    const g = p*gain>ceiling ? ceiling/p : gain;
    left[i]*=g;
    right[i]*=g;
  }
}

export function mixAndMasterStems(bundle, mixOpts) {
  const opts = mixOpts || {};
  const masterVol = typeof opts.masterVolume === "number" ? opts.masterVolume : 0.88;
  const width = typeof opts.stereoWidth === "number" ? opts.stereoWidth : 1.0;
  const normalizeLufs = opts.normalizeLufs !== false;
  const recording=opts.recording||bundle.recording;
  const mode=opts.eraMode??bundle.eraMode;
  const match=opts.matchLevel??bundle.matchLevel;
  const targetLufs = typeof opts.targetLufs === "number" ? opts.targetLufs : mode?eraTarget(recording):-14.0;
  const inst = opts.instruments || {
    lead: { vol: 1, muted: false, solo: false },
    chords: { vol: 1, muted: false, solo: false },
    bass: { vol: 1, muted: false, solo: false },
    drums: { vol: 1, muted: false, solo: false }
  };

  const anySolo = Object.values(inst).some(v => v.solo);
  const g = k => {
    const t = inst[k];
    if (t.solo) return t.vol;
    if (anySolo || t.muted) return 0;
    return t.vol;
  };
  const gL = g("lead"), gC = g("chords"), gB = g("bass"), gD = g("drums");

  const len = bundle.length;
  const left = new Float32Array(len);
  const right = new Float32Array(len);
  const sL = bundle.stems.lead, sC = bundle.stems.chords, sB = bundle.stems.bass, sD = bundle.stems.drums;

  // Measure the written duration. The limiter still protects the full release tail.
  const musicalLen = bundle.musicalDurationSec
    ? Math.min(len, Math.max(1, Math.round(bundle.musicalDurationSec * bundle.sampleRate)))
    : len;

  let hpL = 0, prevL = 0, hpR = 0, prevR = 0;
  let inputPeak = 0, nanCount = 0;

  const eraResult=mode?eraMix(bundle,left,right,[gL,gC,gB,gD],width,recording,opts.surface??bundle.surface):null;
  if(eraResult!==null)nanCount=eraResult;
  else
  // Pass 1: Sum stems + DC HPF + Mid/Side Stereo Width
  for (let i = 0; i < len; i++) {
    let rL = sL.left[i] * gL + sC.left[i] * gC + sB.left[i] * gB + sD.left[i] * gD;
    let rR = sL.right[i] * gL + sC.right[i] * gC + sB.right[i] * gB + sD.right[i] * gD;

    if (!Number.isFinite(rL) || !Number.isFinite(rR)) { nanCount++; rL=0; rR=0; }
    hpL = 0.993 * (hpL + rL - prevL); prevL = rL;
    hpR = 0.993 * (hpR + rR - prevR); prevR = rR;

    const mid = (hpL + hpR) * 0.5;
    const side = (hpL - hpR) * 0.5 * width;
    const outL = mid + side;
    const outR = mid - side;

    left[i] = outL;
    right[i] = outR;
    inputPeak=Math.max(inputPeak,Math.abs(left[i]),Math.abs(right[i]));
  }

  // 88% is the existing default fader position and the calibrated unity point.
  // Explicit fader moves still trim the normalized output. Never lift silence.
  const sr = bundle.sampleRate;
  if(eraResult===null)printRecord(left,right,sr,opts.recording||bundle.recording,inputPeak);
  if((opts.recording||bundle.recording)){inputPeak=0;for(let i=0;i<len;i++)inputPeak=Math.max(inputPeak,Math.abs(left[i]),Math.abs(right[i]));}
  const ceiling = 10 ** (-1.25/20); // intersample margin
  const region=bundle.legacyMeter?len:musicalLen;
  const musicL=left.subarray(0,region), musicR=right.subarray(0,region);
  const measure=()=>integratedLoudness(musicL,musicR,sr);
  let loudness = measure();
  const volume = Math.max(0,masterVol);
  const hot=mode&&(recording==="modern"||recording==="war");
  const calibrate = (normalizeLufs||mode&&match) && volume>0 && Number.isFinite(loudness);
  const goal = calibrate ? targetLufs + 20*Math.log10(volume/.88) : null;
  for (let pass=0;pass<4;pass++) {
    const gain = calibrate ? 10 ** ((goal-loudness)/20) : volume;
    masterGain(left,right,sr,gain,inputPeak,ceiling,hot);
    inputPeak = Math.min(ceiling,inputPeak*gain);
    loudness = measure();
    if (!calibrate || !Number.isFinite(loudness) || Math.abs(goal-loudness)<.03) break;
  }
  // Match only after printing the hot master, retaining the crest factor.
  if(mode&&match&&calibrate&&Number.isFinite(loudness)){
    const trim=10**((-14+20*Math.log10(volume/.88)-loudness)/20);
    if(trim<1){
      for(let i=0;i<len;i++){left[i]*=trim;right[i]*=trim;}
      loudness=measure();
    }
  }
  let finalSumSq = 0, sumDC = 0, peak = 0, clipCount = 0;
  for (let i = 0; i < len; i++) {
    const xL=left[i], xR=right[i];
    const aL = Math.abs(xL), aR = Math.abs(xR);
    if (aL > peak) peak = aL;
    if (aR > peak) peak = aR;
    if (aL >= 0.999 || aR >= 0.999) clipCount++;
    sumDC += (xL + xR) * 0.5;
    if (i < musicalLen) {
      finalSumSq += (xL * xL + xR * xR) * 0.5;
    }
  }

  const finalRms = Math.sqrt(finalSumSq / Math.max(1, musicalLen));
  const measuredLufs = Number.isFinite(loudness) ? Number(loudness.toFixed(1)) : -70;
  const peakDbfs = peak > 1e-7 ? Number((20 * Math.log10(peak)).toFixed(1)) : -70;

  return {
    sampleRate: bundle.sampleRate,
    length: len,
    durationSec: bundle.durationSec,
    musicalDurationSec: bundle.musicalDurationSec || bundle.durationSec,
    numberOfChannels: 2,
    left, right,
    metrics: {
      rms: Number(finalRms.toFixed(5)),
      lufs: measuredLufs, measuredFrames:region,
      targetLufs: mode&&match?-14:targetLufs,
      crestDb: finalRms>0?Number((20*Math.log10(peak/finalRms)).toFixed(2)):0,
      peak: Number(peak.toFixed(4)),
      peakDbfs,
      dcOffset: Number(Math.abs(sumDC / Math.max(1, len)).toFixed(6)),
      clippingRatio: Number((clipCount / Math.max(1, len)).toFixed(6)),
      nanCount,
      passed: nanCount === 0 && clipCount === 0 && peak > 0.01
    }
  };
}

export function encodeStereoWAV(left, right, sampleRate) {
  const numFrames = left.length;
  const dataBytes = numFrames * 4;
  const out = new Uint8Array(44 + dataBytes);
  const dv = new DataView(out.buffer);
  const wStr = (off, s) => { for (let i = 0; i < s.length; i++) out[off + i] = s.charCodeAt(i); };
  wStr(0, "RIFF"); dv.setUint32(4, 36 + dataBytes, true);
  wStr(8, "WAVE"); wStr(12, "fmt "); dv.setUint32(16, 16, true);
  dv.setUint16(20, 1, true); dv.setUint16(22, 2, true);
  dv.setUint32(24, sampleRate, true); dv.setUint32(28, sampleRate * 4, true);
  dv.setUint16(32, 4, true); dv.setUint16(34, 16, true);
  wStr(36, "data"); dv.setUint32(40, dataBytes, true);
  let off = 44;
  for (let i = 0; i < numFrames; i++) {
    const sL = clamp(left[i] || 0, -1, 1), sR = clamp(right[i] || 0, -1, 1);
    dv.setInt16(off, sL < 0 ? sL * 0x8000 : sL * 0x7FFF, true);
    dv.setInt16(off + 2, sR < 0 ? sR * 0x8000 : sR * 0x7FFF, true);
    off += 4;
  }
  return out;
}

export function fftRadix2(re, im) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) {
      let tr = re[i]; re[i] = re[j]; re[j] = tr;
      let ti = im[i]; im[i] = im[j]; im[j] = ti;
    }
  }
  for (let len = 2; len <= n; len <<= 1) {
    const ang = (-2 * Math.PI) / len;
    const wRe = Math.cos(ang), wIm = Math.sin(ang);
    for (let i = 0; i < n; i += len) {
      let curRe = 1, curIm = 0;
      const half = len >> 1;
      for (let k = 0; k < half; k++) {
        const uRe = re[i + k], uIm = im[i + k];
        const vRe = re[i + k + half] * curRe - im[i + k + half] * curIm;
        const vIm = re[i + k + half] * curIm + im[i + k + half] * curRe;
        re[i + k] = uRe + vRe; im[i + k] = uIm + vIm;
        re[i + k + half] = uRe - vRe; im[i + k + half] = uIm - vIm;
        const nextRe = curRe * wRe - curIm * wIm;
        curIm = curRe * wIm + curIm * wRe;
        curRe = nextRe;
      }
    }
  }
}

export function computeFFTSpectralCentroid(left, right, sampleRate) {
  const N = 2048, hop = 1024, sr = sampleRate || 22050;
  const len = left ? left.length : 0;
  if (len < N) return { centroidHz: null, silent: true, status: "NOT_APPLICABLE_SILENCE", activeFrames: 0 };

  for (let i = 0; i < len; i++) {
    if (!Number.isFinite(left[i]) || (right && !Number.isFinite(right[i]))) {
      return { centroidHz: null, silent: false, status: "INVALID_NON_FINITE_PCM", activeFrames: 0 };
    }
  }

  const hann = new Float64Array(N);
  for (let i = 0; i < N; i++) hann[i] = 0.5 * (1 - Math.cos((2 * Math.PI * i) / (N - 1)));

  const re = new Float64Array(N), im = new Float64Array(N);
  const binHz = sr / N;
  const maxFrames = Math.min(64, Math.floor((len - N) / hop) + 1);
  let activeFrames = 0, weightedSum = 0, weightTot = 0;

  for (let f = 0; f < maxFrames; f++) {
    const off = f * hop;
    let sumSq = 0;
    for (let i = 0; i < N; i++) {
      const m = right ? (left[off + i] + right[off + i]) * 0.5 : left[off + i];
      sumSq += m * m;
      re[i] = m * hann[i];
      im[i] = 0;
    }
    const rms = Math.sqrt(sumSq / N);
    if (rms < 1e-5) continue;
    fftRadix2(re, im);

    let magSum = 0, fMagSum = 0;
    for (let k = 0; k <= (N >> 1); k++) {
      const mag = Math.sqrt(re[k] * re[k] + im[k] * im[k]);
      magSum += mag;
      fMagSum += k * binHz * mag;
    }
    if (magSum > 1e-12) {
      const e = rms * rms;
      weightedSum += (fMagSum / magSum) * e;
      weightTot += e;
      activeFrames++;
    }
  }

  if (activeFrames === 0) return { centroidHz: null, silent: true, status: "NOT_APPLICABLE_SILENCE", activeFrames: 0 };
  return { centroidHz: Number((weightedSum / weightTot).toFixed(1)), silent: false, status: "MEASURED", activeFrames };
}

export function validateSongAndPCM(song, mixed, opts) {
  const o = opts || {};
  const errors = [];
  if (o.injectIntentionalFailure) errors.push("INTENTIONAL_FAULT_INJECTION");
  if (!song || !Array.isArray(song.sections) || song.sections.length === 0 || song.sections.some(s => !s || !s.leadEvents || (s.leadEvents.length === 0 && !(s.tempo19&&(s.compEvents?.length||s.drumEvents?.length||s.bassEvents?.length))))) {
    errors.push("MISSING_OR_EMPTY_SECTION");
  }
  if (mixed && mixed.left) {
    let peak = 0;
    for (let i = 0; i < mixed.left.length; i++) {
      const l = mixed.left[i], r = mixed.right[i];
      if (!Number.isFinite(l) || !Number.isFinite(r)) {
        errors.push("NON_FINITE_PCM_SAMPLE");
        break;
      }
      const a = Math.max(Math.abs(l), Math.abs(r));
      if (a > peak) peak = a;
    }
    if (!errors.includes("NON_FINITE_PCM_SAMPLE") && peak <= 1e-5) {
      errors.push("UNEXPECTED_SILENCE_ON_ACTIVE_SONG");
    }
  }
  return { passed: errors.length === 0, status: errors.length === 0 ? "PASSED" : "FAILED", errors };
}

export function runFaultInjectionSuite(song, mixed) {
  const results = [];
  const nanL = Float32Array.from(mixed.left);
  nanL[Math.min(64, nanL.length - 1)] = NaN;
  const r1 = validateSongAndPCM(song, { left: nanL, right: mixed.right });
  results.push({ id: "INJECT_NAN_PCM", caught: !r1.passed && r1.errors.includes("NON_FINITE_PCM_SAMPLE"), status: r1.status, errors: r1.errors });

  const badSong = Object.assign({}, song, { sections: [null] });
  const r2 = validateSongAndPCM(badSong, mixed);
  results.push({ id: "INJECT_MISSING_SECTION", caught: !r2.passed && r2.errors.includes("MISSING_OR_EMPTY_SECTION"), status: r2.status, errors: r2.errors });

  const r3 = validateSongAndPCM(song, mixed, { injectIntentionalFailure: true });
  results.push({ id: "INJECT_INTENTIONAL_FAILURE", caught: !r3.passed && r3.errors.includes("INTENTIONAL_FAULT_INJECTION"), status: r3.status, errors: r3.errors });

  const passedCount = results.filter(r => r.caught).length;
  return { passed: passedCount === 3, passedCount, executed: 3, tests: results };
}
