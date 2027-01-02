"""B1105–B1107. Sin --origen verifica las tablas publicadas sin repetir los ajustes."""
from preparar93 import *
from corpus92 import csv
from itertools import permutations
import argparse
def leer(f):
    with (BASE/f).open(encoding='utf8') as a:return list(csv.reader(a,delimiter='\t'))[1:]
def anterior(tag,ed):
    r=[t for t in leer(f'puntajes_{tag}92.tsv') if t[1]==ed+'_Q_mano']
    assert [int(t[0]) for t in r]==list(range(12))
    return np.array([t[7:] for t in r],float)
def rango(d):return 1+(d[...,1:]>=d[...,:1]).sum(-1)
def puntos(tipo,src):
    arch=f'puntajes_{tipo}93.tsv'
    if src:
        y=np.loadtxt(src/'puntos.tsv')
        assert np.isfinite(y).all() and y.shape[1]==4 and (np.diff(y,axis=1)>=-1.e-8).all()
        cab=['serie','j','observado']+['control%02d'%i for i in range(1,40)]
        r=[cab]
        if tipo=='fact':
            for etiqueta,v in zip(nuevos(),y[:,-1].reshape(-1,12,40),strict=True):
                for j,x in enumerate(v):r.append([etiqueta,j,*x])
        elif tipo in ('orden','bloques'):
            di=y[:,-1].reshape(2,2,12,78)
            for it,tag in enumerate(['fonck','riu']):
                for ie,ed in enumerate(['D1','D2']):
                    for j,orig in enumerate(anterior(tag,ed)[:,0]):
                        x=di[it,ie,j]
                        r.append([tag+ed+'_orden',j,orig,*x[:39]])
                        r.append([tag+ed+'_b1',j,x[0],*x[39:]])
        elif tipo=='citas':
            meta=json.loads((src/'etiquetas.json').read_text())
            for (j,nom,n),x in zip(meta,y[:,-1].reshape(180,40),strict=True):
                r.append([nom,j,*x])
        else:raise ValueError(tipo)
        for t in r[1:]:
            d=np.array(t[2:]); t[2:]=[format(q,'.7f') for q in d]
            assert rango(d)==rango(np.array(t[2:],float))
        tabla(arch,r)
    x={}
    for nom,j,*t in leer(arch):
        v=x.setdefault(nom,[])
        assert int(j)==len(v) and len(t)==40
        v.append(t)
    assert all(len(v)==12 for v in x.values())
    return {k:np.array(v,float) for k,v in x.items()}
def num(n):return format(n,'.4f')
def medir(k,v):
    w=rango(v); m=v[:,0]-v[:,1:].max(1)
    z=(v[:,0]-v[:,1:].mean(1))/v[:,1:].std(1,ddof=1)
    return [k,int(sum(w==1)),num(w.mean()),num(np.median(w)),num(m.mean()),num(np.median(m)),num(z.mean()),','.join(str(j+1) for j in range(12) if w[j]==1) or '-']
def camino(v,chk):
    # Media de las contribuciones al cambiar un componente en cada uno de los seis órdenes.
    def medida(k):
        t=v[k];w=rango(t)
        return np.array([sum(w==1),w.mean(),(t[:,0]-t[:,1:].max(1)).mean()])
    r=[['modo','orden','cambio','origen','destino','dif_primeros','dif_puesto_medio','dif_margen_medio']]
    etiquetas=['Q','comunes','extras']
    for m in ('local','fijo'):
        s=np.zeros((3,3))
        for p in permutations(range(3)):
            a='000'
            for i in p:
                b=a[:i]+'1'+a[i+1:]
                delta=medida(m+b)-medida(m+a)
                s[i]+=delta
                r.append([m,'/'.join(etiquetas[j] for j in p),etiquetas[i],a,b,*map(num,delta)])
                a=b
        assert np.allclose(s.sum(0)/6,medida(m+'111')-medida(m+'000'))
        for k,d in zip(etiquetas,s/6):r.append([m,'media',k,'-','-',*map(num,d)])
    tabla('caminos93.tsv',r,chk)
def procesar(tipo,src):
    piezas=puntos(tipo,src)
    check=not src
    if tipo=='fact':
        assert list(piezas)==list(nuevos())
        piezas.update({'local000':anterior('fonck','D1'),'local111':anterior('fonck','D2')})
        x={nom:piezas[id_] for nom,id_,_,_ in cruces()}
        camino(x,check)
    elif tipo in ('orden','bloques'):
        x=piezas.copy()
        c=[['serie','media_original','media_39','ventaja_media','min_media_control','max_media_control','puesto_de_la_media','n_sorteos_primero']]
        for tag in ('fonck','riu'):
            for ed in ('D1','D2'):
                k=tag+ed;t=x[k+'_orden'];b=x[k+'_b1'];u=anterior(tag,ed)
                assert np.array_equal(t[:,1],b[:,0]) and np.array_equal(t[:,0],u[:,0])
                a=t.mean(0); d=a[1:]
                c.append([k,*map(num,(a[0],d.mean(),a[0]-d.mean(),d.min(),d.max())),rango(a),sum(rango(t)==1)])
                x[k+'_original']=u
        tabla(tipo+'93.tsv',c,check)
    else:
        x=piezas
        assert len(x)==15 and set(x)=={e+'_'+p+'_'+m for e,p,m,L in textos()}|{'orden_aleatorio','interno','reservado'}
    cab=['serie','primeros','media_puesto','mediana_puesto','media_margen_max','mediana_margen_max','media_z','sorteos_desde_1']
    res=[cab]+[medir(k,v) for k,v in x.items()]
    tabla(f'resumen_{tipo}93.tsv',res,check)
    if tipo=='fact':
        t=[['serie','sorteo','puesto','margen_max']]
        for k,v in x.items():
            for j,r in enumerate(v):t.append([k,j+1,rango(r),num(r[0]-r[1:].max())])
        tabla('margenes93.tsv',t,check)
    print('OK',tipo,len(res)-1)
if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('tipo',choices=['fact','orden','citas','bloques'])
    p.add_argument('--origen',type=Path)
    a=p.parse_args();procesar(a.tipo,a.origen)
