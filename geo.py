import json,math,statistics as st
D=json.load(open('/home/claude/data/camp/pipeline/registry/drive-times.json'))['t']
l=json.load(open('/home/claude/data/camp/camping-atlas/public/explore/data/campgrounds.json'));l=l if isinstance(l,list) else next(v for v in l.values() if isinstance(v,list))
S=[dict(id=x['id'],y=x['lat'],x=x['lng'],t={h:v[0] for h,v in D[x['id']].items() if v[0]}) for x in l if x.get('lat') and x['id'] in D]
HB={'changwon':(35.228,128.6811),'gimhae':(35.2285,128.8894),'busan':(35.1796,129.0756),'jinju':(35.18,128.1076),'ulsan':(35.5384,129.3114),'daegu':(35.8714,128.6014),'pohang':(36.019,129.3435),'gwangju':(35.1595,126.8526),'daejeon':(36.3504,127.3845),'seoul':(37.5665,126.978),'yeosu':(34.7604,127.6622),'suncheon':(34.9506,127.4872),'gyeongju':(35.8562,129.2247)}
def km(a,b,c,d):
    r=math.pi/180;x=math.sin((c-a)*r/2)**2+math.cos(a*r)*math.cos(c*r)*math.sin((d-b)*r/2)**2;return 12742*math.asin(math.sqrt(x))
f=lambda k:3+k*1.35/(30+min(45,k*0.5))*60
def near(y,x,h,ex=None,r=20,n=4):
    c=sorted((km(y,x,s['y'],s['x']),s) for s in S if False) if False else sorted(((km(y,x,s['y'],s['x']),i) for i,s in enumerate(S) if h in s['t'] and abs(s['y']-y)<.25 and abs(s['x']-x)<.3 and s['id']!=ex))[:n]
    c=[(k,i) for k,i in c if k<r]
    if not c: return None
    k0=f(km(y,x,*HB[h])); w=[1/(k+1) for k,_ in c]
    return sum(q*(S[i]['t'][h]+(k0-f(km(S[i]['y'],S[i]['x'],*HB[h])))) for q,(k,i) in zip(w,c))/sum(w)
def predict(o,OH,s,hubs,over=8):
    k=km(*o,s['y'],s['x']); t=s['t']; hs=[h for h in hubs if h in t and OH.get(h)]
    if not hs: return None
    # 가까운 도시 기준 보정 + 삼각부등식으로 자르기
    c=sorted(hs,key=lambda h:OH[h])[:2]; w=[1/OH[h]**2 for h in c]
    lb=max(abs(OH[h]-t[h]) for h in hs); ub=min(OH[h]+t[h] for h in hs)
    p=sum(a*(t[h]+.8*(f(k)-f(km(*HB[h],s['y'],s['x'])))) for a,h in zip(w,c))/sum(w)
    e=f(k)*1.1
    p=.6*p+.4*e if k<60 else p
    return max(min(p,ub),lb), e
