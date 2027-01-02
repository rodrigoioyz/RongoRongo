"""B1110. Permutar solo grupos interiores de cada tramo. Ver grupos93.md."""
from preparar93 import *
from corpus92 import matrices
def agrupar(M):
    d={b:a for a,b in PARES}
    for lin,gr in sorted(M,key=lambda t:(sit(t[0]),t[1])):
        if lin[0] in 'HPKMN':continue
        tramo=[]
        for g in gr:
            actual=[]
            for v in g:
                k=abs(v)
                if k:actual.append(d.get(k,k))
                else:
                    if actual:tramo.append(actual);actual=[]
                    if tramo:yield lin,tramo
                    tramo=[]
            if actual:tramo.append(actual)
        if tramo:yield lin,tramo
def mezclar(x,b):
    r=np.random.default_rng([SEED,93,2,b])
    for l,g in x:
        if b and len(g)>3:
            u=g[1:-1]
            r.shuffle(u)
            g=[g[0],*u,g[-1]]
        yield l,[s for grupo in g for s in grupo]
def bloques():
    for ed,x,M in zip(['D1','D2'],[A,B],matrices()):
        z=list(agrupar(M)); assert list(mezclar(z,0))==x
        print(ed,'tramos, grupos, pares internos, pares entre grupos, tramos con 4+ grupos',
              len(z),sum(len(g) for l,g in z),sum(len(t)-1 for l,g in z for t in g),sum(len(g)-1 for l,g in z),sum(len(g)>3 for l,g in z))
        ids=lista(x); ref,m=calcular(x,ids)
        hs={firma(calcular(x,ids,b)[0]) for b in range(40)}
        for b in range(1,40):
            y=list(mezclar(z,b)); a,u=calcular(y,ids)
            assert np.array_equal(m,u) and all(np.array_equal(r,s) for r,s in zip(ref[1:],a[1:]))
            h=firma(a);assert h not in hs;hs.add(h)
            yield ed,b,a
if __name__=='__main__':
    if sys.argv[1]=='--verificar':assert len(list(bloques()))==78
    else:preparar('orden',Path(sys.argv[1]),bloques)
