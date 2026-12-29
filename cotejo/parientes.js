'use strict'
// B, P, Q y las otras diez piezas de tablets.json. Cada # cuenta desde 1 por linea.
// No se usan palabras de Metoro para localizar ni ordenar los emparejamientos.
const {leer,salida}=require('./base.js'),assert=require('node:assert/strict')
const T=JSON.parse(leer('tablets.json'))
const familia=[1,11,13,15,50,101,105,164,165]
const objetivos=[...familia.slice(1),110,200]
const lineas=Object.entries(T).flatMap(([t,m])=>Object.entries(m).map(([id,s])=>{
 const u=s.replace(/\*$/,'').split('-').map(a=>a.trim().replace(/\d+/g,k=>String(+k)))
 assert.equal(t,id[0])
 return {id,u}
}))
const valido=a=>/^\d+[A-Za-z]*(?:[.:;]\d+[A-Za-z]*)*$/.test(a)&&a.match(/\d+/g).every(v=>+v!==0&&+v!==999)
const direccion=a=>a.id+'#'+(a.i+1)
const indices=v=>v.map((_,i)=>i)
function analizar(estricto){
 const grupos=[],entradas=[]
 for(const {id,u} of lineas){
  const seq=u.map(a=>!valido(a)?null:estricto?a:a.replace(/[A-Za-z]+/g,''))
  for(const i of indices(seq))if(seq[i]){
   const c=seq[i].split(/([.:;])/)
   grupos.push(seq[i])
   for(let k=0;k<c.length;k+=2){
    const x=parseInt(c[k],10)
    const molde=c.map((a,j)=>j===k?'_':a).join('')
    entradas.push({x,k:k/2+1,id,i,u,seq,molde})
   }
  }
 }
 function medir(a,b){
  // No avanzar sobre el centro de la otra ventana si ambos estan en la misma linea.
  function tramo(delta){
   let j=1
   while(true){
    const ia=a.i+j*delta,ib=b.i+j*delta
    if(a.id===b.id&&(ia===b.i||ib===a.i))break
    if(!a.seq[ia]||a.seq[ia]!==b.seq[ib])break
    j++
   }
   return j-1
  }
  const iz=tramo(-1),de=tramo(1)
  const solape=a.id===b.id&&Math.abs(a.i-b.i)<=iz+de
  const cita=t=>({lugar:direccion(t),parte:t.k,grupo:t.u[t.i],ventana:t.u.slice(t.i-iz,t.i+de+1).join('-')})
  return {iz,de,n:iz+de,solape,a:cita(a),b:cita(b)}
 }
 function prueba(simple){
  const base=entradas.filter(t=>(t.molde==='_')===simple)
  const unos=base.filter(t=>t.x===1),porMolde=new Map()
  for(const a of unos){
   if(!porMolde.has(a.molde))porMolde.set(a.molde,[])
   porMolde.get(a.molde).push(a)
  }
  const porNumero=new Map()
  for(const b of base){
   if(b.x===1)continue
   if(!porNumero.has(b.x))porNumero.set(b.x,{x:b.x,centros:0,comparaciones:0,pares:[]})
   const r=porNumero.get(b.x)
   r.centros++
   for(const a of porMolde.get(b.molde)||[]){
    if(a.id===b.id&&a.i===b.i)continue
    r.comparaciones++
    const p=medir(a,b)
    if(p.iz&&p.de)r.pares.push(p)
   }
  }
  const resumen=objetivos.map(x=>{
   const {centros,comparaciones,pares}=porNumero.get(x)||{centros:0,comparaciones:0,pares:[]}
   const admisibles=pares.filter(p=>!p.solape)
   const max=Math.max(0,...admisibles.map(p=>p.n))
   const mejores=admisibles.filter(p=>p.n===max)
   const otrosLargos=admisibles.filter(p=>p.n>=4&&p.n<max)
   return {x,centros,comparaciones,solapados:pares.length-admisibles.length,bilaterales:admisibles.length,max,mejores,otrosLargos}
  })
  const controles=[...porNumero.values()].flatMap(({x,pares})=>pares.filter(p=>!p.solape&&p.n>=4).map(p=>({x,...p})))
  return {unos:unos.length,otrosTipos:porNumero.size,resumen,controles}
 }
 return {gruposLegibles:grupos.length,simples:prueba(true),compuestos:prueba(false)}
}
const estrictos=analizar(true),sinLetras=analizar(false)
for(const tipo of ['simples','compuestos']){
 for(const [i,a] of estrictos[tipo].resumen.entries()){
  const b=sinLetras[tipo].resumen[i]
  assert.equal(a.x,b.x)
  assert.ok(a.comparaciones<=b.comparaciones)
  // El criterio bilateral se conserva al quitar letras, pero una ventana mas larga puede solaparse.
  assert.ok(a.bilaterales+a.solapados<=b.bilaterales+b.solapados)
 }
}
salida('parientes',{piezas:Object.keys(T),lineas:lineas.length,grupos:lineas.reduce((s,l)=>s+l.u.length,0),familia,estrictos,sinLetras})
