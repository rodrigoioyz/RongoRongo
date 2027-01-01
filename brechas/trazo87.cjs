'use strict'
const {datos,ed,unicos,familias,unir,agrupar,num,tabla,assert}=require('./marcas85.cjs')
const {continuo,sec,clase,pos}=require('./intervalos85.cjs')
const {keys,m,val,key,familia}=require('./basesAccion.cjs')
const externos=keys.filter(k=>!'ABCE'.includes(k[0]))
// B1041–1043. Cotejo local, sin convertir automáticamente 203 en dos o tres componentes.
const fs=require('node:fs'),path=require('node:path')
const prev=fs.readFileSync(path.join(__dirname,'externos063.tsv'),'utf8').trim().split(/\r?\n/).slice(1).map(s=>s.split('\t')[0])
assert.deepEqual(prev.slice().sort(),externos.filter(k=>val(k).split('.').includes('63')))
const pares=[
 ['recto','Hr6-063',60,59],['recto','Pr6-027',27,27],['recto','Qr6-028',28,28],
 ['inicio','Gr2-001',1,1],['inicio','Kr2-011',11,11],
 ['reverso','Hv6-009',8,9],['reverso','Pv7-047',48,46]]
const otras=ed.slice(2)
const xy=pares.map(([pasaje,k,g,g2])=>{
 const id=k.split('-')[0]
 const r={pasaje,k,antes:[-4,-3,-2,-1].map(i=>val(k,i)).join(' '),RRC:val(k),conf:m[k].confidence,despues:[1,2,3].map(i=>val(k,i)).join(' ')}
 for(const c of otras){
  const ref=c==='D2'?id.replace('v','b').replace('r','a')+'#'+g2:id+'#'+g
  const t=datos[c].flat().find(z=>z.ref===ref)
  assert(t&&['203','200.63','203.21'].includes(t.a.join('.')))
  r[c]=ref+'='+t.raw
 }
 return r
})
tabla('paralelos87',xy)
const vecinos=[],sinCortes=[],cont=[]
for(const L of datos.RRC){
 const s=continuo(L)
 for(const [i,t] of s.entries()){
  if(t.f==='63'){
   const a=s[i-1],b=s[i+1]
   vecinos.push({ref:pos(t),grupo:val(t.ref),anterior:a?pos(a)+'='+a.f:'-',posterior:b?pos(b)+'='+b.f:'-',
    unoAntes:a?.f==='1'?(a.ref===t.ref?'unido':'separado'):a?'otro':'sin dato',
    unoDespues:b?.f==='1'?(b.ref===t.ref?'unido':'separado'):b?'otro':'sin dato'})
  }
  if(t.f==='200'&&s[i+1]&&s[i+1].f!=='1'&&s[i+2])sinCortes.push({x:s[i+1].f,ref:pos(t),uno:s[i+2].f==='1',igual:t.ref===s[i+2].ref})
 }
 for(const t of L)if(t.a[0]==='200'&&t.a[1]&&t.a[1]!=='1'&&(t.a.length===2||t.a.length===3&&t.a[2]==='1'))
  cont.push({x:t.a[1],ref:t.ref,uno:t.a.length===3,igual:true})
}
assert.equal(vecinos.length,48)
tabla('direccion87',vecinos)
const series=[]
for(const [tipo,conjunto] of [['grupo',cont],['continuo',sinCortes]]){
 for(const [filtro,w] of [['todo',conjunto],['sinDosPasajes',conjunto.filter(t=>!pares.slice(0,5).some(([,k])=>k===t.ref.split(':')[0]))]]){
  for(const [x,L] of [...agrupar(w,t=>t.x),['otros',w.filter(t=>t.x!=='63')]]){
   const con=L.filter(t=>t.uno)
   series.push({tipo,filtro,x,total:L.length,con:con.length,unidos:con.filter(t=>t.igual).length,casos:unir(con,t=>t.ref)||'-'})
  }
 }
}
tabla('figuras87',series)
console.log(xy,series.filter(t=>['otros','63','62'].includes(t.x)))
console.log('Fuera de segmentos continuos',prev.filter(k=>!vecinos.some(t=>t.ref===k+':'+(val(k).split('.').indexOf('63')+1))))
