"""Réplica de los 6.800 recitados. Mantiene las semillas y los generadores de las series.
El motor opcional acelera el ajuste. Si falta, se usa la versión de referencia Python.
"""
import os,sys,ctypes as ct,time,json,itertools
from pathlib import Path
import numpy as np
import compatibilidad as cp
import calibracion_vecinos as cv, calibracion_registro as cr
lib=Path(__file__).with_name('motor.dll' if os.name=='nt' else 'motor.so')
rapido=lib.exists() and '--referencia' not in sys.argv
if rapido:
    motor=ct.CDLL(str(lib.resolve())).efecto_cpp
    motor.argtypes=[ct.c_void_p]*4
    motor.restype=ct.c_int

def efecto(cfg,L,idf,conjuntos=None):
    assert cfg['decimales_empate']==9 and cfg['contexto']==cp.pm.CONFIG['contexto']
    assert conjuntos is None or conjuntos=={'A y B':'AB','C y E':'CE'}
    a=[len(L)]
    for i,w,g in L:
        a.append('ABCE'.index(i[0]))
        for seq in (g,w):
            a.append(len(seq))
            for s in seq:
                a.append(len(s))
                a.extend(x if x is not None else 804 for x in s)
    dat=np.array(a,dtype=np.int32)
    wt=np.array([idf.get(w,0.) for w in range(804)]+[idf.get(None,0.)],dtype=np.float64)
    siz=[len(w) for i,w,g in L]
    al=np.zeros(sum(siz),dtype=np.int32);res=np.zeros((3,2,3,2))
    if motor(*(z.ctypes.data for z in [dat,wt,al,res])): raise ValueError('Corpus inesperado')
    def r(k):
        return {(v,j):(float(s/n),int(n)) for b,v in enumerate(cv.V) for j,(s,n) in enumerate(res[k,b]) if n}
    return ({k:r(j+1) for j,k in enumerate(conjuntos)} if conjuntos else r(0)),[x.tolist() for x in np.split(al,np.cumsum(siz)[:-1])]
cp.pm.efecto=efecto if rapido else cp.efecto

def control(repo):
    for e in (0,1):
        cfg,L,idf,o,S=cv.base(repo,e,9)
        r,al=cp.efecto(cfg,L,idf)
        assert cp.sv.por_grupo(L,al)==S
        for v in cv.V:assert abs(o[v]-(r[v,1][0]-r[v,0][0]))<1e-12
        print('D',e+1,o,flush=True)
        for sim in [(repo,e,'anterior',0,0,cv.CONFIG),(repo,e,'cualquiera',.5,0,cv.CONFIG)]:
            print(cv.sim(sim)[3],flush=True)
    print('OK',flush=True)

def comparar(f,g):
    x,y=[json.loads(Path(h).read_text(encoding='utf8')) for h in [f,g]]
    x['config'].pop('procesos');y['config'].pop('procesos')
    def dif(a,b,p=''):
        if a==b:return
        if isinstance(a,dict) and set(a)==set(b):
            for k in a:yield from dif(a[k],b[k],p+'/'+str(k))
        elif isinstance(a,list) and len(a)==len(b):
            for j,(c,d) in enumerate(zip(a,b)): yield from dif(c,d,p+'/'+str(j))
        else:yield (p,a,b)
    diferencias=list(dif(x,y));print(f,len(diferencias),'diferencias',diferencias[:12],flush=True)
    return diferencias
if __name__=='__main__':
    inicio=time.time()
    repo=sys.argv[1]
    print('Motor',('C++' if rapido else 'Python'),flush=True)
    if '--control' in sys.argv:control(repo)
    else:
        for tipo,m,base in [('vecinos',cv,'resultados_calibracion.json'),('registro',cr,'resultados_calibracion_registro.json')]:
            if '--'+('registro' if tipo=='vecinos' else 'vecinos') in sys.argv:continue
            out='replica_'+tipo+'.json'
            if Path(out).exists():raise FileExistsError(out)
            n=int(os.environ.get('PROCESOS','4'))
            print(tipo,n,flush=True)
            m.CONFIG['procesos']=n
            old=sys.argv[:];sys.argv=[sys.argv[0],repo,'--salida',out]
            m.main()
            sys.argv=old
            print('Duración acumulada (s)',time.time()-inicio,flush=True)
            if Path(base).is_file(): comparar(base,out)
