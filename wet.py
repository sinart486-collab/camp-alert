import sys, json, datetime, asyncio
from urllib.parse import urlparse, parse_qs
from playwright.async_api import async_playwright
scheme=sys.argv[1] if len(sys.argv)>1 else 'light'
start=datetime.date.today()
def mk(i):
    t=[(start+datetime.timedelta(days=k)).isoformat() for k in range(16)]
    return {'daily':{'time':t,'weather_code':[[0,1,3,2][k%4] for k in range(16)],'temperature_2m_max':[9]*16,'temperature_2m_min':[0+i%3]*16,'precipitation_sum':[0]*16,'precipitation_probability_max':[10]*16,'wind_speed_10m_max':[10+i%5*2]*16,'sunset':[d+'T17:16' for d in t]}}
async def main():
    async with async_playwright() as pw:
        b=await pw.chromium.launch(executable_path='/opt/pw-browsers/chromium-1243/chrome-linux64/chrome')
        for case in ('rain','snow','allrain'):
            ctx=await b.new_context(viewport={'width':360,'height':780},device_scale_factor=2,locale='ko-KR',color_scheme=scheme)
            p=await ctx.new_page(); errs=[]; p.on('pageerror',lambda e:errs.append(str(e)))
            async def wx(route):
                n=len(parse_qs(urlparse(route.request.url).query)['latitude'][0].split(',')); out=[]
                for i in range(n):
                    m=mk(i); 
                    for k in (range(16) if case=='allrain' else range(5)):
                        m['daily']['weather_code'][k]=73 if case=='snow' else 63; m['daily']['precipitation_probability_max'][k]=80; m['daily']['precipitation_sum'][k]=9
                    out.append(m)
                await route.fulfill(status=200,content_type='application/json',headers={'access-control-allow-origin':'*'},body=json.dumps(out))
            await p.route('**/api.open-meteo.com/**',wx); await p.route('**/cdn.jsdelivr.net/**',lambda r:r.abort())
            await p.add_init_script("localStorage.getItem('camp5.kind')||localStorage.setItem('camp5.kind','\"picnic\"')")
            await p.goto(URL); await p.wait_for_selector('.hero',timeout=15000); await p.wait_for_timeout(200)
            await p.screenshot(path=f'W_{TAG}_{case}.png')
            print(case,'|',await p.locator('.sumb b').all_text_contents(),'|',await p.locator('.hero .v').text_content(),'|',await p.locator('.hero .w').text_content(),'| first:',await p.evaluate("document.querySelector('#list').firstElementChild.querySelector('.hero')?'hero':'other'"),'| btn',await p.locator('.other').count(),'| sug',await p.locator('.sg').count())
            if await p.locator('.other').count():
                await p.click('.other'); await p.wait_for_timeout(900); print('  sug top px',await p.evaluate("Math.round(document.querySelector('.sug').getBoundingClientRect().top)"))
                await p.click('.sg >> nth=0'); await p.wait_for_timeout(900); print('  after pick:',await p.locator('.sumb b').all_text_contents(),await p.locator('.hero .w').text_content(),'btn',await p.locator('.other').count())
            print('  width',await p.evaluate('document.documentElement.scrollWidth'),errs); await ctx.close()
        await b.close()
URL=sys.argv[2]; TAG=sys.argv[3]
asyncio.run(main())
