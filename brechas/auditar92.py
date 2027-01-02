"""B1094. Recalcular los numeradores sin volver a ajustar el modelo del borrador.
Pasar la carpeta con los dos JSON de resultados como argumento. No se publican los datos de entrada."""
from corpus92 import tabla
from pathlib import Path
import sys,json
r=Path(sys.argv[1])
filas=[['prueba','n','p_menor_005','media_p','ventaja_declarada','acierto_declarado']]
def cargar(k):
    return json.loads((r/('resultados_clave_'+k+'.json')).read_text(encoding='utf-8-sig'))
def cuenta(t,x):
    v=x['p'];n=sum(a<.05 for a in v)
    assert all(1<=round(a*40)<=40 and abs(a*40-round(a*40))<1e-7 for a in v)
    assert round(n/len(v),2)==x['pasan (p < 0,05)']
    filas.append([t,len(v),n,round(sum(v)/len(v),5),x['ventaja media'],x.get('leídos','-')])
    return n
m=cargar('largo')
for d in ['D1','D2']:
    for tau in ('0.05','0.1'):
        cuenta(d+' sigma '+tau,m['tablillas'][d]['tolerancia '+tau])
for obj in m['prueba']:
    if obj['lengua']=='rapanui' and obj['largo']==10900:cuenta('simulado rapanui difícil',obj)
cuenta('simulado rapanui fácil',m['escritura fácil'])
assert cuenta('Fornander / prosa hawaiana difícil',cargar('cantos')['decisión, con más textos'])==47
tabla('auditoria92.tsv',filas,'--verificar' in sys.argv)
