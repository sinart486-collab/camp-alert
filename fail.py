import asyncio, json, datetime
from urllib.parse import urlparse, parse_qs
from playwright.async_api import async_playwright
start=datetime.date.today()
def mk():
    t=[(start+datetime.timedelta(days=k)).isoformat() for k in range(16)]
    return {'daily':{'time':t,'weather_code':[1]*16,'temperature_2m_max':[11]*16,'temperature_2m_min':[3]*16,'precipitation_sum':[0]*16,'precipitation_probability_max':[10]*16,'wind_speed_10m_max':[9]*16,'sunset':[d+'T17:14' for d in t]}}
async def main():
    async with async_playwright() as pw:
        b=await pw.chromium.launch(executable_path='/opt/pw-browsers/chromium-1243/chrome-linux64/chrome')
        ctx=await b.new_context(viewport={'width':412,'height':915}); p=await ctx.new_page(); st={'mode':'429','calls':0}
        async def wx(route):
            st['calls']+=1
            if st['mode']=='429' or (st['mode']=='flaky' and st['calls']%2==1): return await route.fulfill(status=429,body='{}',headers={'access-control-allow-origin':'*'})
            if st['mode']=='down': return await route.abort()
            n=len(parse_qs(urlparse(route.request.url).query)['latitude'][0].split(','))
            await route.fulfill(status=200,content_type='application/json',headers={'access-control-allow-origin':'*'},body=json.dumps([mk() for _ in range(n)]))
        await p.route('**/api.open-meteo.com/**',wx); await p.route('**/cdn.jsdelivr.net/**',lambda r:r.abort())
        await p.goto('http://localhost:8765/index.html'); await p.wait_for_selector('#status.err',timeout=30000); print('1) server refuses ->',await p.text_content('#status')); await p.screenshot(path='F_err.png')
        st['mode']='flaky'; st['calls']=0; await p.click('#status button'); await p.wait_for_selector('.hero',timeout=40000); print('2) retry on flaky server -> hero ok, calls',st['calls'])
        await p.evaluate("()=>{const c=JSON.parse(localStorage.getItem('camp5.wx')); c.t-=3*3600e3; localStorage.setItem('camp5.wx',JSON.stringify(c));}")
        st['mode']='down'; import time; t0=time.time(); await p.reload(); await p.wait_for_selector('.hero',timeout=5000); print('3) offline with saved weather -> hero in %.0f ms'%((time.time()-t0)*1000))
        await p.wait_for_timeout(4500); print('   line:',(await p.text_content('#fromBtn')).strip(),'| hero still:',await p.locator('.hero').count())
        await b.close()
asyncio.run(main())
