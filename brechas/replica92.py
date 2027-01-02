"""B1096. Intercambio por conteos agregados sin versos ni texto continuo.
python replica92.py riu DESTINO [--original .../riu.json]
Sin --original reconstruye la entrada del ajuste y exige igualdad binaria con la original.
Con --original solo genera los conteos y comprueba el archivo de trabajo ya preparado.
"""
from preparar92 import *
import argparse, zlib, base64
from corpus92 import BASE
def sha(path):
    h=hashlib.sha256()
    with path.open('rb') as f:
        for bloque in iter(lambda:f.read(2**20),b''):h.update(bloque)
    return h.hexdigest()
def compactar(cantos,carpeta,tag):
    # Guardar las tablas de referencia de entrenamiento y las cuentas de los dos controles.
    # No se publica una lista de palabras ni asignaciones de signos a sílabas.
    datos={}
    for j in range(12):
        rng=np.random.default_rng([SEED,92,j])
        interno=codificar(cantos,rng,True)
        o=rng.permutation(len(cantos));h=len(o)//2
        reserva=codificar([cantos[i] for i in o[h:]],rng,True)
        for nom,muestra,ref,sem in [('interno',interno,cantos,7),('reservado',reserva,[cantos[i] for i in o[:h]],93)]:
            frec=collections.Counter(i for L in muestra for i in L)
            ids={i:r for r,(i,_) in enumerate(frec.most_common(40))}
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
            arr=np.r_[frec.total(),[frec[i] for i in ids],X.ravel(),n,f,Z.ravel()]
            assert arr.min()>=0 and arr.max()<65536
            datos[str(j)+'_'+nom]=base64.b64encode(zlib.compress(arr.astype('<u2').tobytes(),9)).decode()
    destino=BASE/('agregados_'+tag+'92.json')
    obj={'sha256_ajustes':sha(carpeta/'ajustes.bin'),'tablas':datos}
    destino.write_text(json.dumps(obj,indent=1)+'\n',encoding='utf8',newline='')
def lectura(d,j,nombre):
    s=np.frombuffer(zlib.decompress(base64.b64decode(d[str(j)+'_'+nombre])),dtype='<u2').astype(float)
    n=int(s[0]);f=s[1:41]/n;C=s[41:1722].reshape(41,41)
    E=np.outer(C.sum(1),C.sum(0))/C.sum()
    g=(s[1723:1778]+.5)/s[1722];M=s[1778:].reshape(55,55)+1
    P=M/M.sum();B=np.log(P/P.sum(1)[:,None]/P.sum(0)[None,:])
    return (C[:40,:40],E[:40,:40],f,n),B,g
def iterar(d):
    coleccion={ed+'_'+p+'_'+modo:[l for _,l in filas] for ed,p,modo,filas in textos()}
    filas=coleccion['D2_P_base']
    signos=np.random.default_rng([SEED,91]).permutation([x for L in filas for x in L])
    bordes=np.cumsum([0]+[len(L) for L in filas])
    coleccion['orden_aleatorio']=[signos[i:j].tolist() for i,j in zip(bordes,bordes[1:])]
    cuentas={k:contar(v) for k,v in coleccion.items()}
    for j in range(12):
        interno,B,g=lectura(d,j,'interno')
        for nombre,caso in cuentas.items():yield j,nombre,caso,B,g
        yield j,'interno',interno,B,g
        yield j,'reservado',*lectura(d,j,'reservado')
def reconstruir(tag,carpeta,solo_verifica):
    objeto=json.loads((BASE/('agregados_'+tag+'92.json')).read_text(encoding='utf8'))
    h=hashlib.sha256();et=[]
    carpeta.mkdir(exist_ok=True,parents=True)
    f=None if solo_verifica else (carpeta/'ajustes.bin').open('xb')
    def enviar(b):
        h.update(b)
        if f:f.write(b)
    enviar(struct.pack('<i',7200))
    for j,nom,(C,E,frec,n),B,g in iterar(objeto['tablas']):
        et.append([j,nom,n])
        L=frecuencia(g,frec,n)
        for v in range(40):
            r=np.random.default_rng([SEED,8,j,v])
            M=asociacion(B[:,r.permutation(55)] if v else B,g)
            P=inicios(g,frec,r)
            for x in [C,E,M,L]:enviar(x.astype('<f8',copy=False).tobytes())
            enviar(struct.pack('<i',int(r.integers(2**31)))+P.tobytes())
    if f:
        f.close()
        (carpeta/'etiquetas.json').write_text(json.dumps(et),encoding='utf8')
    assert json.loads((carpeta/'etiquetas.json').read_text(encoding='utf8'))==et
    assert h.hexdigest()==objeto['sha256_ajustes']==sha(carpeta/'ajustes.bin')
    print('OK',tag,h.hexdigest())
if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('tag',choices=['riu','fonck'])
    p.add_argument('carpeta',type=Path)
    p.add_argument('--original',type=Path)
    p.add_argument('--verificar',action='store_true')
    args=p.parse_args()
    if args.original:
        c,fi=cargar(args.original)
        tabla(args.tag+'92.tsv',fi,True)
        compactar(c,args.carpeta,args.tag)
    reconstruir(args.tag,args.carpeta,args.verificar or args.original is not None)
