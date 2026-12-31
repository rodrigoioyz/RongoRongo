'use strict'
// B821. Misma secuencia de componentes, conservando la localización y los cortes.
const {tabla,assert}=require('./base.cjs')
const {capas}=require('../signo028/base.cjs')
const {campos}=require('../variantes/literal.cjs')
const {keys,m,val}=require('./basesAccion.cjs')
const ed=['T','D1','D2','RRC']
const marcas=new Set(campos.filter(t=>t.marca).map(t=>t.loc))
const numero=v=>+(/^(\d+)[a-zA-Z]*$/.exec(v)?.[1]||0)
const ok=x=>x>0&&x<999&&x!==128
function series(c,alt=false){
 const res=new Map(),add=(id,g,ref,raw,v,barra=false)=>{
  if(!res.has(id))res.set(id,[])
  const a=res.get(id)
  if(barra||a.length&&a.at(-1).g+1!==g)a.push({id,g,ref,raw:'|',x:999})
  v.forEach((x,k)=>a.push({id,g,ref,raw,x,k:k+1,n:v.length}))
 }
 if(c==='RRC'){
  for(const ref of keys){
   const [id,g]=ref.split('-'),s=alt&&m[ref].alternates_str||val(ref)
   add(id,+g,ref,s,s.split('.').map(numero))
  }
 }else for(const [id,a] of capas[c])for(const [j,t] of a.entries()){
  if(t.k!==1)continue
  const ref=id+'#'+t.g
  // Un campo dudoso es una barrera. La revisión de los originales se da aparte.
  add(id,t.g,ref,t.raw,a.slice(j,j+t.n).map(z=>z.x),c==='T'&&marcas.has(ref))
 }
 return res
}
const bloques=w=>w.filter((t,i)=>!i||w[i-1].ref!==t.ref)
const config=w=>w.map((t,i)=>i===0?'':t.id!==w[i-1].id?'/':t.g===w[i-1].g?'.':'-').join('')
const etiqueta=w=>bloques(w).map(t=>t.raw).join(' ')
module.exports={series,ok,ed,config,etiqueta,bloques}
if(require.main===module){
const rec=[],pistas=[],colas=[],dudas=[]
for(const prueba of [...ed,'RRCalt']){
 const c=prueba==='RRCalt'?'RRC':prueba,L=series(c,prueba==='RRCalt')
 const hs=c==='RRC'?[206,200,226]:[206]
 for(const cruce of [0,1]){
  let n=0,cuatro=0,e=0,p=0,tres=0,empalmes=0
  for(const [id,a] of L){
   const z=/^([A-Z][abvr])(\d+)$/.exec(id)
   const b=z&&id[0]!=='I'&&id[0]!=='X'?L.get(z[1]+(+z[2]+1)):null
   if(cruce&&!b)continue
   if(cruce)empalmes++
   const r=cruce?a.concat(b.slice(0,4)):a
   for(let i=cruce?Math.max(0,a.length-3):0;i<a.length&&i+3<r.length;i++){
    const s=r.slice(i,i+4)
    if(!s.every(t=>ok(t.x)))continue
    cuatro++
    if(s[0].x===74&&s[1].x===50&&s[3].x===3)
     colas.push({prueba,cruce,ref:s[0].ref,k:s[0].k,fin:s[3].ref,forma:config(s),grupos:etiqueta(s)})
   }
   for(let i=cruce?Math.max(0,a.length-4):0;i<a.length&&i+4<r.length;i++){
    const w=r.slice(i,i+5),[h,u,v,x,y]=w
    if(w.some(t=>t.x===999))continue
    const indicadores=[hs.includes(h.x),u.x===74,v.x===50,y.x===3]
    const ac=indicadores.filter(Boolean).length
    const fila={prueba,cruce,ref:h.ref,k:h.k,fin:y.ref,forma:config(w),numeros:w.map(t=>t.x).join(' '),
     grupos:etiqueta(w),aciertos:ac,aislado:+(v.n===1),cuerpo074:+(h.k===1&&h.n===2&&h.ref===u.ref),
     finX3:+(x.k===1&&y.k===y.n)}
    if(w.some(t=>!ok(t.x))){
     if(ac>=3||u.x===74&&v.x===50)dudas.push(fila)
     continue
    }
    n++
    if(ac>=3)pistas.push(fila)
    if(ac===4){
     e++
     if(fila.aislado&&fila.cuerpo074&&fila.finX3)p++
     if(fila.aislado&&fila.cuerpo074&&fila.finX3&&x.ref===y.ref)tres++
    }
   }
  }
  rec.push({prueba,cruce,lineas:L.size,piezas:[...new Set([...L.keys()].map(k=>k[0]))].sort().join(''),
    empalmes,cuatro,ventanas:n,cadena:e,conGrupos:p,tresGrupos:tres})
 }
}
assert(colas.some(t=>t.prueba==='RRC'&&t.ref==='Bb3-004'))
assert(colas.some(t=>t.prueba==='RRC'&&t.ref==='Rv5-018'))
tabla('tercera003',rec)
tabla('cercaTercera',pistas)
tabla('colaTercera',colas)
tabla('dudaTercera',dudas)
}
