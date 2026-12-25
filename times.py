# 실제 내비(카카오내비, 공개 자료) 도시별 이동 시간 → 앱 출발지 13곳 기준 분
exec(open('/tmp/geo.py').read())
CITY=[('진해',(35.15,128.66),None),('창원',0,'changwon'),('김해',0,'gimhae'),('부산',0,'busan'),('양산',(35.335,129.037),None),('울산',0,'ulsan'),('진주',0,'jinju'),('거제',(34.88,128.621),None),('대구',0,'daegu'),('포항',0,'pohang'),('광주',0,'gwangju'),('대전',0,'daejeon'),('서울',0,'seoul')]
OH={n:{h:near(*o,h) for h in HB} for n,o,h0 in CITY if h0 is None}
def row(y,x,t):
    out=[]; s={'y':y,'x':x,'t':t}
    for n,o,h in CITY:
        if h: v=t.get(h)
        else:
            k=km(*o,y,x); p=predict(o,OH[n],s,list(HB)); v=p[0]+(4 if k>60 else 0) if p else None
            if k<12: v=f(k)*1.1
        out.append(max(5,round(v/5)*5) if v else 0)
    return out
by={s['id']:s for s in S}
app=json.load(open('camps.v14.json')); FEE=json.load(open('fee_auto.json')); miss=0
def interp(y,x): return {h:v for h in HB if (v:=near(y,x,h))}
for c in app['c']:
    s=by.get(c['i'][1:]); t=s['t'] if s else interp(c['y'],c['x'])
    r=row(c['y'],c['x'],t)
    if any(r): c['t']=r
    else: miss+=1
    q=FEE.get(c['i'])
    if q: c['w']=[q[0],q[1],1 if q[2]=='o' else 0]
json.dump(app,open('/home/claude/camping_app/camps.json','w'),ensure_ascii=False,separators=(',',':'))
import re
T={}
for m in re.finditer(r"\{ id:'([\w-]+)', n:'([^']+)', area:'[^']*', lat:([\d.]+), lon:([\d.]+)",open('logic.js').read()): T[m[1]]=row(float(m[3]),float(m[4]),interp(float(m[3]),float(m[4])))
for i,p in enumerate(json.load(open('spots.json'))): T[('w' if p['k']=='wild' else 'p')+str(i)]=row(p['lat'],p['lon'],interp(p['lat'],p['lon']))
json.dump(T,open('times.json','w'),separators=(',',':'))
if __name__=='__main__':
    print('못구함',miss,'요금',sum('w' in c for c in app['c']),'기타',len(T),[k for k,v in T.items() if not v[0]])
    old=lambda k:(lambda road:(road/(35 if road<20 else 55 if road<60 else 75))*60+3)(k*1.35)
    for c in app['c']:
        if c['i'] in('g100623','g101423','g7287','g100739','g704','g716','g101515','g101649','g3578') and 't' in c: print(c['n'],c['s'],'새',c['t'][0],'옛',round(old(km(35.13,128.66,c['y'],c['x']))))
    for i,p in enumerate(json.load(open('spots.json'))): 
        r=T[('w' if p['k']=='wild' else 'p')+str(i)]; print(p['n'],p['area'],r[0],end=' / ')
