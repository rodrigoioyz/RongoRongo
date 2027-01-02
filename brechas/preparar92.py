"""B1095. Generar matrices de evaluación. La entrada privada contiene una lista de
objetos con id, titulo, url, pagina y lineas (versos). No imprime versos. Python 3.12, numpy 2.3.5."""
from corpus92 import textos, tabla
from pathlib import Path
import sys, json, struct, hashlib, re, unicodedata, collections
import numpy as np
SIL=sorted(c+v for c in ['']+list('fghkmnprtv') for v in 'aeiou')
IDX={s:i for i,s in enumerate(SIL)}
# Decisión local ante la falta del módulo de segmentación original. g denota la nasal velar.
PART=set('a e i o u he te ga ka ko ku ki mai atu ana ai mo me nei era ra ta to no na ma ha pa anake'.split())
SEED=3027
def limpiar(linea):
    t=unicodedata.normalize('NFD',linea.casefold().replace('ŋ','g').replace('ng','g'))
    t=''.join(c for c in t if unicodedata.category(c)!='Mn')
    t=re.sub("[‘’'´ʻʼʔ\x60ꞌ]",'',t)
    partes=re.findall('[a-z]+',t)
    return [w for w in partes if re.fullmatch('(?:[fghkmnprtv]?[aeiou])+',w)],len(partes)
def cargar(origen):
    data=json.loads(origen.read_text(encoding='utf-8-sig'))
    fichas=[['id','titulo','pagina','url','lineas','palabras','silabas','omitidas','sha256_normalizado']]
    canciones=[]
    for c in data:
        pares=[limpiar(l) for l in c['lineas']]
        v=[a for a,_ in pares if a]
        n=sum(map(len,v)); m=sum(len(re.findall('[aeiou]',w)) for l in v for w in l)
        huella=hashlib.sha256('\n'.join(' '.join(l) for l in v).encode()).hexdigest()
        assert n and huella not in (a[-1] for a in fichas)
        canciones.append(v)
        fichas.append([c['id'],c['titulo'],c['pagina'],c['url'],len(v),n,m,sum(a for _,a in pares)-n,huella])
    return canciones,fichas
def codificar(doc,rng,dificil=False):
    dic={};filas=[]
    for texto in doc:
        for linea in texto:
            out=[]
            for w in linea:
                if w in PART:
                    if rng.random()<.33:continue
                elif w not in dic:dic[w]=55+len(dic) if rng.random()<.70 else None
                if dic.get(w)!=None:out.append(dic[w])
                else:out.extend(IDX[x] for x in re.findall('[fghkmnprtv]?[aeiou]',w))
            if out:filas.append(out)
    if dificil:
        H={s for s in range(55) if rng.random()<.33}
        filas=[[s+1000000 if s in H and rng.random()<.5 else s for s in lin] for lin in filas]
        pool=np.array([s for lin in filas for s in lin])
        filas=[[int(rng.choice(pool)) if rng.random()<.15 else s for s in lin] for lin in filas]
    return filas
def referencia(doc,seed):
    rng=np.random.default_rng(seed)
    M=np.ones((55,55));f=np.full(55,.5);n=0
    for _ in range(3):
        for L in codificar(doc,rng):
            n+=len(L)
            for t in L:
                if t<55:f[t]+=1
            for a,b in zip(L,L[1:]):
                if max(a,b)<55:M[a,b]+=1
    p=M/M.sum()
    return np.log(p/p.sum(1)[:,None]/p.sum(0)[None,:]),f/n
def contar(filas):
    F=collections.Counter(t for L in filas for t in L)
    ind={s:j for j,(s,v) in enumerate(F.most_common(40))}
    if len(ind)<40:raise ValueError('Menos de 40 tipos en el control')
    C=np.zeros((41,41))
    for L in filas:
        y=[ind.get(x,40) for x in L]
        for u,v in zip(y,y[1:]):C[u,v]+=1
    E=np.outer(C.sum(1),C.sum(0))/C.sum()
    return C[:40,:40].copy(),E[:40,:40].copy(),np.array([F[s] for s in ind])/F.total(),F.total()
def asociacion(B,g):
    idx=np.r_[np.arange(55),np.argsort(-g)[:20]]
    V=np.zeros((76,76));a=(1-.15)**2
    V[:75,:75]=np.log(1-a+a*np.exp(B))[idx][:,idx]
    return V
def frecuencia(g,f,n):
    extras=np.argsort(-g)[:20]
    v=2*(.05**2+1/(f*n))
    d=np.log(f[:,None])-np.log(g[None,:])
    A=-(d**2)/v[:,None]+np.log(.67)
    H=-((d+np.log(2))**2)/v[:,None]+np.log(.33)
    return np.column_stack((np.logaddexp(A,H),H[:,extras],np.full(40,-10.)))
def inicios(g,f,rng):
    u=np.r_[g,g[np.argsort(-g)[:20]]/2]
    P=np.empty((8,40),dtype='u1')
    for r in range(8):
        x=np.r_[np.log(f)+rng.normal(0,.6,40),np.full(75,-99.)]
        y=np.r_[np.log(u)+rng.normal(0,.6,75),-7.+rng.normal(0,1,40)]
        v=np.empty(115,dtype=int)
        v[np.argsort(-x)]=np.argsort(-y)
        P[r]=np.minimum(v[:40],75)
    return P
def muestras(cantos):
    fijos={d+'_'+p+'_'+modo:[x for _,x in filas] for d,p,modo,filas in textos()}
    s=fijos['D2_P_base']
    u=np.random.default_rng([SEED,91]).permutation([x for L in s for x in L])
    cortes=np.cumsum([0]+[len(L) for L in s])
    fijos['orden_aleatorio']=[u[i:j].tolist() for i,j in zip(cortes,cortes[1:])]
    cuentas={k:contar(v) for k,v in fijos.items()}
    for j in range(12):
        B,g=referencia(cantos,[SEED,7,j])
        for nom,c in cuentas.items():yield j,nom,c,B,g
        r=np.random.default_rng([SEED,92,j])
        interno=codificar(cantos,r,True)
        yield j,'interno',contar(interno),B,g
        orden=r.permutation(len(cantos));h=max(1,len(cantos)//2)
        libros=[cantos[i] for i in orden[:h]];reserva=[cantos[i] for i in orden[h:]]
        B2,g2=referencia(libros,[SEED,93,j])
        yield j,'reservado',contar(codificar(reserva,r,True)),B2,g2
def preparar(origen,dest,tag,check=False):
    cantos,fichas=cargar(origen)
    assert tag in ('riu','fonck')
    tabla(tag+'92.tsv',fichas,check)
    dest.mkdir(exist_ok=True,parents=True)
    etiquetas=[]
    with (dest/'ajustes.bin').open('wb') as w:
        w.write(struct.pack('<i',7200))
        for j,nom,(C,E,f,n),B,g in muestras(cantos):
            L=frecuencia(g,f,n)
            etiquetas.append([j,nom,n])
            for v in range(40):
                r=np.random.default_rng([SEED,8,j,v])
                M=asociacion(B[:,r.permutation(55)] if v else B,g)
                P=inicios(g,f,r)
                for x in [C,E,M,L]:w.write(x.astype('<f8',copy=False).tobytes())
                w.write(struct.pack('<i',int(r.integers(2**31))))
                w.write(P.tobytes())
    assert len(etiquetas)==180
    (dest/'etiquetas.json').write_text(json.dumps(etiquetas),encoding='utf8')
    print(tag,len(cantos),[sum(r[i] for r in fichas[1:]) for i in [4,5,6,7]],dest)
if __name__=='__main__':preparar(Path(sys.argv[1]),Path(sys.argv[2]),sys.argv[3],'--verificar' in sys.argv)
