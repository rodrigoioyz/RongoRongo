'use strict'
const {T,rel,loc,fuera,claves,campo,pd,intervalos,tabla,unicos,escribir,assert}=require('./base.cjs')
const nums=t=>t.raw.match(/\d+/g).map(Number).join('.')
const completas=intervalos.filter(t=>t.n==='3'&&t.sig)
const anteriores=new Map(intervalos.filter(t=>t.sig).map(t=>[loc(t.sig),t]))
const focos=t=>t.grupos.some(fuera)
const sin=completas.filter(t=>!focos(t))
const filas=[]
for(const t of T.filter(t=>t.o==='I'&&t.k===1&&nums(t)==='27.76')){
 const a=anteriores.get(loc(t))
 const lado=d=>campo.get(pd(t,d))?.txt
 filas.push({ref:loc(t),inicio:t.raw,reservado:+!!(a&&focos(a)),izq2:lado(-2),izq1:lado(-1),
  der1:lado(1),der2:lado(2),intervalo:a?.texto,grupos:a?.n})
}
const pares=[],resumen=[]
for(const [nivel,fn] of [['literal',t=>t.raw],['numeros',nums]]){
 for(const [j,t] of sin.entries())for(const u of sin.slice(0,j)){
  const [a,b,c,d]=[...t.grupos,t.sig].map(fn),[e,f,g,h]=[...u.grupos,u.sig].map(fn)
  if(a===e||b!==f||d!==h)continue
  pares.push({nivel,ref1:t.inicio,ref2:u.inicio,medio:b,sigue:d,igual:+(c===g),
    uno:t.texto+' / '+t.sig.raw,dos:u.texto+' / '+u.sig.raw,
    solapan:+(loc(t.sig)===u.inicio||loc(u.sig)===t.inicio)})
 }
 const s=pares.filter(t=>t.nivel===nivel)
 resumen.push({nivel,n:s.length,iguales:s.filter(t=>t.igual).length,
  sitios:unicos(s.flatMap(t=>[t.ref1,t.ref2])).length,
  marcos:unicos(s.map(t=>t.medio+'/'+t.sigue)).length,sinContacto:s.filter(t=>!t.solapan).length})
}
const ramas=sin.map(t=>({ref:t.inicio,serie:t.texto,sigue:t.sig.raw,con011:+(nums(t.grupos[1])==='11'),
 con027:+(nums(t.sig)==='27.76')}))
const filas011=ramas.filter(t=>t.con011)
// Sensibilidad posterior, exigir los cuatro grupos numéricos consecutivos dentro de la misma línea de cada edición.
const {D1,D2}=require('./base.cjs')
const testigos=[]
for(const t of sin.filter(t=>pares.some(p=>[p.ref1,p.ref2].includes(t.inicio)))){
 const forma=[...t.grupos,t.sig].map(nums)
 const encontrar=m=>m.filter(([id])=>id.startsWith('I')).flatMap(([id,v])=>v.flatMap((g,i)=>
  forma.every((n,j)=>v[i+j]?.map(Math.abs).join('.')===n)?[id+'#'+(i+1)]:[]))
 testigos.push({ref:t.inicio,serie:t.texto+' / '+t.sig.raw,D1:encontrar(D1).join('/'),D2:encontrar(D2).join('/')})
}
const pasan=testigos.filter(t=>t.D1&&t.D2).map(t=>t.ref)
for(const r of resumen){
 const p=pares.filter(t=>t.nivel===r.nivel&&pasan.includes(t.ref1)&&pasan.includes(t.ref2))
 r.sitiosFirmes=unicos(p.flatMap(t=>[t.ref1,t.ref2])).length
 r.confirmados=p.length
 r.igualesFirmes=p.filter(t=>t.igual).length
 r.marcosFirmes=unicos(p.map(t=>t.medio+'/'+t.sigue)).length
}
const datos={trios:completas.length,sinFocos:sin.length,n011:filas011.length,n027:ramas.filter(t=>t.con027).length,
 nAmbos:filas011.filter(t=>t.con027).length,siguientes:tabla(filas011,t=>t.sigue),
 referencias:filas,resumen,pares}
assert.equal(sin.length,completas.length-2)
escribir(datos,{resto:ramas,borde:filas,testigos})
