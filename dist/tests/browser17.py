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
 p.locator('#studio16').screenshot(path='/tmp/view17.png')
 p.evaluate('window.original=RNR_WORKSHOP.state.stemBundle;true')
 p.select_option('#recording','horn');ready()
 assert p.evaluate('RNR_WORKSHOP.state.mixedMaster.left.every((x,i)=>x===RNR_WORKSHOP.state.mixedMaster.right[i])')
 p.select_option('#recording','modern');ready()
 assert p.evaluate('RNR_WORKSHOP.state.mixedMaster.metrics.lufs>-8')
 p.select_option('#level17','match');ready()
 assert p.evaluate('Math.abs(RNR_WORKSHOP.state.mixedMaster.metrics.lufs+14)<0.3 && window.original===RNR_WORKSHOP.state.stemBundle')
 p.click('#swap17');ready()
 p.click('#swap17');ready()
 p.click('#surf17');ready()
 assert p.evaluate('RNR_WORKSHOP.state.song.sections.some(s=>s.spotlight?.role==="drums")')
 p.click('#jump17')
 p.wait_for_timeout(250)
 assert p.evaluate('RNR_WORKSHOP.getTransportState().pausedAtSec>10')
 p.click('#stopBtn')
 p.click('#save16')
 for name in ['tenor','coil','direct']:
  p.select_option('#library17',name);ready()
  print(p.evaluate('RNR_WORKSHOP.state.stemBundle.actualPresets'))
 p.click('#playBtn');p.wait_for_timeout(500)
 print(p.evaluate('RNR_WORKSHOP.getTransportState()'))
 p.click('#stopBtn')
 p.reload();ready()
 assert '1 saved' in p.inner_text('#memory16')
 assert not errors
 b.close()
