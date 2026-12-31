'use strict'
// B777. node brechas/tres69.cjs cotejo [--verificar]
const {T,tabla,assert}=require('./base.cjs')
const {explorar}=require('./huecos69.cjs')
const {grupos}=require('./reservaRRC.cjs')
const resumen=[],detalle=[]
for(const [capa,tramos] of [['T',T.tramos],['RRC',grupos('numerico')]]){
 for(const k of [2,3,4]){
  const candidatos=explorar(tramos.filter(t=>'HPQ'.includes(t.o)),k,false,true)
  for(const signo of [6,9])for(const serie of ['PQ','HPQ']){
   const resultados=[]
   for(const g of candidatos){
    const a=[...serie].map(o=>g.unicos.find(t=>t.o===o))
    if(a.some(t=>!t))continue
    const n=a.map(t=>t.nums.filter(v=>v===signo).length)
    if(!n.some(Boolean))continue
    const patron=[...serie].filter((o,i)=>n[i]).join('')
    const d={capa,k,serie,signo,marco:g.clave,patron,cuenta:n.join('/'),
     sitios:a.map(t=>t.iz+'_'+t.de).join(' '),formas:a.map(t=>t.texto).join(' / ')}
    resultados.push(d)
    detalle.push(d)
   }
   const n=p=>resultados.filter(t=>t.patron===p).length
   const r={capa,k,serie,signo,total:resultados.length}
   for(const p of ['H','P','Q','HP','HQ','PQ','HPQ'])r[p]=n(p)
   assert.equal(r.total,r.H+r.P+r.Q+r.HP+r.HQ+r.PQ+r.HPQ)
   resumen.push(r)
  }
 }
}
// Diagnóstico exploratorio, posterior a observar los dos casos de P.
const posiciones=detalle.filter(t=>t.capa==='RRC'&&t.serie==='HPQ'&&t.k===2&&t.signo===6)
const vecinos=posiciones.map(t=>{
 const [i,d]=t.marco.split('|')
 const junto600=+(i.split('.').at(-1)==='600'||d.split('.')[0]==='600')
 return {marco:t.marco,junto600,patron:t.patron,sitios:t.sitios}
})
tabla('vecino600',vecinos)
tabla('tres69',resumen)
tabla('tres69detalle',detalle)
