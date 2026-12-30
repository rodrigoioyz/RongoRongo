"""Control cruzado de la regla de decisión en la variante local."""
import json,sys
from pathlib import Path
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from ampliacion import local
from replicar import cv
if __name__=='__main__':
    repo=sys.argv[1]
    z=json.loads(Path('replica_vecinos.json').read_text(encoding='utf8'))
    with ProcessPoolExecutor(3) as ex:
        R=list(ex.map(local,[(repo,e,m,i) for e in [0,1] for m in ['anterior','cualquiera'] for i in range(100)],chunksize=10))
    out=[]
    for e in (0,1):
        for m in ('anterior','cualquiera'):
            for v in cv.V:
                base=np.array(z['nulos'][f'D{e+1} {v}'])
                x=np.array([r[3][v] for r in R if r[:2]==(e,m)])
                for n in sorted(set(np.argsort(base)[378:382])):
                    base[n]=cv.sim((repo,e,'anterior',0,int(n),cv.CONFIG))[3][v]
                a=np.quantile(base,.95)
                b=sorted(base)[380]
                out.append(dict(edicion=e+1,modelo=m,version=v,potencia=float(np.mean(x>a)),p_valor=float(np.mean(x>b))))
    print(out,flush=True)
    Path('control_local.json').write_text(json.dumps(dict(local=out),indent=1),encoding='utf8')
