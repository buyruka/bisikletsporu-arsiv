from playwright.sync_api import sync_playwright
import os
os.chdir('/home/claude/bisikletsporu-arsiv/design-previews')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium',args=['--no-sandbox'])
    for n in ['a-magazine','b-minimal','c-race']:
        pg=b.new_page(viewport={'width':1280,'height':900},device_scale_factor=2)
        pg.goto(f'file:///home/claude/bisikletsporu-arsiv/design-previews/draft-{n}.html'); pg.wait_for_timeout(400)
        pg.screenshot(path=f'draft-{n}.png',full_page=False)
        pg.close()
    b.close()
