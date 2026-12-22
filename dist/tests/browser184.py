import threading,http.server
server=http.server.ThreadingHTTPServer(("127.0.0.1",8184),http.server.SimpleHTTPRequestHandler)
threading.Thread(target=server.serve_forever,daemon=True).start()
from playwright.sync_api import sync_playwright
import os
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv("CHROME17") or None,args=['--no-sandbox','--disable-gpu','--disable-dev-shm-usage'])
 p=b.new_page(viewport={'width':390,'height':850});errors=[]
 p.set_default_timeout(120000)
 p.on('pageerror',lambda e:(errors.append(str(e)),print('ERROR',e)))
 p.on('console',lambda msg:print(msg.text[:200]) if msg.type=='error' else None)
 p.goto('http://127.0.0.1:8184')
 def ready():
  p.wait_for_function('window.RNR_WORKSHOP && RNR_WORKSHOP.state.mixedMaster && RNR_WORKSHOP.state.engineStatus==="ready"')
  print(p.inner_text('#signal16'),p.inner_text('#room17'),errors,flush=True)
 ready()
 p.select_option('#song18','14')
 p.click('#cue18')
 p.wait_for_function('RNR_WORKSHOP.state.stemBundle?.garagePedal && RNR_WORKSHOP.getTransportState().transportState==="playing"')
 assert p.evaluate('RNR_WORKSHOP.state.seed===196652')
 p.click('#stopBtn')
 print(p.inner_text('#signal16'),p.evaluate('RNR_WORKSHOP.state.stemBundle.actualPresets'))
 assert p.is_visible('#garageDepth')
 p.evaluate('window.orig181=RNR_WORKSHOP.state.stemBundle;true')
 p.select_option('#garageCircuit','reverse')
 p.wait_for_function('RNR_WORKSHOP.state.stemBundle?.garagePedal && RNR_WORKSHOP.state.stemBundle!==window.orig181 && RNR_WORKSHOP.state.performance.studio.garageCircuit==="reverse"')
 assert p.evaluate('RNR_WORKSHOP.state.mixedMaster.metrics.passed')
 assert not errors
 print('PASS playback, circuit change, rerender')
 b.close()
