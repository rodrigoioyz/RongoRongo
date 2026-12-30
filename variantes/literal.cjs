'use strict'
// Datos con letras. Los módulos D1/D2 se consultan más adelante.
const {leer}=require('../cotejo/base')
const assert=require('node:assert/strict')
const piezas=Object.assign({},...Object.values(JSON.parse(leer('tablets.json'))))
for(const fila of leer('I.csv').split('\n')){
 const [id,s]=fila.split(',')
 piezas[id]=s
}
assert.equal(Object.keys(piezas).length,244)
const fam=o=>'HPQ'.includes(o)?'HPQ':'GK'.includes(o)?'GK':o
const perfil=o=>'EIP'.includes(o)?1:'CHS'.includes(o)?2:'BNQR'.includes(o)?3:0
const unicos=a=>[...new Set(a)].sort()
function agrupar(a,f){
 const m=new Map()
 for(const t of a){const k=f(t);if(!m.has(k))m.set(k,[]);m.get(k).push(t)}
 return m
}
const tabla=(a,f)=>Object.fromEntries([...agrupar(a,f)].map(([k,v])=>[k,v.length]))
const tres=n=>String(n).padStart(3,'0')
const tsv=(cols,arr)=>[cols.join('\t'),...arr.map(t=>cols.map(k=>String(t[k]??'').replace(/\t/g,'\\t')).join('\t'))].join('\n')
const lineas=[],campos=[],todos=[]
for(const [id,s] of Object.entries(piezas)){
 const o=id[0],familia=fam(o),est=perfil(o),seq=[]
 let paren=0
 for(const [j,txt] of s.replace(/\*$/,'').split('-').entries()){
  const g=j+1,loc=id+'#'+g
  const marca=/^999[ht]?(\.|$)/.test(txt)
  const raw=txt.replace(/^999[ht]?\.?/,'')
  const parentesis=paren>0||/[()]/.test(raw)
  paren+=(raw.match(/\(/g)||[]).length-(raw.match(/\)/g)||[]).length
  const a=raw.split(/[.:;']/).map(v=>/^(\d{1,3})([A-Za-z]*)$/.exec(v))
  const motivo=!raw&&marca?'barra':parentesis?'parentesis':/[?!]/.test(raw)?'duda':a.some(t=>!t)?'sintaxis':
   a.some(t=>[0,999].includes(+t[1]))?'laguna':'valido'
  campos.push({loc,txt,motivo,marca:+marca})
  if(motivo!=='valido'){
   seq.push(null)
   continue
  }
  for(const [k,t] of a.entries()){
   const num=+t[1],base=tres(num),suf=t[2],forma=base+suf
   const e={id,o,familia,est,g,k:k+1,tam:a.length,ref:loc+'.'+(k+1),raw,num,base,suf,forma}
   seq.push(e);todos.push(e)
  }
 }
 assert.equal(paren,0,id)
 lineas.push({id,o,seq})
}
const formas=agrupar(todos,t=>t.forma)
function resumir(f){
 const a=formas.get(f),t=a[0],o=unicos(a.map(v=>v.o)),familias=unicos(a.map(v=>v.familia))
 return {forma:f,base:t.base,suf:t.suf,n:a.length,piezas:o.join(''),nf:familias.length,familias:familias.join(','),
  perfiles:unicos(a.map(v=>v.est).filter(Boolean)).join(''),simples:a.filter(t=>t.tam===1).length,
  primera:t.ref}
}
const inventario=unicos([...formas.keys()]).map(resumir)
const resumen={piezas:tabla(todos,t=>t.o),lineas:lineas.length,campos:campos.length,motivos:tabla(campos,t=>t.motivo),
 marcas:campos.filter(t=>t.marca).length,componentes:todos.length,bases:unicos(todos.map(t=>t.base)).length,
 formas:formas.size,conSufijo:inventario.filter(t=>t.suf).length,componentesConSufijo:todos.filter(t=>t.suf).length,
 conVariacion:[...agrupar(inventario,t=>t.base)].filter(([,l])=>l.length>=2).length,
 soloUna:inventario.filter(t=>t.n===1).length,frecuentes:inventario.filter(t=>t.nf>=3).length,
 frecuentesSufijo:inventario.filter(t=>t.nf>=3&&t.suf).length,letras:tabla(todos,t=>t.suf||'-'),
 sintaxis:campos.filter(t=>t.motivo==='sintaxis')}
if(require.main===module){
 const opt=process.argv[3]
 if(opt==='--formas')console.log(tsv(Object.keys(inventario[0]),inventario))
 else if(opt==='--campos')console.log(tsv(['loc','txt','motivo','marca'],campos))
 else if(opt==='--sitios')console.log(tsv(['ref','raw','forma','familia','est','tam'],todos))
 else console.log(JSON.stringify(resumen,null,2))
}
module.exports={lineas,todos,campos,formas,agrupar,tabla,unicos,tres,tsv,inventario,fam,perfil}
