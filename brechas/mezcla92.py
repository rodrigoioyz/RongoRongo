"""Control posterior fijado en reserva92.md. Solo se ajustan las versiones desordenadas."""
from replica92 import *
from resumir92 import cifras
import csv
def barajar(cantos,j):
    r=np.random.default_rng([SEED,92,j])
    codificar(cantos,r,True)
    o=r.permutation(len(cantos))
    muestra=codificar([cantos[i] for i in o[len(cantos)//2:]],r,True)
    frec=collections.Counter(x for L in muestra for x in L)
    ind={t:i for i,(t,_) in enumerate(frec.most_common(40))}
    y=np.random.default_rng([SEED,94,j]).permutation([ind.get(t,40) for L in muestra for t in L])
    C=np.zeros((41,41),int)
    h=0
    for L in muestra:
        q=y[h:h+len(L)];h+=len(L)
        for a,b in zip(q,q[1:]):C[a,b]+=1
    assert h==frec.total() and C.sum()==h-len(muestra)
    assert list(np.bincount(y,minlength=41)[:40])==[frec[t] for t in ind]
    return C
def preparar_control(tag,folder,original=None):
    cuenta=BASE/('orden_'+tag+'92.json')
    if original:
        cantos,fichas=cargar(original)
        tabla(tag+'92.tsv',fichas,True)
        nums=[base64.b64encode(zlib.compress(barajar(cantos,j).astype('<u2').tobytes(),9)).decode() for j in range(12)]
        cuenta.write_text(json.dumps(nums,indent=1)+'\n',encoding='utf8',newline='')
    nums=json.loads(cuenta.read_text(encoding='utf8'))
    prev=json.loads((BASE/('agregados_'+tag+'92.json')).read_text(encoding='utf8'))['tablas']
    folder.mkdir(exist_ok=True,parents=True)
    with (folder/'ajustes.bin').open('xb') as out:
        out.write(struct.pack('<i',480))
        for j in range(12):
            (old,oldE,f,n),B,g=lectura(prev,j,'reservado')
            C=np.frombuffer(zlib.decompress(base64.b64decode(nums[j])),dtype='<u2').astype(float).reshape(41,41)
            E=np.outer(C.sum(1),C.sum(0))/C.sum()
            assert not np.array_equal(C[:40,:40],old)
            L=frecuencia(g,f,n)
            for h in range(40):
                r=np.random.default_rng([SEED,8,j,h])
                M=asociacion(B[:,r.permutation(55)] if h else B,g)
                P=inicios(g,f,r)
                for x in (C[:40,:40],E[:40,:40],M,L):out.write(x.astype('<f8',copy=False).tobytes())
                out.write(struct.pack('<i',int(r.integers(2**31)))+P.tobytes())
def resumen_control(tag,folder):
    file='mezcla_'+tag+'92.tsv'
    p=list(csv.reader((BASE/('puntajes_'+tag+'92.tsv')).read_text(encoding='utf8').splitlines(),delimiter='\t'))
    prev=[q for q in p if q[1]=='reservado']
    if folder:
        a=np.loadtxt(folder/'puntos.tsv')
        assert a.shape==(480,4) and np.all(np.diff(a,axis=1)>=-1e-8)
        v=a[:,-1].reshape(12,1,40)
        puestos,z=cifras(v)
        t=[['j','n','orden_original','orden_mezclado','observado']+['control%02d'%i for i in range(1,40)]]
        for j,q in enumerate(prev):
            assert j==int(q[0])
            t.append([j,q[2],q[6],puestos[j,0],*[format(x,'.7f') for x in v[j,0]]])
        tabla(file,t)
    t=list(csv.reader((BASE/file).read_text(encoding='utf8').splitlines(),delimiter='\t'))[1:]
    assert len(t)==12
    for j,q in enumerate(t):
        assert q[2]==prev[j][6] and q[1]==prev[j][2]
        assert int(q[3])==1+sum(float(v)>=float(q[4]) for v in q[5:])
    for i in [2,3]:
        rr=[int(q[i]) for q in t]
        print(tag,i,'primeros',rr.count(1),'media',np.mean(rr),'puestos',rr)
if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('tag',choices=['riu','fonck'])
    p.add_argument('--original',type=Path)
    p.add_argument('--preparar',type=Path)
    p.add_argument('--resumir',type=Path)
    args=p.parse_args()
    if args.preparar:preparar_control(args.tag,args.preparar,args.original)
    else:resumen_control(args.tag,args.resumir)
