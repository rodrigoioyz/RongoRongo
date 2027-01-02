"""B1113. Controles posteriores definidos en control93.md."""
from preparar93 import *
from bloques93 import bloques
from mezcla92 import barajar
from campbell93 import seleccionar
from resultados93 import medir,rango,leer
import argparse,zlib,base64
def preparar_extra(folder,src):
    path=BASE/'mezcla_citas93.json'
    d=json.loads((BASE/'agregados_citas93.json').read_text(encoding='utf8'))['tablas']
    if src:
        doc=seleccionar(src)
        nums=[base64.b64encode(zlib.compress(barajar(doc,j).astype('<u2').tobytes(),9)).decode() for j in range(12)]
        path.write_text(json.dumps(nums,indent=1)+'\n',encoding='utf8',newline='')
    nums=json.loads(path.read_text(encoding='utf8'))
    casos={'empate'+ed:nuevos()['empate'+k] for ed,k in [('D1','000'),('D2','111')]}
    casos.update({'bloques'+ed:a for ed,b,a in bloques() if b==1})
    casos['reserva']=None
    folder.mkdir(parents=True,exist_ok=True)
    with (folder/'ajustes.bin').open('xb') as out:
        out.write(struct.pack('<i',2400))
        for nom,caso in casos.items():
            for j in range(12):
                (old,_,f,n),D,g=lectura(d,j,'interno' if caso else 'reservado')
                if caso:C,E,f,n=caso
                else:
                    C=np.frombuffer(zlib.decompress(base64.b64decode(nums[j])),dtype='<u2').astype(float).reshape(41,41)
                    E=(np.outer(C.sum(1),C.sum(0))/C.sum())[:40,:40]
                    C=C[:40,:40]
                    assert not np.array_equal(C,old)
                L=frecuencia(g,f,n)
                for h in range(40):
                    r=np.random.default_rng([SEED,8,j,h])
                    M=asociacion(D[:,r.permutation(55)] if h else D,g)
                    P=inicios(g,f,r)
                    for x in (C,E,M,L):out.write(x.astype('<f8',copy=False).tobytes())
                    out.write(struct.pack('<i',int(r.integers(2**31)))+P.tobytes())
    print(sha(folder/'ajustes.bin'))
def resumen(folder):
    nombres=['empateD1','empateD2','bloquesD1','bloquesD2','reserva']
    if folder:
        mat=np.loadtxt(folder/'puntos.tsv')
        assert mat.shape==(2400,4) and np.isfinite(mat).all() and (np.diff(mat,axis=1)>=-1e-8).all()
        r=[['serie','j','observado']+['control%02d'%i for i in range(1,40)]]
        for k,y in zip(nombres,mat[:,-1].reshape(5,12,40)):
            for j,v in enumerate(y):
                vs=[format(x,'.7f') for x in v];assert rango(v)==rango(np.array(vs,float))
                r.append([k,j,*vs])
        tabla('puntajes_control93.tsv',r)
    raw=leer('puntajes_control93.tsv')
    r=[['serie','primeros','media_puesto','mediana_puesto','media_margen_max','mediana_margen_max','media_z','sorteos_desde_1']]
    for k in nombres:
        assert [int(l[1]) for l in raw if l[0]==k]==list(range(12))
        v=np.array([l[2:] for l in raw if l[0]==k],float)
        r.append(medir(k,v))
        if k.startswith('bloques'):
            real=np.array([l[2:] for l in leer('puntajes_citas93.tsv') if l[0]==k[-2:]+'_Q_mano'],float)
            r.append(medir('ganancia_'+k,real-v))
    tabla('resumen_control93.tsv',r,not folder)
    print('OK')
if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('--preparar',type=Path)
    p.add_argument('--fuente',type=Path)
    p.add_argument('--resumir',type=Path)
    a=p.parse_args()
    if a.preparar:preparar_extra(a.preparar,a.fuente)
    else:resumen(a.resumir)
