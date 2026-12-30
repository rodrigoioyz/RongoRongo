'use strict'
const {cargar,cos,agrupar,media,red}=require('./trazos.cjs')
const {todos,sitios}=cargar(process.argv[2])
const lookup=new Map(todos.map(t=>[t.ref,t])),tomas=[]
for(let i=1;i<sitios.length;i++){
 const a=lookup.get(sitios[i-1].ref),b=lookup.get(sitios[i].ref)
 if(!a||!b||a.id!==b.id||a.base!==b.base||a.forma===b.forma)continue
 if(a.base!=='022'||![a.forma,b.forma].every(t=>['022','022f'].includes(t)))continue
 const v=a.suf?a:b,c=a.suf?b:a
 const series=[]
 for(const [o,g] of agrupar(todos.filter(t=>t.o!==a.o&&['022','022f'].includes(t.forma)),t=>t.o)){
  const p=g.filter(t=>t.suf),n=g.filter(t=>!t.suf)
  if(!p.length||!n.length)continue
  for(const k of ['b','f']){
   const otro=k==='b'?'f':'b'
   const d=x=>media(p.map(t=>cos(x[otro],t[k])))-media(n.map(t=>cos(x[otro],t[k])))
   series.push({entrena:o,k,evalua:otro,diferencia:red(d(v)-d(c))})
  }
 }
 tomas.push({a:a.ref,b:b.ref,primero:a.forma,segundo:b.forma,conexion:a.link,
  aciertos:series.filter(t=>t.diferencia>0).length,series})
}
console.log(JSON.stringify(tomas,null,2))
