"""B1100. Diagnóstico descriptivo posterior, sin nuevos ajustes."""
from corpus92 import BASE,tabla
import numpy as np
import csv,sys
sal=[['referencia','sorteo_desde_1','gana_real','max_gana_un_control','id_control','candidatos_ganadores','D1_y_D2_reales','sin_fusion','con_fusion']]
for fuente in ['riu','fonck']:
    con=list(csv.reader((BASE/('puntajes_'+fuente+'92.tsv')).read_text(encoding='utf8').splitlines(),delimiter='\t'))[1:]
    for j in range(12):
        t=con[15*j:15*j+12]
        assert [r[1] for r in t]==[f'{ed}_{testigo}_{modo}' for ed in ['D1','D2'] for testigo in 'PHQ' for modo in ['base','mano']]
        a=np.array([r[7:] for r in t],float)
        assert np.all((a==a.max(axis=1)[:,None]).sum(axis=1)==1)
        gana=a.argmax(axis=1)
        n=np.bincount(gana,minlength=40)
        assert n[0]==sum(r[6]=='1' for r in t)
        igual=(gana[:6]==0)&(gana[6:]==0)
        sal.append([fuente,j+1,n[0],max(n[1:]),1+n[1:].argmax(),np.count_nonzero(n),int(igual.sum()),np.sum(gana[::2]==0),np.sum(gana[1::2]==0)])
tabla('coincidencias92.tsv',sal,'--verificar' in sys.argv)
