"""Análisis del Bastón. Python 3.10+ y NumPy. No ejecuta código de terceros.
python baston_y.py RUTA_A_RONGORONGO --salida resultados_y.json
Usa la matriz escrita de Viento_lluvia.js, sin el recitado. Los índices de línea
y grupo se dan desde uno. Se lee solo el primer bloque comprimido como datos.
"""
import argparse, base64, hashlib, itertools, json, re, zlib
from collections import Counter
from pathlib import Path
import numpy as np

SHA='2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d'
R=9999
def matriz(raiz):
    s=(raiz/'experimentos/Viento_lluvia.js').read_text(encoding='utf8')
    assert hashlib.sha256(s.encode()).hexdigest()==SHA
    return json.loads(zlib.decompress(base64.b64decode(re.search(r'[a-zA-Z0-9+/=]{500,}',s)[0])))[0]

def lineas(ed,edicion):
    pos=[11,10,9,8,7,6,5,4,3,2,1,14,13,12] if edicion==1 else list(range(1,15))
    d={int(re.search(r'\d+',l)[0]):(l,g) for l,g in ed if l.startswith('I')}
    return [d[i] for i in pos]

def leg(g):
    return bool(g) and not (set(g)&{0,999})

def inicio(g):
    return leg(g) and len(g)>1 and g[-1]==76

def extraer(lines,forma='bordes'):
    out=[]
    for j,(l,G) in enumerate(lines):
        for i,g in enumerate(G):
            if not inicio(g):continue
            v=[g[:-1]]
            for a in G[i+1:]:
                if not leg(a) or inicio(a):break
                v.append(a)
            if len(v)!=3 or any(a==[76] for a in v[1:]):continue
            if forma=='enteros':
                if any(76 in a for a in v):continue
                q=tuple('.'.join(map(str,a)) for a in v)
            else:q=(v[0][-1],v[1][0],v[2][0])
            out.append((j,l,i+1,q))
    return out

def unicos(datos):
    return sorted({r[-1] for r in datos})

def corte(lines):
    c=[Counter(tuple(g) for g in G if leg(g)) for l,G in lines]
    claves=sorted(set().union(*c))
    a=np.array([[d[k] for k in claves] for d in c],float)
    a/=np.linalg.norm(a,axis=1)[:,None]
    s=a@a.T
    def coste(i,j):
        return (j-i)-s[i:j,i:j].sum()/(j-i)
    costes={k:float(coste(0,k)+coste(k,len(c))) for k in range(2,len(c)-1)}
    return min(costes,key=costes.get), costes,s

def preparar(datos):
    a=np.array(unicos(datos))
    vs,ix=np.unique(a,return_inverse=True)
    ix=ix.reshape(-1,3)
    return vs,np.eye(len(vs),dtype=int)[ix]

def similitudes(M):
    # M tiene forma (3, vocabulario). Similitud entre vectores de frecuencias
    # con corrección por las coincidencias de una observación consigo misma.
    n=M[0].sum()
    p=M@M.T
    v=np.diag(p)
    q=np.maximum(v-n,0)
    i,j=[0,1,0],[1,2,2]
    with np.errstate(divide='ignore',invalid='ignore'):
        h=(n-1)/n*p[i,j]/np.sqrt(q[i]*q[j])
        c=p[i,j]/np.sqrt(v[i]*v[j])
    return h,c

def resumen(datos):
    vs,a=preparar(datos)
    M=a.sum(0)
    h,c=similitudes(M)
    cantidad=(M>0).sum(1)
    partes=(M>0).astype(int)
    comuns=(partes@partes.T)[[0,1,0],[1,2,2]]
    union=cantidad[[0,1,0]]+cantidad[[1,2,2]]-comuns
    d={str(v):[int(f) for f in M[:,j]] for j,v in enumerate(vs)}
    prod=M[1]*M[2]
    return {'n':len(a),'distintos':cantidad.tolist(),'compartidos':comuns.tolist(),
            'jaccard':(comuns/union).tolist(),'ajustado':h.tolist(),'coseno':c.tolist(),
            'frecuencias_X_Y_Z':d,'producto_YZ':int(prod.sum()),
            'aporte_YZ':{str(vs[i]):int(prod[i]) for i in np.argsort(-prod) if prod[i]>0}}

def cambio(datos,k):
    # Incluye todas las C(14,6) particiones. Se deduplica por sección después del reparto.
    a=unicos(datos)
    x=np.array(a)
    v,ix=np.unique(x,return_inverse=True)
    aa=np.eye(len(v),dtype=np.int32)[ix.reshape(-1,3)]
    lloc={q:i for i,q in enumerate(a)}
    D=np.zeros((14,len(a)),dtype=np.int16)
    for j,l,i,q in datos:D[j,lloc[q]]=1
    tot=D.sum(0)
    def valor(keys):
        s=D[list(keys)].sum(0)
        s1=aa[s>0].sum(0)
        s2=aa[s<tot].sum(0)
        return np.array(similitudes(s1))-np.array(similitudes(s2))
    o=valor(range(k))
    q=np.stack([valor(combo) for combo in itertools.combinations(range(14),k)])
    assert np.isfinite(q).all()
    count=np.sum(abs(q)>=abs(o)-1e-12,0)
    maxP=np.mean(np.max(abs(q),axis=2,keepdims=True)>=abs(o)-1e-12,axis=0)
    return {'orden':'XY YZ XZ. Fila 1 ajustado, fila 2 coseno',
            'diferencias':o.tolist(),'repartos':len(q),'extremos':count.tolist(),
            'p_bilateral':(count/len(q)).tolist(),'p_Bonferroni_3':np.minimum(1,3*count/len(q)).tolist(),
            'p_maximo_3':maxP.tolist()}

def adornos(E,ed,lines,k):
    # El archivo de referencia usa en ambos contrastes los mismos adornos de D2.
    sig=lambda G:[x for g in G for x in g if x not in (0,999)]
    ad={a:[x for l,G in E[1] if l[0]==a for x in sig(G)] for a in 'JLX'}
    C=[Counter(x for l,G in b for x in sig(G)) for b in (lines[:k],lines[k:])]
    p,q=C
    w={x:np.log(((q[x]+.5)/(q.total()+1))/((p[x]+.5)/(p.total()+1))) for x in set(p)|set(q)}
    b={a:float(np.mean([w[x] for j in ad if j!=a for x in ad[j] if x in w and not(a=='051' and x==51)])) for a in ['ninguno','L','051']}
    return {'longitudes':{a:len(t) for a,t in ad.items()},'051_por_objeto':{a:t.count(51) for a,t in ad.items()},
            'log_razon_al_quitar':b,'longitud_secciones':[p.total(),q.total()]}


def permutaciones(y,lines,rng,R,circular=False):
    # Fila 0 original, las otras R reordenan solamente Y dentro de cada línea.
    samples=np.broadcast_to(y,(R+1,len(y))).copy()
    for l in np.unique(lines):
        j=np.where(lines==l)[0]
        if circular:
            ix=(np.arange(len(j))+rng.integers(len(j),size=(R,1)))%len(j)
        else:ix=rng.random((R,len(j))).argsort(axis=1)
        samples[1:,j]=y[j[ix]]
    return samples

def pronostico(datos,seed,circular=False,miembros=(0,2)):
    # Modelo categórico de Y condicionado por un solo extremo. Se omite
    # una línea entera, incluyendo sus etiquetas, del entrenamiento de cada pliegue.
    l=np.array([x[0] for x in datos])
    a=np.array([x[-1] for x in datos])
    n=len(a)
    _,y=np.unique(a[:,1],return_inverse=True)
    b=int(y.max()+1)
    rng=np.random.default_rng(seed)
    P=permutaciones(y,l,rng,R,circular)
    mult=4.
    out={'n':n,'lineas':len(set(l.tolist())),'R':R}
    maxima=[]
    for columna in miembros:
        _,v=np.unique(a[:,columna],return_inverse=True)
        total=np.zeros(len(P))
        base=aciertos=vistos=pares=0
        compartidos=np.zeros(len(P),int)
        lineas={}
        for j in np.unique(l):
            tr=np.where(l!=j)[0]
            test=np.where(l==j)[0]
            m0=np.bincount(y[tr],minlength=b)
            # Una categoría residual para cualquier Y nuevo. Conserva
            # el mismo denominador al comparar ambos modelos.
            p0=(m0+.5)/(len(tr)+.5*(np.count_nonzero(m0)+1))
            p0[m0==0]=.5/(len(tr)+.5*(np.count_nonzero(m0)+1))
            z=(m0.argmax()==y[test]).sum()
            base+=z
            lineas[int(j)+1]={'n':len(test),'base':int(z),'aciertos':0,'suma_bits':0.}
            for val in np.unique(v[test]):
                col=test[v[test]==val]
                c=tr[v[tr]==val]
                vistos+=len(col)*int(len(c)>0)
                m1=np.bincount(y[c],minlength=b)
                num=m1+mult*p0
                # Los empates se resuelven por orden de código.
                ac=int((y[col]==np.argmax(num)).sum())
                aciertos+=ac
                lineas[int(j)+1]['aciertos']+=ac
                if not len(c):continue
                pares+=int((m1[y[col]]>0).sum())
                for h in col:
                    cnt=(P[:,c]==P[:,h,None]).sum(1)
                    compartidos+=(cnt>0)
                    bits=np.log2((cnt/p0[P[:,h]]+mult)/(len(c)+mult))
                    total+=bits
                    lineas[int(j)+1]['suma_bits']+=float(bits[0])
        gain=total/n
        assert pares==int(compartidos[0])
        maxima.append((gain,compartidos))
        p=float((gain>=gain[0]-1e-12).mean())
        out['XZ'[columna//2]]={'base_aciertos':int(base),'aciertos':aciertos,'extremo_conocido':vistos,
             'pares_conocidos':pares,'pares_media_nula':float(compartidos[1:].mean()),
             'p_reaparicion':float((compartidos>=pares).mean()),'ganancia_bits':float(gain[0]),'azar_bits':float(gain[1:].mean()),
             'p_unilateral':p,'p_bonf_2':min(1.,2*p),'por_linea':lineas}
    if len(maxima)==2:
        for ix,nom in enumerate(['bits','reapariciones']):
            dif=maxima[0][ix]-maxima[1][ix]
            out['X_menos_Z_'+nom]={'observado':float(dif[0]),'media_nula':float(dif[1:].mean()),
                     'p_unilateral_nulo_conjunto':float((dif>=dif[0]-1e-12).mean())}
    return out

def transferencia(train,ext):
    # Evalúa tanto el reconocimiento del puesto intermedio como el pronóstico
    # de su código en otra pieza. Y y Z se intercambian *por línea*.
    t=np.array(unicos(train))
    b=[Counter(t[:,i]) for i in range(3)]
    bx,by,bz=b
    def score(s):return np.log2((by[s]+.5)/(bz[s]+.5))
    def w(y):return (by[y]+.5)/(len(t)+.5*(len(by)+1))
    def pred(i,x,z):
        r=t[t[:,i]==x,1]
        return np.log2((((r==z).sum()/w(z))+4)/(len(r)+4))
    if not ext:return {'n':0,'estado':'sin tríos utilizables en la matriz'}
    labs=sorted(set(r[1] for r in ext))
    gains=[]
    for j in [0,2]:
        gains.append(float(np.mean([pred(j,p[j],p[1]) for *_,p in ext])))
    m=[]
    for _,l,i,(x,y,z) in ext:
        m.append((l,i,x,y,z,float(score(y)-score(z))))
    dif=np.array([sum(q[-1] for q in m if q[0]==l) for l in labs])
    flips=np.array(list(itertools.product([-1,1],repeat=len(dif))))
    a=np.array([r[-1] for r in m])
    return {'n':len(a),'lineas':len(labs),'favorece_Y':int((a>1e-12).sum()),
        'empate':int((abs(a)<=1e-12).sum()),'favorece_Z':int((a< -1e-12).sum()),
        'p_lineas_unilateral':float(((flips@dif)>=dif.sum()-1e-10).mean()),
        'ganancias_desde_X_Z':gains,'lugar_y_margen':m}


def perfil(datos):
    # Comparación de cada puesto consigo mismo en otra sección.
    dist={}
    for col in range(3):
        g=[Counter(t[col] for t in unicos([r for r in datos if (r[0]<6)==b])) for b in [True,False]]
        s=set(g[0])|set(g[1])
        frec=np.array([[z[v] for v in sorted(s)]for z in g])
        probs=frec/frec.sum(1)[:,None]
        dist['XYZ'[col]]={'masa_11_y_71':[g[i][11]+g[i][71] for i in range(2)],
         'numero_efectivo':(1/(probs**2).sum(1)).tolist(),
         'similitud_entre_secciones':float((probs[0]@probs[1])/np.prod(np.linalg.norm(probs,axis=1)))}
    return dist

def barrido(lines):
    out=[]
    for ix,(l,G) in enumerate(lines):
        for j,g in enumerate(G):
            if g!=[10,79] or not j:continue
            ant=G[j-1]
            v=[]
            for a in G[j:]:
                if not leg(a) or inicio(a):break
                v.append(a)
            out.append({'orden':ix+1,'linea':l,'grupo_previo':j,'previo':ant,'desde_010_079':v})
    return out

def sensibilidad(datos,seed,k=6):
    r=[a for a in datos if a[0]>=k]
    ct=Counter(t[-1] for t in r)
    partes={'sin_duplicados':[x for x in r if ct[x[-1]]==1],
     'sin_X_090':[x for x in r if x[-1][0]!=90],
     'sin_X_071_072_090':[x for x in r if x[-1][0] not in (71,72,90)],
     'sin_Y_011_071':[x for x in r if x[-1][1] not in (11,71)],
     'sin_ultima_linea':[x for x in r if x[0]!=13],
     'desde_linea_5':[x for x in datos if x[0]>=4]}
    return {k:pronostico(p,seed) for k,p in partes.items()}

def parejas(datos):
    d=[x for x in datos if x[0]>=6]
    out={}
    for a,b,n in [(0,1,'XY'),(1,2,'YZ')]:
        ids={}
        for j,l,i,q in d:
            key=str(q[a])+'-'+str(q[b])
            ids.setdefault(key,[]).append((l,i,q))
        out[n]={k:w for k,w in ids.items() if len(set(r[0] for r in w))>1}
    return out

def recorte(datos):
    # Sensibilidad al vocabulario de ambos lados sin elegir la mejor partición a posteriori.
    sal={}
    for k in (4,5,6,7,8):
        dos=[resumen([x for x in datos if (x[0]<k)==a])for a in [True,False]]
        sal[k]={'ajustado_YZ':[r['ajustado'][1] for r in dos],
                'coseno_YZ':[r['coseno'][1] for r in dos]}
    return sal


def nueva_frontera(datos,s,seed):
    """Exploratorio. Bajo intercambio de líneas volver a elegir el corte en cada sorteo."""
    rng=np.random.default_rng(seed)
    perm=np.vstack([np.arange(14),rng.random((R,14)).argsort(1)])
    total=s.sum()
    v=perm[:,:,None]==np.arange(14)
    pref=v.cumsum(axis=1,dtype=np.int16)
    sc=[]
    for k in range(2,13):
        x=pref[:,k-1]
        simtot=(x@s)
        den=(simtot*x).sum(1)
        sc.append(14-den/k-(total-2*simtot.sum(1)+den)/(14-k))
    best=np.argmin(np.array(sc),axis=0)+2
    assert best[0]==6
    masks=pref[np.arange(len(perm)),best-1]
    # Al intercambiar ambos conjuntos de líneas el contraste bilateral no cambia.
    keys=np.minimum(masks@(1<<np.arange(14)),(1-masks)@(1<<np.arange(14)))
    a=unicos(datos)
    _,v=preparar(datos)
    ix={q:i for i,q in enumerate(a)}
    B=np.zeros((14,len(a)),np.int16)
    for j,l,g,q in datos:B[j,ix[q]]=1
    cache={}
    for key in np.unique(keys):
        sel=(key&(1<<np.arange(14)))!=0
        m,n=[v[B[z].any(0)].sum(0) for z in [sel,~sel]]
        cache[key]=np.abs(np.array(similitudes(m))-np.array(similitudes(n)))
    dist=np.stack([cache[key] for key in keys])
    valid=np.isfinite(dist).all(axis=(1,2))
    q=dist[valid]
    return {'sorteos_mas_observado':len(perm),'evaluables':int(valid.sum()),
            'extremos_YZ_ajustado':int((q[:,0,1]>=dist[0,0,1]-1e-12).sum()),
            'p_ambos':np.mean(q>=dist[0]-1e-12,axis=0).tolist(),
            'p_maximo_3':np.mean(q.max(axis=2,keepdims=True)>=dist[0]-1e-12,axis=0).tolist()}



def fuera_del_baston(ed,lines,k=6):
    """Comparar grupos enteros. Enumerar reordenamientos equiprobables de Y."""
    tr=[r for r in extraer(lines,'enteros') if r[0]>=k]
    xys={q[:2] for _,_,_,q in tr}
    yzs={q[1:] for _,_,_,q in tr}
    res={}
    for pieza in 'GT':
        ext=extraer([(l,g) for l,g in ed if l.startswith(pieza)],'enteros')
        if not ext:continue
        x,y,z=zip(*(r[-1] for r in ext))
        halls=[]
        for _,l,i,q in ext:
            for _,s,j,m in tr:
                if m[:2]==q[:2] or m[1:]==q[1:]:
                    halls.append([l,i,q,s,j,m])
        def score(v):
            return sum(u in xys for u in zip(x,v)),sum(u in yzs for u in zip(v,z))
        obs=score(y)
        assert len(y)<=9
        glob=Counter(score(v) for v in itertools.permutations(y))
        bloques=itertools.groupby(ext,key=lambda r:r[0])
        op=[list(itertools.permutations([r[-1][1] for r in b])) for l,b in bloques]
        loc=Counter(score(sum(v,())) for v in itertools.product(*op))
        def resumen_perm(d):
            n=d.total()
            return dict(permutaciones_con_multiplicidad=n,media_XY=sum(v[0]*a for v,a in d.items())/n,
               p_XY=sum(a for v,a in d.items() if v[0]>=obs[0])/n,
               p_XY_menos_YZ=sum(a for v,a in d.items() if v[0]-v[1]>=obs[0]-obs[1])/n)
        res[pieza]=dict(n=len(y),coincidencias=halls,XY_YZ=obs,
                    global_Y=resumen_perm(glob),por_linea_Y=resumen_perm(loc))
    # Contextos leídos sin exigir que el pasaje sea un trío entero.
    res['contextos_seleccionados_despues']=[
        (l,i+1,G[max(0,i-1):i+4]) for l,G in ed for i,g in enumerate(G[:-1])
        if (g in [[48,76],[430,76]] and G[i+1] in [[530],[70]])
        or (i>0 and G[i-1]==[6,74] and inicio(g))]
    return res

def informe(E,i):
    ed=E[i-1]
    lines=lineas(ed,i)
    k,c,s=corte(lines)
    tr=extraer(lines)
    assert k==6
    p,q=[ [r for r in tr if (r[0]<k)==j] for j in [True,False]]
    assert [len(unicos(p)),len(unicos(q))]==([118,145] if i==1 else [113,125])
    assert len(q)==(146 if i==1 else 126)
    assert resumen(q)['distintos'][1]==49
    sem=2590+i
    ent=extraer(lines,'enteros')
    x={'lineas':[l for l,g in lines],'corte':k,'costes':c,'adornos':adornos(E,ed,lines,k),
       'triples_antes_de_deduplicar':tr,'primera':resumen(p),'segunda':resumen(q),
       'perfil':perfil(tr),'cambio_fijo':cambio(tr,k),'cambio_nuevo_corte':nueva_frontera(tr,s,3210+i),
       'cambio_enteros':cambio(ent,k),'cortes_vecinos':recorte(tr),
       'quitar_cinco':resumen([r for r in tr if not set(r[-1])&{11,71,90,600,700}]),
       'prediccion_1':pronostico(p,sem),'prediccion_2':pronostico(q,sem),
       'circulares_2':pronostico(q,sem,circular=True),
       'grupos_completos_2':pronostico([r for r in ent if r[0]>=k],sem),
       'sensibilidad_2':sensibilidad(tr,sem),'parejas_recurrentes_2':parejas(tr),
       'grupo_010_079':barrido(lines)}
    x['grupos_en_otras_piezas']=fuera_del_baston(ed,lines,k)
    for tablero in 'GT':
        ext=extraer([(l,g) for l,g in ed if l.startswith(tablero)])
        x[tablero]=transferencia(q,ext)
        if tablero=='G':x['G_sin_6']=transferencia(q,[r for r in ext if r[1] not in ('Gv6','Gb6')])
    return x

if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('raiz',type=Path)
    parser.add_argument('--salida',type=Path,default=Path('resultados_y.json'))
    args=parser.parse_args()
    E=matriz(args.raiz)
    r={'SHA256_matriz':SHA,'numpy':np.__version__,'orden_pares':['XY','YZ','XZ']}
    for i in [1,2]:
        clave='D'+str(i)
        v=r[clave]=informe(E,i)
        print(clave,'corte',v['corte'],'p YZ',v['cambio_fijo']['p_bilateral'][0][1],
              'p YZ con nuevo corte',v['cambio_nuevo_corte']['p_ambos'][0][1])
        for lado in 'XZ':
            a=v['prediccion_2'][lado]
            print(lado,'aciertos',a['aciertos'],'pares',a['pares_conocidos'],'p',a['p_reaparicion'])
    args.salida.write_text(json.dumps(r,ensure_ascii=False,indent=1,allow_nan=False)+'\n',encoding='utf8')
