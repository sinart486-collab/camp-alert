import json,collections
l=json.load(open('/home/claude/data/camp/camping-atlas/public/explore/data/campgrounds.json'));l=l if isinstance(l,list) else next(v for v in l.values() if isinstance(v,list))
by={x['id']:x for x in l}; app=json.load(open('/home/claude/build/camps.v14.json'))['c']; P=json.load(open('/home/claude/build/prices.json'))
odd=[]
def norm(t):
    if isinstance(t,dict):
        odd.append(t); return (t.get('kind') or t.get('k') or t.get('g'),t.get('min'),t.get('max'))
    return t
def pick(c):
    f=by[c['i'][1:]].get('fee')
    if not f or not f.get('min'): return None,'none'
    ty=c.get('ty') or 'g'; tent='a' in ty or 'g' in ty
    q='o' if (f.get('grade') or 'OPERATOR') in('OPERATOR','CONFIRMED') else 'm'; ti=f.get('tiers')
    ti=[norm(t) for t in ti] if isinstance(ti,list) else [(k,v.get('min') if isinstance(v,dict) else v[0],v.get('max') if isinstance(v,dict) else v[1]) for k,v in ti.items()] if ti else None
    if ti:
        w=[t for t in ti if (t[0]=='site' or not tent) and t[1]]
        if not w: return None,'no-site-tier'
        a=min(t[1] for t in w); b=max((t[2] or t[1]) for t in w)
    else: a,b=f['min'],f.get('max') or f['min']
    if tent and not ti and b>100000: return None,'mixed'
    if a<(4000 if c.get('op') in('N','F','L') else 15000): return None,'too-low'
    if tent and a>90000: return None,'too-high'
    if q=='m':
        if tent and a<25000: return None,'low-mention'
        if (f.get('checked_at') or '')<'2024-06': return None,'old'
        if b>a*2: return None,'wide'
    return (a,b,q,f.get('url')or f.get('src')),'ok'
R={c['i']:pick(c) for c in app}
print(odd[:2],collections.Counter(v[1] for v in R.values()),collections.Counter(v[0][2] for v in R.values() if v[0]))
for k,v in P.items():
    if k in R: print(k,v.get('n'),v.get('t'),R[k][0] and R[k][0][:3],R[k][1])
json.dump({k:v[0] for k,v in R.items() if v[0]},open('/home/claude/build/fee_auto.json','w'),ensure_ascii=False)
