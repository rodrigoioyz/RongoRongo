"""B1097–1098. Recuento a partir de 40 puntajes por sorteo.
Con la etiqueta sola verifica los resultados guardados, sin repetir el ajuste.
Con --origen carpeta toma el registro continuo de cuatro presupuestos.
"""
import numpy as np
import json, sys, csv, argparse
from pathlib import Path
from corpus92 import BASE,tabla
def cifras(x):
    rangos=1+(x[:,:,1:]>=x[:,:,:1]).sum(2)
    y=x[:,:,1:]
    desv=y.std(2,ddof=1)
    assert np.all(desv>0)
    return rangos,(x[:,:,0]-y.mean(2))/desv
def informe(tag,folder):
    punt='puntajes_'+tag+'92.tsv';suma='resumen_'+tag+'92.tsv'
    if folder:
        y=np.loadtxt(folder/'puntos.tsv')
        assert y.shape==(7200,4) and np.isfinite(y).all() and (np.diff(y,axis=1)>=-1e-8).all()
        meta=json.loads((folder/'etiquetas.json').read_text(encoding='utf8'))
        assert len(meta)==180
        x=y.reshape(12,15,40,4)
        rangos=[cifras(x[:,:,:,i])[0] for i in range(4)]
        datos=[['j','caso','n','puesto_0','puesto_32','puesto_128','puesto_1000','observado']+['control%02d'%i for i in range(1,40)]]
        for j in range(12):
            for i in range(15):
                m=meta[j*15+i]
                assert m[0]==j and m[1]==meta[i][1]
                v=x[j,i,:,-1]
                assert np.all((v[1:]>=v[0])==(v[1:].round(7)>=round(v[0],7)))
                datos.append(m+[r[j,i] for r in rangos]+[format(q,'.7f') for q in v])
        tabla(punt,datos)
    rows=list(csv.reader((BASE/punt).read_text(encoding='utf8').splitlines(),delimiter='\t'))[1:]
    assert len(rows)==180 and all(len(r)==47 for r in rows)
    x=np.array([[float(q) for q in r[7:]] for r in rows]).reshape(12,15,40)
    rangos,z=cifras(x)
    anteriores=np.array([[int(q) for q in r[3:7]] for r in rows]).reshape(12,15,4)
    assert np.array_equal(anteriores[:,:,-1],rangos)
    assert (anteriores>=1).all() and (anteriores<=40).all()
    res=[['caso','min_n','max_n','pasan_0','pasan_32','pasan_128','pasan_1000','mediana_puesto','media_puesto','media_ventaja','cambios_de_decision_128_1000','sorteos_exitosos_desde_1']]
    for i in range(15):
        vals=rows[i::15];nom=vals[0][1]
        assert all(r[1]==nom and int(r[0])==j for j,r in enumerate(vals))
        ns=[int(q[2]) for q in vals];pp=anteriores[:,i,:]==1
        res.append([nom,min(ns),max(ns),*pp.sum(0),float(np.median(rangos[:,i])),round(rangos[:,i].mean(),3),round(z[:,i].mean(),3),sum(pp[:,2]!=pp[:,3]),','.join(str(j+1) for j in range(12) if pp[j,3]) or '-'])
    tabla(suma,res,not folder)
    for obj in res[1:]:print(*obj[:1],*obj[5:11])
    for i in range(6):
        ok=all(res[1+i+a][6]>=6 for a in (0,6))
        print(res[1+i][0][3:], 'cumple el umbral conjunto' if ok else 'no alcanza el umbral')
    return res
if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('tag',choices=['riu','fonck'])
    p.add_argument('--origen',type=Path)
    args=p.parse_args()
    informe(args.tag,args.origen)
