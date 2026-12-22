import threading,http.server
server=http.server.ThreadingHTTPServer(("127.0.0.1",8170),http.server.SimpleHTTPRequestHandler)
threading.Thread(target=server.serve_forever,daemon=True).start()
from playwright.sync_api import sync_playwright
import os
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv("CHROME17") or None,args=['--no-sandbox','--disable-gpu','--disable-dev-shm-usage'])
 p=b.new_page(viewport={'width':390,'height':850});errors=[]
 p.set_default_timeout(120000)
 p.on('pageerror',lambda e:(errors.append(str(e)),print('ERROR',e)))
 p.on('console',lambda msg:print(msg.text[:200]) if msg.type=='error' else None)
 p.goto('http://127.0.0.1:8170')
 def ready():
  p.wait_for_function('window.RNR_WORKSHOP && RNR_WORKSHOP.state.mixedMaster && RNR_WORKSHOP.state.engineStatus==="ready"')
  print(p.inner_text('#signal16'),p.inner_text('#room17'),errors,flush=True)
 ready()
 ready()
 for i in [0,3,7,11]:
  p.select_option('#song18',str(i))
  p.click('#cue18')
  p.wait_for_function(f'RNR_WORKSHOP.state.mixedMaster && RNR_WORKSHOP.state.seed==={[183701,188117,183313,184746][[0,3,7,11].index(i)]} && RNR_WORKSHOP.getTransportState().transportState==="playing"')
  print(p.inner_text('#now18'),p.evaluate("RNR_WORKSHOP.state.stemBundle.actualPresets"),p.evaluate('RNR_WORKSHOP.state.mixedMaster.metrics.lufs'))
  assert p.evaluate('RNR_WORKSHOP.state.mixedMaster.metrics.passed')
  p.click('#stopBtn')
  if i==3:
   p.select_option('#session18','organ')
   p.wait_for_function('RNR_WORKSHOP.state.song.study==="organ" && RNR_WORKSHOP.state.mixedMaster')
   print('organ switch',p.inner_text('#now18'))
 assert not errors
 b.close()
