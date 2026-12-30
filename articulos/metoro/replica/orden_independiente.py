"""Control independiente de la sección 5.5. No reproduce el programa ausente.
Los datos de Ev ya están en el orden oral; se compara contra el orden contrario.
"""
import sys,json
import numpy as np
import pruebas_metoro as pm
def medir(W,G,t,b):
    n,m=len(W),len(G)
    wtotal=sum(map(len,W))
    todos=[c for g in G for c in g]
    def ventana(i):
        return tuple(c for k,g in enumerate(G) if abs((k+.5)/m-(i+.5)/n)*m<=2.5 for c in g) or tuple(todos)
    def val(v,w):
        f=b.get(w,2e-5)
        return np.log(.3+.7*sum(t[c].get(w,0) if c in t else f for c in v)/len(v)/f)
    V=[ventana(i) for i in range(n)]
    # Media de las n rotaciones, incluyendo la observada.
    rep={w:np.array([val(v,w) for v in V]) for w in {w for s in W for w in s}}
    obs=sum(rep[w][i] for i,s in enumerate(W) for w in s)/wtotal
    nulo=sum(rep[w].mean() for s in W for w in s)/wtotal
    return obs,obs-nulo
def media(x):return float(np.mean(x))
def simetria(x):
    # Contraste unilateral exacto por inversión de signos. Supone líneas intercambiables entre sentidos de forma independiente.
    y=np.array([0.])
    for d in x: y=np.r_[y+d,y-d]
    return float(np.mean(y>=sum(x)-1e-12))
def analisis(oral,edicion):
    d=pm.sin_lagunas(oral)
    grupos={}
    for T in 'ABCE':
        t,b=pm.tabla([f for f in d if f[0][0]!=T],8)
        for i,W,G in d:
            if i[0]!=T: continue
            obs,a=medir(W,G,t,b)
            inv,_=medir(W,G[::-1],t,b)
            grupos.setdefault(i[:2],[]).append(dict(linea=i,asociacion=float(a),ventaja_oral=float(obs-inv)))
    res={}
    for cara,filas in grupos.items():
        x=[r['ventaja_oral'] for r in filas]
        a=[r['asociacion'] for r in filas]
        assert abs(media(a)-media(a[::-1]))<1e-12
        res[cara]=dict(n=len(a),asociacion=media(a),ventajas_positivas=sum(z>0 for z in x),p_unilateral=simetria(x),lineas=filas)
    rng=np.random.default_rng(20261230)
    # Peso igual para las dos tablillas. Remuestreo estratificado por cara.
    muestra=np.zeros(20000)
    diferencia=0
    for cara,f in [('Ca',.5),('Cb',-.5),('Ev',.5),('Er',-.5)]:
        a=np.array([r['asociacion'] for r in grupos[cara]])
        muestra+=f*rng.choice(a,(len(muestra),len(a)),replace=True).mean(axis=1)
        diferencia+=f*media(a)
    return dict(edicion=edicion,caras=res,diferencia=diferencia,ic95=np.quantile(muestra,[.025,.975]).tolist())
if __name__=='__main__':
    for i,oral in enumerate(pm.cargar(sys.argv[1],pm.CONFIG),1):
        r=analisis(oral,i)
        for k,v in r['caras'].items(): print(i,k,v['n'],round(v['asociacion'],5),v['ventajas_positivas'],v['p_unilateral'])
        print(i,r['diferencia'],r['ic95'])
        if '--guardar' in sys.argv:
            with open('orden_D'+str(i)+'.json','x',encoding='utf8') as out:json.dump(r,out,indent=2)
