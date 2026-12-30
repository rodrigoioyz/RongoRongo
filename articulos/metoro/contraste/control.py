"""Desde la raíz: python articulos/metoro/contraste/control.py . destino
El destino ha de ser nuevo. Lee el original y las dos series. No recalcula simulaciones.
"""
from pathlib import Path
from collections import Counter
from itertools import chain
import csv,json,sys
import numpy as np
here=Path(__file__).resolve().parent
base=here.parent
sys.path.insert(0,str(base/'replica'))
import pruebas_metoro as pm
def load(p):return json.loads(p.read_text(encoding='utf8'))
def rows(p):
    with p.open(encoding='utf-8-sig') as f:return list(csv.DictReader(f))
def distancia(a,b):
    t=list(range(len(b)+1))
    for i,x in enumerate(a,1):
        v=[i]
        for j,y in enumerate(b,1):v.append(min(t[j]+1,v[-1]+1,t[j-1]+(x!=y)))
        t=v
    return t[-1]
def aplicar(original,nombre):
    parches=load(base/'replica'/nombre)['correcciones']
    tabla={(r['linea'],r['segmento']):r for r in parches}
    cambios=Counter()
    serie={}
    for i,ss in original.items():
        result=[]
        for j,u in enumerate(ss,1):
            x=tabla.pop((i,j),None)
            if x is None:result.append(u);continue
            assert list(u)==x['antes']
            antes=[w for w in u if w is not None]
            despues=list(chain(*x['despues']))
            cambios[x['tipo']]+=distancia(antes,despues)
            result.extend(x['despues'])
        serie[i]=result
    assert not tabla
    v=Counter(w for ss in serie.values() for u in ss for w in u)
    assert None not in v
    return serie,dict(intervenciones=len(parches),segmentos=sum(map(len,serie.values())),posiciones=sum(v.values()),tipos=len(v),distancia_por_tipo=dict(cambios),distancia_total=sum(cambios.values()))
def main(raiz,dest):
    a,b=pm.cargar(raiz,pm.CONFIG)
    orig={i:w for i,w,_ in a}
    assert orig=={i:w for i,w,_ in b} and len(orig)==83
    res={}
    s1,res['revisado']=aplicar(orig,'correcciones_recitado.json')
    s2,res['analisis']=aplicar(orig,'definitivo.json')
    assert res['revisado']['distancia_total']==134
    assert res['analisis']['posiciones']==14709
    x,y=rows(base/'replica/vocabulario_recitado.csv'),rows(here/'vocabulario_recitado_4.csv')
    assert len(x)==len(y)==735
    assert all(a[k]==b[k] for a,b in zip(x,y) for k in ('codigo','palabra','apariciones'))
    res['etiquetas_de_procedencia_modificadas']=[int(u['codigo']) for u,v in zip(x,y) if u!=v]
    assert len(res['etiquetas_de_procedencia_modificadas'])==40
    assert len(orig['Bv4'][55])==40 and len(set(orig['Bv4'][55]))==36
    assert orig['Bv4'][55].count(288)==1
    freq=[sum(t.count(288) for w in s.values()for t in w)for s in [orig,s1,s2]]
    res['poporo_codigo_288_original_revisado_analisis']=freq
    m=load(here/'muestra240.json')
    assert len(m)==len(set((z['linea'],z['segmento'])for z in m))==240
    assert [z['fila']for z in m]==list(range(6,246))
    assert [z['fila']for z in m if z['clave']=='Sí']==[10,20,132,209]
    inc={o['fila']:o for k in (1,2,3) for o in load(base/'cotejo'/f'ciego{k}.json')['observaciones']}
    assert len(inc)==15
    patch={(r['linea'],r['segmento']) for r in load(base/'replica/correcciones_recitado.json')['correcciones']}
    for z in m:
        assert (z['clave']=='Sí')==((z['linea'],z['segmento'])in patch)
        assert z['impreso']==inc.get(z['fila'],{}).get('barthel')
    res['muestra']=dict(Counter(z['estado'] for z in m))
    r=base/'revisado'
    assert load(here/'resultados_complementos_corregido.json')==load(r/'replica_complementos.json')
    ext=load(here/'resultados_calibracion_corregido.json')
    rep=load(r/'replica_vecinos.json')
    assert ext['observado']==rep['observado']
    assert len(ext['potencia'])==len(rep['potencia'])==32
    for u,v in zip(ext['potencia'],rep['potencia']):
        assert all(u[k]==v[k] for k in ('edicion','version','lambda','modelo','potencia'))
    for u,v in zip(ext['tamaño'],rep['tamaño']):
        assert u['p<=0,05']==v['p<=0,05']
        assert [p<=.05 for p in u['p']]==[p<=.05 for p in v['p']]
    assert load(here/'resultados_calibracion_registro_corregido.json')['observado']==load(r/'replica_registro.json')['observado']
    res['figura_externa']=[]
    for ed in [1,2]:
        for lam,modelo,vals in [(0,'nulo',ext['nulos'][f'D{ed} bruto'])]+[(p['lambda'],p['modelo'],p['valores']) for p in ext['potencia'] if p['edicion']==ed and p['version']=='bruto']:
            q=np.quantile(vals,[.025,.5,.975]).round(7).tolist()
            res['figura_externa'].append(dict(edicion=ed,dependencia=lam,vecino=modelo,n=len(vals),cuantiles=q))
    res['comparacion']={}
    for nombre in ['revisado','analisis']:
        v=load(base/nombre/'replica_vecinos.json')
        a=load(base/nombre/'ampliacion.json')
        c=load(base/nombre/'replica_complementos.json')
        out=[]
        for j,o in enumerate(v['observado']):
            ed=o['edicion']
            def extraer(tab,mod):
                z=[p['potencia'] for p in tab if p['edicion']==ed and p['modelo']==mod and p['version']==o['version'] and p.get('lambda',.5)==.5]
                assert len(z)==1
                return z[0]
            p40=v['tamaño'][j]['p']
            p200=a['error'][j]['p']
            assert len(p200)==200 and p40==p200[:40]
            out.append(dict(edicion=ed,version=o['version'],p=o['p'],falsos40=sum(p<=.05 for p in p40),falsos200=sum(p<=.05 for p in p200),potencia_mitad={m:[extraer(tab,m)for tab in [v['potencia'],a['local']]]for m in ['anterior','cualquiera']}))
        res['comparacion'][nombre]=out
    d=Path(dest);d.mkdir(parents=True,exist_ok=False)
    (d/'control.json').write_text(json.dumps(res,ensure_ascii=False,indent=1)+'\n',encoding='utf8')
    (d/'recitado_98.json').write_text(json.dumps(s2,separators=(',',':'))+'\n',encoding='utf8')
    print(res['revisado'],res['analisis'],freq,res['muestra'])
if __name__=='__main__':main(*sys.argv[1:])
