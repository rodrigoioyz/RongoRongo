"""Compara la ganancia por orden original frente a b=1 para cada referencia."""
from resultados93 import anterior,puntos,tabla,rango,num,medir
import sys
def calcular(check,bloques=False):
    v=puntos('bloques' if bloques else 'orden',None)
    sufijo='_bloques93.tsv' if bloques else '93.tsv'
    filas=[['serie','primeros','media_puesto','mediana_puesto','media_margen_max','mediana_margen_max','media_z','sorteos_desde_1','media_ganancia_real','media_ganancia_39','dif_medias','controles_con_ganancia_positiva_de_468','sorteos_reales_con_ganancia','cuantos_superan_media_controles']]
    detalle=[['serie','sorteo','ganancia_real','ganancia_media_39','ganancia_max_39','puesto_ganancia']]
    for tag in ['fonck','riu']:
        for ed in ['D1','D2']:
            k=tag+ed
            ganancia=anterior(tag,ed)-v[k+'_b1']
            a=ganancia[:,0]; b=ganancia[:,1:]
            filas.append(medir(k,ganancia)+[num(a.mean()),num(b.mean()),num(a.mean()-b.mean()),sum((b>0).ravel()),sum(a>0),sum(a>b.mean(1))])
            for j,t in enumerate(ganancia):detalle.append([k,j+1,num(t[0]),num(t[1:].mean()),num(t[1:].max()),rango(t)])
    tabla('ventaja'+sufijo,filas,check)
    tabla('diferencias'+sufijo,detalle,check)
    print('OK',len(detalle)-1)
if __name__=='__main__':calcular('--verificar' in sys.argv,'--bloques' in sys.argv)
