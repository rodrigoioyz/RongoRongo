"""B1098. Validaciones de las entradas y del primer bloque de ocho inicios.
Uso: python verificar92.py CARPETA con ajustes.bin y puntos.tsv.
Compara una muestra de valores antes de las perturbaciones con otra implementación.
No ejecuta de nuevo las rondas de búsqueda ni emite asignaciones de signos.
"""
from pathlib import Path
import struct,sys
import numpy as np

def verificar(path,indices):
    datos=np.loadtxt(path/'puntos.tsv')
    ancho=8*(1600*2+76*76+40*76)+4+8*40
    with (path/'ajustes.bin').open('rb') as src:
        n=struct.unpack('<i',src.read(4))[0]
        assert n==len(datos)
        assert (path/'ajustes.bin').stat().st_size==4+ancho*n
        for idx in indices:
            src.seek(4+idx*ancho)
            def matriz(d1,d2):
                return np.frombuffer(src.read(d1*d2*8),'<f8').reshape(d1,d2)
            N=matriz(40,40); E=matriz(40,40); B=matriz(76,76); L=matriz(40,76)
            assert (N>=0).all() and (E>=0).all() and (N==N.round()).all()
            assert np.max(abs(B[75,:]))+np.max(abs(B[:,75]))==0 and np.all(L[:,75]==-10)
            src.read(4)
            comienzos=np.frombuffer(src.read(8*40),'u1').astype(int).reshape(8,40)
            C=1-np.exp(B);it=np.arange(40)
            def total(p):
                return L[it,p].sum()+(N*B[np.ix_(p,p)]+E*C[np.ix_(p,p)]).sum()
            def mejor(p):
                # Reconstrucción completa de las contribuciones para cada cambio local.
                for _ in range(400):
                    assert len(set(p[p!=75]))==sum(p!=75)
                    R=L.copy()
                    for A,T in [(N,B),(E,C)]:
                        V=A.copy();np.fill_diagonal(V,0.)
                        R+=V@T[:,p].T+V.T@T[p,:]+np.outer(A.diagonal(),T.diagonal())
                    d=R-R[it,p,None];u=it[p!=75];x=p[:,None];y=p[u]
                    extra=d[u[:,None],p].T
                    for A,T in [(N,B),(E,C)]:
                        extra+=(A[:,u]+A[u,:].T)*(T[x,y]+T[y,x]-T[x,x]-T[y,y])
                    d[:,y]+=extra
                    d[it,p]=0.
                    a,b=np.unravel_index(d.argmax(),d.shape)
                    if d[a,b]<=1e-7:break
                    antes=total(p)
                    if b!=75:p[p==b]=p[a]
                    p[a]=b
                    assert abs(total(p)-antes-d[a,b])<1e-6
                return total(p)
            v=max(mejor(q.copy()) for q in comienzos)
            dif=abs(v-datos[idx,0])
            assert dif<1e-6,(idx,v,datos[idx,0])
            print('OK',idx,'diferencia absoluta',format(dif,'.3g'))
if __name__=='__main__':
    path=Path(sys.argv[1])
    n=struct.unpack('<i',(path/'ajustes.bin').open('rb').read(4))[0]
    verificar(path,[0,39,240,559,580,7199] if n==7200 else [0,39,479])
