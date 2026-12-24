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
        ctx=await b.new_context(viewport={'width':412,'height':915},device_scale_factor=2,locale='ko-KR',color_scheme=scheme)
        p=await ctx.new_page(); errs=[]
        p.on('pageerror',lambda e:errs.append(str(e)))
        async def wx(route):
            n=len(parse_qs(urlparse(route.request.url).query)['latitude'][0].split(','))
            await route.fulfill(status=200,content_type='application/json',headers={'access-control-allow-origin':'*'},body=json.dumps([mk(i) for i in range(n)]))
        await p.route('**/api.open-meteo.com/**',wx); await p.route('**/cdn.jsdelivr.net/**',lambda r:r.abort())
        await p.goto('http://localhost:8765/index.html'); await p.wait_for_selector('.hero',timeout=15000)
        await p.screenshot(path=f'R_{scheme}_1home.png')
        sums=lambda: p.locator('.sumb b').all_text_contents()
        print('sum:',await sums(),'| hero',await p.text_content('.hero .name'),'| picks open',await p.locator('.pick:not([hidden])').count())
        await p.click('.sumb[data-open=taste]'); await p.wait_for_timeout(150); print('camp tastes:',await p.locator('#conceptChips .tile').all_text_contents()); await p.screenshot(path=f'R_{scheme}_2taste.png')
        await p.click('#conceptChips .tile >> nth=2'); await p.wait_for_timeout(150); print('after taste pick open:',await p.locator('.pick:not([hidden])').count(),await sums())
        await p.click('.sumb[data-open=kind]'); await p.click('#kindChips .chip >> nth=1'); await p.wait_for_timeout(200)
        print('picnic sum:',await sums(),'| hero',await p.text_content('.hero .name'),'|',await p.text_content('.hero .meta'))
        await p.click('.sumb[data-open=taste]'); print('picnic tastes:',await p.locator('#conceptChips .tile').all_text_contents()); await p.click('.sumb[data-open=taste]')
        await p.click('.sumb[data-open=cond]'); await p.wait_for_timeout(150); print('picnic cond rows visible:',await p.locator('#cond .row:not([hidden]), #cond .slider').count()); await p.screenshot(path=f'R_{scheme}_3cond.png')
        await p.select_option('#homeSel','부산'); await p.click('#cond [data-done]'); await p.wait_for_timeout(200); print('busan:',await sums(),(await p.text_content('#fromBtn')).strip(),'| hero',await p.text_content('.hero .name')); await p.click('#fromBtn'); await p.select_option('#homeSel','진해'); await p.click('#cond [data-done]')
        await p.click('.sumb[data-open=when]'); await p.click('#presetChips .chip >> nth=3'); await p.wait_for_timeout(200); print('weekend picnic:',await sums(),'| tips:',await p.locator('.hero .tips li').all_text_contents())
        await p.click('.sumb[data-open=when]'); await p.click('.more > summary'); await p.click('#dayChips .chip >> nth=5'); await p.click('.pick[data-pick=when] [data-done]'); await p.wait_for_timeout(200); print('custom day:',await sums(),'open',await p.locator('.pick:not([hidden])').count())
        await p.click('.tab[data-tab=check]'); await p.wait_for_timeout(100); print('picnic check groups:',await p.locator('.cg h3').all_text_contents(),await p.text_content('#progTxt')); await p.screenshot(path=f'R_{scheme}_4check.png')
        await p.click('.tab[data-tab=reco]'); await p.click('.sumb[data-open=kind]'); await p.click('#kindChips .chip >> nth=0'); await p.wait_for_timeout(200)
        print('camp again:',await sums(),'| hero',await p.text_content('.hero .name'),'|',await p.text_content('.hero .meta'))
        await p.click('.tab[data-tab=check]'); print('camp check groups:',await p.locator('.cg h3').all_text_contents()); await p.click('.tab[data-tab=reco]')
        await p.click('#searchBtn'); await p.fill('#q','달천'); await p.wait_for_timeout(200); print('search',await p.locator('#searchRes .item').count()); await p.click('#qClear')
        await p.screenshot(path=f'R_{scheme}_5full.png',full_page=True)
        print('scrollWidth',await p.evaluate('document.documentElement.scrollWidth'),'errors',errs); await b.close()
asyncio.run(main())
