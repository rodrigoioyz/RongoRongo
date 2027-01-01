'use strict'
// B1015–B1016. node brechas/dibujos84.cjs cotejo [--verificar]
const {keys,m,val,key,tabla,assert}=require('./basesAccion.cjs')
const {capas}=require('../signo028/base.cjs')
const F=keys.filter(k=>!'ABCEHPQ'.includes(k[0]))
const enlace=k=>'https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/'+k[0]+'/'+k+'.png'
const ficha=id=>({id,forma:val(id),conf:m[id]?.confidence??'NA'})
const marcos=[]
for(const k of F){
 const c=val(k).split('.'),p=val(k,-1).split('.').at(-1),s=val(k,1).split('.')[0]
 const a=p==='76'&&s==='700'&&c.length===1
 const b=p==='700'&&c[1]==='76'
 if((a||b)&&/^[1-9]\d*$/.test(c[0])&&!['128','999'].includes(c[0])){
   marcos.push({tipo:a?'076-X-700':'700-X.076',x:c[0],...ficha(k),antes:val(k,-1),despues:val(k,1)})
 }
}
tabla('alternativas84',marcos)
for(const tipo of ['076-X-700','700-X.076']){
 const r=marcos.filter(t=>t.tipo===tipo)
 console.log(tipo,r.length,new Set(r.map(t=>t.x)).size)
}
// Las posiciones del cotejo son manuales. Se comprueba la forma de cada ventana.
const centros=['Tv6-014','Ia12-125','Tv6-004','Ia12-115','Ia13-040','Gv7-022']
const cotejo=centros.flatMap(k=>[-1,0,1].map(d=>({centro:k,...ficha(key(k,d)),imagen:enlace(key(k,d))})))
tabla('aves84',cotejo)
const formaCabezas={
 'Da1-011':'una de extremos romboidales, parte inferior incompleta',
 'Gv5-025':'dos hendidas hacia el mismo lado',
 'Ia14-074':'dos, con extremos exteriores en rombo',
 'Ia2-075':'una de extremos romboidales',
 'Ia7-107':'una de extremos romboidales, parte inferior incompleta',
 'Ma3-008':'una de extremos romboidales',
 'Sr1-020':'dos parciales opuestas',
 'Sr9-009':'cabezas no evaluables',
 'Sv3-006':'dos con extremos exteriores en rombo',
 'Oa6-044':'dos de extremos romboidales, más trazos a la derecha',
 'Oa19-001':'dos contornos superiores parciales, horquilla y aspa'
}
const datos=F.filter(k=>val(k)==='200.200').concat('Oa6-044','Oa19-001')
assert.deepEqual(datos,Object.keys(formaCabezas))
tabla('cabezas84',datos.map(k=>({...ficha(k),observacion:formaCabezas[k],imagen:enlace(k)})))
const juntar=(x,y)=>x==='200'&&y==='67'||x==='67'&&y==='200'
const otros=[]
for(const k of F){
 const a=val(k).split('.'),b=val(k,1).split('.')
 if(a.includes('200')&&a.some((x,i)=>x==='200'&&a[i+1]==='200')&&val(k)!=='200.200')
   otros.push({tipo:'pareja_ampliada',...ficha(k)})
 if(val(k)==='67')otros.push({tipo:'067_aislado',...ficha(k)})
 if(a.some((x,i)=>juntar(x,a[i+1])))otros.push({tipo:'mismo_grupo',...ficha(k)})
 if(juntar(a.at(-1),b[0]))otros.push({tipo:'vecinos',...ficha(k),grupo2:key(k,1),forma2:val(k,1)})
}
tabla('vecinos84',otros.map(t=>({...t,grupo2:t.grupo2||'-',forma2:t.forma2||'-'})))
for(const tipo of ['pareja_ampliada','067_aislado','mismo_grupo','vecinos'])console.log(tipo,otros.filter(x=>x.tipo===tipo).length)
for(const [c,lines] of Object.entries(capas)){
 const n=lines.filter(([l])=>!'ABCEHPQ'.includes(l[0])).flatMap(([,a])=>a.filter((t,i)=>juntar(String(t.x),String(a[i+1]?.x)))).length
 console.log(c,'067/200 adyacentes',n)
}
