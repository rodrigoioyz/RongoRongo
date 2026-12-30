"""Controles del recitado y concordancia entre los localizadores y los datos codificados."""
import csv,sys,json
from pathlib import Path
from collections import Counter
import pruebas_metoro as pm
def datos(repo):
    O=pm.cargar(repo,pm.CONFIG)
    assert [x[:2] for x in O[0]]==[x[:2] for x in O[1]]
    z={}
    for k,d in enumerate(O,1):
        for conjunto in ['A','B','C','E','ABCE']:
            l=[r for r in d if r[0][0] in conjunto]
            q=Counter(x for i,w,g in l for s in w for x in s)
            signos=Counter(x for i,w,g in l for s in g for x in s)
            z[str(k)+conjunto]=[len(l),sum(len(g) for i,w,g in l),len(set(signos)-{0}),sum(len(w) for i,w,g in l),sum(q.values()),len(set(q)-{None}),q[None],sum(bool(0 in s) for i,w,g in l for s in g)]
    return z,O
def main(original,corpus,ruta_cotejo,ruta_csv):
    z0,A=datos(original);z1,B=datos(corpus)
    assert all([(i,g) for i,w,g in e]==[(i,g) for i,w,g in f] for e,f in zip(A,B))
    ubic={x:(i,j,k)for i,w,g in A[0]for j,s in enumerate(w,1)for k,x in enumerate(s,1)}
    q=Counter(x for i,w,g in A[0]for s in w for x in s)
    unicos={x for x in q if x is not None and q[x]==1}
    S=[]
    for a,b in [('A','codigos_una_aparicion'),('B','codigos_unicos'),('CE','codigos')]:
        S+=json.loads((Path(ruta_cotejo)/('revision'+a+'.json')).read_text(encoding='utf-8-sig'))[b]
    assert set(x['codigo'] for x in S)==unicos and len(S)==len(unicos)==343
    dic={int(x['codigo']):x for x in csv.DictReader(open(ruta_csv,encoding='utf-8-sig'))}
    print('diferencias de localización',[(s['codigo'],ubic[s['codigo']],s['linea'],s['segmento']) for s in S if ubic[s['codigo']][:2]!=(s['linea'],s['segmento'])])
    S.sort(key=lambda s:s['codigo'])
    rev=Counter(s['estado'] for s in S if dic[s['codigo']]['origen'].startswith('Aparece una vez'))
    assert sum(rev.values())==277
    with open('inventario.json','w',encoding='utf8') as f:json.dump(dict(campos=['líneas','grupos','signos sin 0','segmentos','posiciones','tipos sin nulo','nulos','grupos con 0'],anterior=z0,analisis=z1,revision=rev),f,indent=1,ensure_ascii=False)
    corr={s['codigo']:s for s in S}
    actual=Counter(x for i,w,g in B[0]for s in w for x in s)
    with open('vocabulario_cotejado.csv','w',encoding='utf8',newline='') as f:
        wr=csv.writer(f,lineterminator='\n')
        wr.writerow(['codigo','etiqueta_previa','lectura_del_unico_o_forma_operativa','n_previo','n_analisis','linea_unico','segmento_previo','posicion_previa','pagina','estado'])
        for c in sorted(set(dic)|set(actual)):
            a=corr.get(c,{});v=dic.get(c,{}).get('palabra','')
            cadena={800:'haúa',801:'maú',802:'moea',803:'hakairia'}.get(c,v)
            if c==574:cadena='hahaua / hahaúa'
            wr.writerow([c,v,a.get('lectura',cadena),q[c],actual[c],*(ubic[c] if a else ['','','']),a.get('pagina',''),a.get('estado','etiqueta operativa')])
    print(z1)
if __name__=='__main__':main(*sys.argv[1:])
