"""B1104. Selección bibliográfica y ajuste adicional con citas textuales públicas.
Sin transcribir los fragmentos en GitHub. Con --fuente se regeneran los agregados.
"""
from preparar93 import *
from preparar92 import limpiar, cargar, codificar
from replica92 import iterar
from difflib import SequenceMatcher
import unicodedata, re, zlib, base64, argparse
def normalizar(c):
    t=unicodedata.normalize('NFD',' '.join(c['lineas']).casefold())
    return re.sub('[^a-z]','',t).replace('ng','g').replace('b','v')
def seleccionar(d):
    def leer(k):return json.loads((d/(k+'.json')).read_text(encoding='utf-8-sig'))
    base=leer('campbell93'); otros=leer('riu')+leer('fonck')
    fichas=[['codigo','paginas_Campbell','url_cita','lineas','max_letras','referencia_mas_proxima','admitida','tramos','palabras','nucleos','sha256_normalizado']]
    elegidos={}
    for c in base:
        k=c['id']
        mx,o=max((SequenceMatcher(a=normalizar(c),b=normalizar(z),autojunk=False).find_longest_match().size,z['id']) for z in otros)
        # Corte exploratorio decidido después de revisar las coincidencias y antes de puntuar.
        ok=mx<14
        r=[k,c['pagina'],c['url'],len(c['lineas']),mx,o,int(ok)]
        if not ok:
            fichas.append(r+['-']*4);continue
        v=[]
        for j,l in enumerate(c['lineas']):
            if k=='C274' and j==6:continue # token partido
            for trozo in re.split(r'\.{2,}|…',l):
                a,n=limpiar(trozo)
                assert len(a)==n
                if a:v.append(a)
        huella=hashlib.sha256('\n'.join(' '.join(l) for l in v).encode()).hexdigest()
        fichas.append(r+[len(v),sum(map(len,v)),sum(len(re.findall('[aeiou]',w)) for l in v for w in l),huella])
        elegidos.setdefault('C408' if k=='C409' else k,[]).extend(v)
    assert len(elegidos)==8
    tabla('citas93.tsv',fichas)
    cantos=list(elegidos.values())
    print('tramos, palabras, núcleos',np.array([a[7:10] for a in fichas[1:] if a[6]]).sum(0))
    print('tramos, palabras distintos',len({tuple(l) for f in cantos for l in f}),len({w for f in cantos for l in f for w in l}))
    return cantos
def codigos(doc):
    d={}
    for j in range(12):
        rng=np.random.default_rng([SEED,92,j])
        muestra=codificar(doc,rng,True)
        o=rng.permutation(len(doc));h=len(o)//2
        reserva=codificar([doc[i] for i in o[h:]],rng,True)
        for nom,muestra,ref,sem in [('interno',muestra,doc,7),('reservado',reserva,[doc[i] for i in o[:h]],93)]:
            F=Counter(i for L in muestra for i in L)
            ids={i:r for r,(i,_) in enumerate(F.most_common(40))}
            assert len(ids)==40
            X=np.zeros((41,41),dtype=int)
            for L in muestra:
                for i,k in zip(L,L[1:]):X[ids.get(i,40),ids.get(k,40)]+=1
            Z=np.zeros((55,55),dtype=int);f=np.zeros(55,dtype=int);n=0
            r=np.random.default_rng([SEED,sem,j])
            for _ in range(3):
                for L in codificar(ref,r):
                    n+=len(L)
                    for t in L:
                        if t<55:f[t]+=1
                    for i,k in zip(L,L[1:]):
                        if max(i,k)<55:Z[i,k]+=1
            arr=np.r_[F.total(),[F[i] for i in ids],X.ravel(),n,f,Z.ravel()]
            assert arr.min()>=0 and arr.max()<65536
            d[str(j)+'_'+nom]=base64.b64encode(zlib.compress(arr.astype('<u2').tobytes(),9)).decode()
    return d
def crear(ruta,datos):
    ruta.mkdir(parents=True,exist_ok=True)
    file=ruta/'ajustes.bin'; vistos=set(); et=[]
    with file.open('xb') as w:
        w.write(struct.pack('<i',7200))
        for j,nom,(C,E,f,n),D,g in iterar(datos):
            et.append([j,nom,n])
            for h in range(40):
                r=np.random.default_rng([SEED,8,j,h])
                M=asociacion(D[:,r.permutation(55)] if h else D,g)
                P=inicios(g,f,r)
                datos_b=b''.join(x.astype('<f8',copy=False).tobytes() for x in (C,E,M,frecuencia(g,f,n)))
                datos_b+=struct.pack('<i',int(r.integers(2**31)))+P.tobytes()
                clave=hashlib.sha256(datos_b).digest()
                assert clave not in vistos;vistos.add(clave);w.write(datos_b)
    assert len(vistos)==7200
    (ruta/'etiquetas.json').write_text(json.dumps(et),encoding='utf8')
    return sha(file)
if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('carpeta',type=Path)
    p.add_argument('--fuente',type=Path)
    a=p.parse_args()
    ref=BASE/'agregados_citas93.json'
    if a.fuente:
        datos=codigos(seleccionar(a.fuente))
        s=crear(a.carpeta,datos)
        ref.write_text(json.dumps({'sha256_ajustes':s,'tablas':datos},indent=1)+'\n',encoding='utf8',newline='')
    else:
        d=json.loads(ref.read_text(encoding='utf8'))
        s=crear(a.carpeta,d['tablas']);assert s==d['sha256_ajustes']
    print('OK',s)
