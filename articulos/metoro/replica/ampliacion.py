"""Control adicional de tamaño. Usa los índices de semilla 40 a 199 sin repetir los anteriores.
Alternativa de potencia con la bolsa y la clave fijas dentro de la tablilla, a lambda=0.5.
"""
import json,sys,os,time
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
from collections import defaultdict
import numpy as np
import replicar as r
from replicar import cv,cp
def local(a):
    repo,e,modelo,n=a
    cfg,L,idf,o,S=cv.base(repo,e,9)
    rng=np.random.default_rng([2028,e,len(modelo),50,n])
    bolsa=defaultdict(list);fija={}
    for li,(i,_,G) in enumerate(L):
        for k,v in S[li].items():bolsa[G[k],i[0]].append(v)
    nuevo=[]
    for li,(i,_,G) in enumerate(L):
        d={}
        for k in S[li]:
            g=G[k]
            lado=-1 if modelo=='anterior' or rng.random()<.5 else 1
            b=bolsa[g,i[0]]
            if 0<=k+lado<len(G) and G[k+lado] and rng.random()<.5:
                clave=(i[0],g,lado,G[k+lado])
                if clave not in fija:fija[clave]=b[rng.integers(len(b))]
                d[k]=fija[clave]
            else:d[k]=b[rng.integers(len(b))]
        nuevo.append(d)
    return e,modelo,n,cv.mide(cfg,cp.sv.armar(L,nuevo),idf)[0]
def base_full(a):
    repo,e,n=a
    return cv.sim((repo,e,'anterior',0,n,cv.CONFIG))[3]
if __name__=='__main__':
    repo=sys.argv[1]
    start=time.time()
    with ProcessPoolExecutor(int(os.environ.get('PROCESOS','4'))) as ex:
        meta=json.loads(Path('replica_vecinos.json').read_text(encoding='utf8'))
        assert len(meta['tamaño'])==4
        out={'semilla_local':2028,'indices_adicionales':[40,199],'local':[],'error':[]}
        R=list(ex.map(local,[(repo,e,m,n) for e in (0,1) for m in ['anterior','cualquiera'] for n in range(100)],chunksize=5))
        # Obtener cuantiles sin truncamiento de la serie nula ya utilizada.
        Z=list(ex.map(base_full,[(repo,e,n) for e in (0,1) for n in range(400)],chunksize=5))
        for e in [0,1]:
            for m in ['anterior','cualquiera']:
                for v in cv.V:
                    z=np.array([q[v] for q in Z[e*400:e*400+400]])
                    assert z.round(5).tolist()==meta['nulos'][f'D{e+1} {v}']
                    x=np.array([p[3][v] for p in R if p[:2]==(e,m)])
                    tasa=float(np.mean(x>np.quantile(z,.95)))
                    print('local',e+1,m,v,tasa,flush=True)
                    out['local'].append(dict(edicion=e+1,modelo=m,version=v,potencia=tasa,valores=x.round(5).tolist()))
        D=[]
        for j,q in enumerate(ex.map(cv.doble,[(repo,e,n,cv.CONFIG) for e in (0,1) for n in range(40,200)],chunksize=1)):
            D.append(q)
            if (j+1)%20==0:print('bloques',j+1,'de 320',round(time.time()-start,1),flush=True)
        for row in meta['tamaño']:
            e=row['edicion'];v=row['version']
            p=np.array(row['p']+[q[v] for i,q in D if i==e-1])
            assert len(p)==200
            n=int((p<=.05).sum())
            print('rechazos',e,v,n,flush=True)
            out['error'].append(dict(edicion=e,version=v,n=n,tasa=n/200,p=p.round(3).tolist()))
        with open('ampliacion.json','x',encoding='utf8') as f:json.dump(out,f,indent=1,ensure_ascii=False)
