"""Contrasta cada campo de Monte Carlo discrepante con la implementación Python de referencia."""
from pathlib import Path
import sys,json
sys.path.insert(0,str(Path(__file__).resolve().parent.parent/'replica'))
import replicar as r
from replicar import cv,cr,cp
def leer(p):return json.loads(Path(p).read_text(encoding="utf-8"))
def cambios(x,y,p=''):
    if x==y:return
    if isinstance(x,dict) and set(x)==set(y):
        for k in x:
            if k!='procesos': yield from cambios(x[k],y[k],p+'/'+str(k))
    elif isinstance(x,list) and len(x)==len(y):
        for i,(u,v) in enumerate(zip(x,y)):yield from cambios(u,v,p+'/'+str(i))
    else:yield p,x,y
def main(repo,ref,calculado):
    cp.pm.efecto=cp.efecto
    out=[]
    def memo(fn):
        saved={}
        def calcular(args):
            key=args[:-1]
            if key not in saved:saved[key]=fn(args)
            return saved[key]
        return calcular
    cv.sim=memo(cv.sim)
    cv.doble=memo(cv.doble)
    cr.sim=memo(cr.sim)
    for m,u,v in [('vecinos','resultados_calibracion_corregido.json','replica_vecinos.json'),('registro','resultados_calibracion_registro_corregido.json','replica_registro.json')]:
        A,B=leer(Path(ref)/u),leer(Path(calculado)/v)
        for k,a,b in cambios(A,B):
            tok=k.split('/')[1:]
            row=dict(serie=m,campo=k,previo=a,replica=b)
            if tok[0]=='nulos':
                _,label,n=tok
                ed,vn=label.split(' ')
                z=cv.sim((repo,int(ed[1])-1,'anterior',0,int(n),cv.CONFIG))[3][vn]
                row['python']=round(z,5)
            if len(tok)==4:
                tipo,i,detalle,n=tok
                x=A[tipo][int(i)];e=x['edicion']-1;n=int(n)
                if tipo=='potencia': z=cv.sim((repo,e,x['modelo'],x['lambda'],n,cv.CONFIG))[3][x['version']]
                elif tipo=='valores': z=cr.sim((repo,e,float(detalle),n,cr.CONFIG))[2][x['conjunto']][x['version']][0]
                elif tipo=='tamaño': z=cv.doble((repo,e,n,cv.CONFIG))[1][x['version']]
                else:raise ValueError(tipo)
                row['python']=round(z,5)
            out.append(row)
            print(row,flush=True)
    assert len(out)==51 and all(x['python']==x['replica'] for x in out if 'python' in x)
    with open('discrepancias.json','x',encoding='utf8') as f:json.dump(out,f,ensure_ascii=False,indent=1)
if __name__=='__main__':main(*sys.argv[1:])
