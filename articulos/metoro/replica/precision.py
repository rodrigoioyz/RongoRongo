"""Contraste de sensibilidad. Distingue exceder el cuantil de obtener p <= 0,05.
Se resuelven los empates por redondeo recalculando los recitados implicados.
"""
import json,sys
from pathlib import Path
import replicar as r
from replicar import cv,cr
def leer(p):return json.loads(Path(p).read_text(encoding='utf8'))
def main(repo):
    a=leer('replica_vecinos.json');b=leer('replica_registro.json');out=[]
    for e in (0,1):
        cfg,L,idf,o,S=cv.base(repo,e,9)
        f,_=r.cp.pm.efecto(cfg,L,idf)
        print(e+1,[(v,f[v,0][1],f[v,1][1]) for v in cv.V])
    def medir(e,m,l,v,z,x,pot,ab=None):
        def valor(n,nulo):
            s=0 if nulo else l
            if ab is None:
                dato=cv.sim((repo,e,'anterior' if nulo else m,s,n,cv.CONFIG))[3][v]
            else:dato=cr.sim((repo,e,s,n,cr.CONFIG))[2][ab][v][0]
            assert round(dato,5)==(z if nulo else x)[n]
            return dato
        assert len(z)==400 and len(x)==100
        corte=sorted(z)[380]
        k=sum(t>corte for t in x);t=0
        for n,p in enumerate(x):
            if p!=corte:continue
            a=valor(n,False);t+=1
            k+=int(sum(y>corte or (y==corte and valor(j,True)>=a) for j,y in enumerate(z))<=19)
        out.append(dict(edicion=e+1,registro=ab,modelo=m,dependencia=l,version=v,cuantil=pot,monte_carlo=k/100,empates=t))
    for q in a['potencia']:
        i,v=q['edicion'],q['version']
        medir(i-1,q['modelo'],q['lambda'],v,a['nulos'][f'D{i} {v}'],q['valores'],q['potencia'])
    for q,z in zip(b['observado'],b['valores']):
        for l in (.5,.75):
            medir(q['edicion']-1,'anterior',l,q['version'],z['0'],z[str(l)],q['potencia'][str(l)],q['conjunto'])
    print('diferencias',sum(p['cuantil']!=p['monte_carlo'] for p in out))
    with open('precision.json','w',encoding='utf8') as f:json.dump(out,f,indent=1,ensure_ascii=False)
if __name__=='__main__':main(sys.argv[1])
