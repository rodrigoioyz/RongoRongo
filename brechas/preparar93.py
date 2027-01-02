"""B1102. Cruces de ediciones de Q y permutaciones condicionales. Véase plan93.md."""
from replica92 import lectura, frecuencia, asociacion, inicios, SEED, contar, sha
from corpus92 import textos, tabla, sit, BASE, PARES
from collections import Counter
from itertools import product
from pathlib import Path
import numpy as np
import sys, json, hashlib, struct

A,B=[r for ed,p,m,r in textos() if p=='Q' and m=='mano']
comunes=set('ABCDEGIRS')
extras=set('FJLOTUVWX')
assert {l[0] for l,v in A}==comunes|{'Q'}
assert {l[0] for l,v in B}==comunes|extras|{'Q'}
def cruce(k):
    q,r,f=map(int,k)
    return sorted([(l,v) for l,v in (A,B)[q] if l.startswith('Q')]+
                  [(l,v) for l,v in (A,B)[r] if l[0] in comunes]+
                  [(l,v) for l,v in B if f and l[0] in extras],key=lambda p:sit(p[0]))
assert cruce('000')==A and cruce('111')==B
def veces(X):return Counter(g for l,v in X for g in v)
def lista(X):return [g for g,n in veces(X).most_common(40)]
def calcular(X,tipos,b=0):
    assert len(set(tipos))==40
    F=veces(X)
    ix={g:i for i,g in enumerate(tipos)}
    rng=np.random.default_rng([SEED,93,b])
    cuenta=np.zeros((41,41))
    for l,v in X:
        y=[ix.get(s,40) for s in v]
        if b and len(y)>3:
            z=y[1:-1]; rng.shuffle(z); y[1:-1]=z
        for u,w in zip(y,y[1:]):cuenta[u,w]+=1
    n=F.total()
    assert cuenta.sum()==n-len(X)
    E=np.outer(cuenta.sum(1),cuenta.sum(0))/cuenta.sum()
    caso=(cuenta[:40,:40].copy(),E[:40,:40].copy(),np.array([F[s] for s in tipos])/n,n)
    if not b and tipos==lista(X):
        assert all(np.array_equal(a,c) for a,c in zip(caso,contar([v for _,v in X])))
    return caso,np.r_[cuenta.sum(0),cuenta.sum(1)]
def firma(caso):
    return hashlib.sha256(b''.join(np.asarray(v,dtype='<f8').tobytes() for v in caso)).hexdigest()
def cruces():
    cache={}
    for modo in ['local','fijo','empate']:
        for k in map(''.join,product('01',repeat=3)):
            if modo=='empate' and k not in ('000','111'):continue
            x=cruce(k); F=veces(x)
            ids=lista(B if modo=='fijo' else x)
            if modo=='empate':
                u,n=F.most_common()[40]
                assert n==F[ids[-1]]
                ids[-1]=u
            caso=calcular(x,ids)[0]; h=firma(caso); etiqueta=modo+k
            yield etiqueta,cache.setdefault(h,etiqueta),ids,caso
def aleatorios():
    for ed,x in [('D1',A),('D2',B)]:
        ids=lista(x); ref,m=calcular(x,ids)
        hs={firma(ref)}
        for b in range(1,40):
            a,u=calcular(x,ids,b)
            assert np.array_equal(m,u) and all(np.array_equal(r,s) for r,s in zip(ref[1:],a[1:]))
            h=firma(a);assert h not in hs;hs.add(h)
            yield ed,b,a
def referencias(tag):
    d=json.loads((BASE/f'agregados_{tag}92.json').read_text(encoding='utf8'))['tablas']
    return [lectura(d,j,'interno')[1:] for j in range(12)]
previos={'local000','local111'}
def nuevos():
    return {k:a for k,id_,t,a in cruces() if k==id_ and k not in previos}
def filas(tipo,generador=aleatorios):
    if tipo=='fact':
        refs=referencias('fonck')
        for nom,a in nuevos().items():
            for j,(D,g) in enumerate(refs):
                for h in range(40):yield nom,j,0,h,a,D,g
    elif tipo=='orden':
        alt={(ed,b):a for ed,b,a in generador()}
        for tag in ['fonck','riu']:
            refs=referencias(tag)
            for ed in ['D1','D2']:
                for j,(D,g) in enumerate(refs):
                    for b in range(1,40):yield tag+ed,j,b,0,alt[ed,b],D,g
                    for h in range(1,40):yield tag+ed,j,1,h,alt[ed,1],D,g
    else:raise ValueError(tipo)
def preparar(tipo,carpeta,generador=aleatorios):
    n=480*len(nuevos()) if tipo=='fact' else 4*12*78
    carpeta.mkdir(exist_ok=True,parents=True)
    destino=carpeta/'ajustes.bin'; vistos=set()
    with destino.open('xb') as w:
        w.write(struct.pack('<i',n))
        for nom,j,b,h,(C,E,f,t),D,g in filas(tipo,generador):
            r=np.random.default_rng([SEED,8,j,h])
            M=asociacion(D[:,r.permutation(55)] if h else D,g)
            P=inicios(g,f,r)
            datos=b''.join(x.astype('<f8',copy=False).tobytes() for x in (C,E,M,frecuencia(g,f,t)))
            datos+=struct.pack('<i',int(r.integers(2**31)))+P.tobytes()
            clave=hashlib.sha256(datos).digest()
            assert clave not in vistos;vistos.add(clave);w.write(datos)
    assert len(vistos)==n
    print(tipo,n,sha(destino),flush=True)
if __name__=='__main__':preparar(sys.argv[1],Path(sys.argv[2]))
