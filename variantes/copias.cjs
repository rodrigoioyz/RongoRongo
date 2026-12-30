'use strict'
const {lineas,unicos,tabla,agrupar,tsv}=require('./literal.cjs')
const {pares}=require('./cruce.cjs')
const {d2}=require('./cruce.json')
const assert=require('node:assert/strict')
const firma=(a,b)=>[a,b].sort().join('/')
const cambios=new Set(d2.cambios.map(([,f,,b])=>firma(f.slice(0,3),b)))
const piezas={}
const legible=t=>t&&t.num!==128
for(const {o,seq} of lineas){
 if(!'HPQGK'.includes(o))continue
 const m=piezas[o]??=new Map()
 for(let i=2;i<seq.length-2;i++){
  const v=[seq[i-2],seq[i-1],seq[i+1],seq[i+2]]
  if(!v.every(legible))continue
  const k=v.map(t=>t.base).join('.')
  const c=seq[i],p=c&&pares.get(c.ref)
  const sitio=legible(c)?{o,ref:c.ref,forma:c.forma,base:c.base,d1:p.d1,d2:p.d2}:null
  // Toda ventana compite por unicidad, incluso si el centro no tiene lectura.
  m.set(k,m.has(k)?null:sitio)
 }
}
const estado=t=>!t.d1||!t.d2?'sin cotejo':!t.d1.num||!t.d2.num?'duda':
 t.d1.num!==+t.base||t.d2.num!==+t.base?'cambia base':!t.d1.mismaParticion||!t.d2.mismaParticion?'otra agrupacion':'estable'
const pos=t=>t?t.id+'#'+t.g+'.'+t.k:''
const lista=[]
for(const familia of ['HPQ','GK']){
 const objetos=[...familia],claves=unicos(objetos.flatMap(o=>[...piezas[o].keys()]))
 for(const clave of claves){
  const l=objetos.map(o=>piezas[o].get(clave)).filter(Boolean)
  if(l.length<2)continue
  const fila={familia,clave}
  for(const t of l){
   fila[t.o]=t.ref;fila[t.o+'forma']=t.forma;fila[t.o+'D2']=pos(t.d2)
   fila[t.o+'estado']=estado(t)
  }
  for(const [k,f] of [['literal',t=>true],['verificado',t=>['otra agrupacion','estable'].includes(estado(t))],['estricto',t=>estado(t)==='estable']]){
   const z=l.filter(f),n=unicos(z.map(t=>t.base)),m=unicos(z.map(t=>t.forma))
   fila[k+'Piezas']=z.map(t=>t.o).join('')
   fila[k]=z.length<2?'fuera':m.length===1?z[0].forma===z[0].base?'igual sin letra':'igual con letra':n.length===1?'alternan letras':'cambia base'
   fila[k+'Formas']=m.join('/')
   fila[k+'Editorial']=n.some(a=>n.some(b=>a!==b&&cambios.has(firma(a,b))))?1:0
  }
  lista.push(fila)
 }
}
function balance(a,k){
 const l=a.filter(t=>t[k]!=='fuera'),n=l.filter(t=>t[k]==='igual con letra'),r=l.filter(t=>t[k]==='alternan letras')
 return {n:l.length,por:tabla(l,t=>t[k]),coincidencias:tabla(n,t=>t[k+'Formas']),alternancias:tabla(r,t=>t[k+'Formas']),
  tambienEditorial:l.filter(t=>t[k+'Editorial']).map(t=>[t.clave,t[k+'Formas']])}
}
const resumen={}
for(const [k,a] of Object.entries({HPQ:lista.filter(t=>t.familia==='HPQ'),GK:lista.filter(t=>t.familia==='GK')})){
 resumen[k]={}
 for(const m of ['literal','verificado','estricto']){
  resumen[k][m]=balance(a,m)
  if(k==='HPQ')resumen[k][m+'Tres']=balance(a.filter(t=>t[m+'Piezas']==='HPQ'),m)
 }
}
const usadas=lista.flatMap(t=>[...'HPQGK'].map(k=>t[k]).filter(Boolean))
assert.equal(new Set(usadas).size,usadas.length)
const cols=['familia','clave',...[...'HPQGK'].flatMap(k=>[k,k+'forma',k+'D2',k+'estado']),...['literal','verificado','estricto'].flatMap(k=>[k+'Piezas',k,k+'Formas',k+'Editorial'])]
if(require.main===module)console.log(process.argv.includes('--tabla')?tsv(cols,lista):JSON.stringify(resumen,null,2))
module.exports={lista,resumen}
