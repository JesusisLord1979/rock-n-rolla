from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(args=['--no-sandbox'])
 p=b.new_page(viewport={'width':390,'height':810});errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('console',lambda msg:print(msg.text[:200]) if msg.type=='error' else None)
 p.goto('http://127.0.0.1:8160')
 def ready():
  p.wait_for_function('window.RNR_WORKSHOP && RNR_WORKSHOP.state.mixedMaster && RNR_WORKSHOP.state.engineStatus==="ready"',timeout=60000)
  print(p.inner_text('#signal16'),p.inner_text('#memory16'),errors,flush=True)
 ready()
 p.click('#save16')
 p.reload();ready()
 assert '100%' in p.inner_text('#memory16')
 p.click('#find16');ready()
 assert 'at 100%' not in p.inner_text('#memory16')
 p.select_option('#recording','horn');ready()
 assert p.evaluate('RNR_WORKSHOP.state.mixedMaster.left.every((x,i)=>x===RNR_WORKSHOP.state.mixedMaster.right[i])')
 p.select_option('#rhythmGear','pad');ready()
 p.locator('#studio16 summary').first.click()
 p.set_input_files('#sf16','assets/soundfonts/GeneralUser-GS.sf2')
 p.wait_for_function('document.querySelector("#patch16").options.length>1')
 ready()
 p.select_option('#patch16','0')
 p.wait_for_function('RNR_WORKSHOP.state.stemBundle?.actualPresets.lead===document.querySelector("#patch16").selectedOptions[0].text.split(" · ")[0]',timeout=30000)
 ready()
 assert not errors
 b.close()
