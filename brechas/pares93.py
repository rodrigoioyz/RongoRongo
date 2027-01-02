"""B1106. Distribución exacta de los pares a→b con extremos fijos.
Los ceros, los finales de renglón y las fronteras de soporte se respetan.
Cada coeficiente entero cuenta ordenamientos de las tres clases a, b y resto.
"""
from corpus92 import textos, tabla
from collections import Counter
from functools import lru_cache
from itertools import permutations,product
from math import comb
from fractions import Fraction
import sys

@lru_cache(None)
def caminos(a,b,o,previo,fin):
    # previo indica que el último signo emitido es a y fin que el último fijo es b.
    if a+b+o==0:return (0,1) if previo and fin else (1,)
    p=[]
    for paso in range(3):
        u=[a,b,o]
        if not u[paso]:continue
        u[paso]-=1
        z=caminos(*u,paso==0,fin)
        inc=int(previo and paso==1)
        p+=[0]*max(0,len(z)+inc-len(p))
        for i,c in enumerate(z):p[i+inc]+=c
    assert sum(p)==comb(a+b+o,a)*comb(b+o,b)
    return tuple(p)
def distribucion(v,x,y):
    assert x!=y
    if len(v)<2:return (1,)
    m=v[1:-1]
    a=m.count(x);b=m.count(y)
    if (not a and v[0]!=x) or (not b and v[-1]!=y):
        return (comb(len(m),a)*comb(len(m)-a,b),)
    return caminos(a,b,len(m)-a-b,v[0]==x,v[-1]==y)
def contar(v,x,y):return sum(a==x and b==y for a,b in zip(v,v[1:]))
def control():
    n=0
    for m in range(7):
        for a in range(m+1):
            for b in range(m-a+1):
                v=[0]*a+[1]*b+[2]*(m-a-b)
                perm=set(permutations(v))
                for i,j in product((0,1,2),repeat=2):
                    q=Counter(contar((i,)+u+(j,),0,1) for u in perm)
                    d=distribucion([i]+v+[j],0,1)
                    assert tuple(q[k] for k in range(max(q)+1))==d
                    n+=1
    return n
def unir(a,b):
    if b==(1,):return a
    p=[0]*(len(a)+len(b)-1)
    for i,v in enumerate(a):
        for j,w in enumerate(b):p[i+j]+=v*w
    return p
def examinar(grupo,x):
    d=[1]; sitios=[];n=0;f=0
    for l,v in grupo:
        d=unir(d,distribucion(v,x,3))
        c=contar(v,x,3);sitios.extend([l]*c)
        n+=v.count(x);f+=v.count(3)
    a=len(sitios)
    assert d[a]>0
    mu=Fraction(sum(i*z for i,z in enumerate(d)),sum(d))
    p=Fraction(sum(d[a:]),sum(d))
    return p,[f'{x:03d}',n,f,a,format(float(mu),'.5f'),format(float(p),'.9g'),len({l[0] for l in sitios}),' '.join(sitios) or '-']
def evaluar(chk):
    print('Verificaciones exhaustivas',control())
    rows=[['ed','soportes','anterior','n_anterior','n003','observadas','esperadas','cola_superior','piezas_con_par','lineas','holm_externo']]
    for ed,p,m,r in textos():
        if m!='base':continue
        gs=[p]+(['DGIRS','ABCE']+(['FJLOTUVWX'] if ed=='D2' else []) if p=='Q' else [])
        for g in gs:
            G=[(l,v) for l,v in r if l[0] in g]
            vals=[examinar(G,x) for x in (670,600,6,64)]
            adj=[None]*4; ant=Fraction(0)
            for k,i in enumerate(sorted(range(4),key=lambda i:vals[i][0])):
                ant=max(ant,min(1,(4-k)*vals[i][0]));adj[i]=ant
            for (_,v),a in zip(vals,adj):
                rows.append([ed,g,*v,format(float(a),'.9g') if g=='DGIRS' else '-'])
    tabla('pares93.tsv',rows,chk)
    print('OK',len(rows)-1,'comparaciones')
if __name__=='__main__':evaluar('--verificar' in sys.argv)
