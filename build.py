import base64, json, io
from PIL import Image, ImageDraw
D='/home/claude/camping_app/'
# ── 아이콘: 숲색 바탕 + 흰 텐트 + 랜턴빛 달 ──
def make_icon(size):
    S=1024; im=Image.new('RGB',(S,S),'#10231c'); d=ImageDraw.Draw(im)
    # 등고선 느낌의 옅은 원
    for r in (470,380,290): d.ellipse((700-r,300-r,700+r,300+r),outline='#1b362c',width=6)
    d.ellipse((610,250,740,380),fill='#f2b84b')                       # 달
    d.polygon([(512,330),(232,760),(792,760)],fill='#ffffff')          # 텐트
    d.polygon([(512,520),(420,760),(604,760)],fill='#10231c')          # 입구
    d.rounded_rectangle((200,752,824,776),radius=12,fill='#ffffff')    # 바닥선
    return im.resize((size,size),Image.LANCZOS)
make_icon(192).save(D+'icon-v5-192.png'); make_icon(512).save(D+'icon-v5-512.png')
buf=io.BytesIO(); make_icon(96).save(buf,'PNG'); ICON=base64.b64encode(buf.getvalue()).decode()

css=open('style.css',encoding='utf-8').read(); body=open('body.html',encoding='utf-8').read()
logic=open('logic.js',encoding='utf-8').read().replace('/*PRICES*/{}',open('prices.json',encoding='utf-8').read()).replace('/*TIMES*/{}',open('times.json',encoding='utf-8').read()).replace('/*SPOTS*/[]',open('spots.json',encoding='utf-8').read()); ui=open('ui.js',encoding='utf-8').read()
html=f'''<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>주말 캠핑 어디로</title>
<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0b1210" media="(prefers-color-scheme: dark)">
<link rel="manifest" href="manifest.webmanifest">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="캠핑 날씨">
<link rel="icon" type="image/png" href="data:image/png;base64,{ICON}">
<link rel="apple-touch-icon" href="icon-v5-192.png">
<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css" media="print" onload="this.media='all'">
<style>
{css}</style>
</head>
<body>
{body}
<script>
{logic}
{ui}</script>
<script>
try {{ if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js'); }} catch (e) {{}}
</script>
</body>
</html>
'''
open(D+'index.html','w',encoding='utf-8').write(html)
m=json.load(open(D+'manifest.webmanifest',encoding='utf-8'))
m['theme_color']='#10231c'; m['background_color']='#ffffff'; m['start_url']='./?v=5'
m['icons']=[{'src':'icon-v5-192.png','sizes':'192x192','type':'image/png','purpose':'any maskable'},{'src':'icon-v5-512.png','sizes':'512x512','type':'image/png','purpose':'any maskable'}]
json.dump(m,open(D+'manifest.webmanifest','w',encoding='utf-8'),ensure_ascii=False,indent=1)
print(len(html),m)
