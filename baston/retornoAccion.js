// B168. node baston/retornoAccion.js I.csv [--verificar]
'use strict'
const assert=require('node:assert/strict')
const base=require('./fronteras513.js').calcular()
assert.deepEqual(base,require('./fronteras513.json'))
const num=s=>s.match(/\d{3}/g)??[]
const cierto=s=>!/[?!()]/.test(s)&&!num(s).includes('000')
const ini=s=>cierto(s)&&num(s).length>1&&num(s).at(-1)==='076'
const estricta=t=>ini(t.s[0])&&ini(t.x)&&!t.otras.length&&t.s.slice(1).every(s=>cierto(s)&&!num(s).includes('076'))
const clave=t=>t.id+'#'+t.k
const limpias=base.limites.filter(estricta)
const trios=limpias.filter(t=>t.n===3)
const pares=limpias.filter(t=>t.n===4&&t.s[1]!==t.s[2]&&t.s[2]===t.s[3])
assert.equal(pares.length,6)
const censo=ns=>{const c={};for(const n of ns)c[n]=(c[n]||0)+1;return Object.fromEntries(Object.entries(c).sort(([a,x],[b,y])=>y-x||a.localeCompare(b)))}
function salida(nombre,datos){
 if(process.argv.includes('--verificar')){
  assert.deepEqual(JSON.parse(JSON.stringify(datos)),require('./'+nombre+'.json'))
  console.log('OK',nombre)
 }else console.log(JSON.stringify(datos))
}


const co=require('./cotejoClases.json').datos
assert.deepEqual(co.map(t=>[t.ref,t.s]),trios.map(t=>[clave(t),t.s]))
const filas=new Map(trios.map((t,i)=>[clave(t),{...t,marco:co[i].marco}]))
const sig=t=>t?filas.get(t.id+'#'+t.d):undefined
const ventanas=[]
for(const a of filas.values()){
 const b=sig(a),c=sig(b)
 if(!c)continue
 assert.equal(a.x,b.s[0])
 assert.equal(b.x,c.s[0])
 const v=[a,b,c]
 ventanas.push({refs:v.map(clave),s:v.map(t=>t.s),barras:v.slice(0,2).map(t=>[t.m,t.impreso]),marco:v.every(t=>t.marco)})
}
const ordenes=['XYZ','XZY','YXZ','YZX','ZXY','ZYX']
function comprobar(s,orden){
 const [i,j,k]=[...orden].map(x=>'XYZ'.indexOf(x))
 const [a,b,c]=s
 const retorno=a[i]===c[i]&&a[i]!==b[i]
 const comun=retorno&&a[j]===b[j]&&a[j]===c[j]&&a[j]!==a[i]&&a[j]!==b[i]
 const pleno=comun&&a[k]===b[k]&&new Set([a[i],b[i],a[j],a[k],c[k]]).size===5
 const iguales=a[i]===c[i]
 const dos=iguales&&a[j]===c[j]&&a[k]!==c[k]&&new Set([a[i],a[j],a[k],c[k]]).size===4
 return {retorno,comun,pleno,iguales,dos}
}
const patron=[['poreko','poki','padre'],['tehe','poki','padre'],['poreko','poki','hijo']]
assert.deepEqual(ordenes.filter(o=>comprobar(patron,o).pleno),['XYZ'])
for(const o of ordenes){
 const rev=patron.map(t=>[...'XYZ'].map(x=>t[o.indexOf(x)]))
 assert.deepEqual(ordenes.filter(q=>comprobar(rev,q).pleno),[o])
}
function medir(numeros,quitar){
 const conv=(s,i)=>{
  if(!i&&quitar)s=s.replace(/[.:]076[a-zA-Z]*$/,'')
  return numeros?num(s).join('.'):s
 }
 const datos=ventanas.map(v=>v.s.map(r=>r.map(conv)))
 const orden=ordenes.map(o=>{
  const etiquetas=datos.map(s=>comprobar(s,o))
  const casos=Object.fromEntries(['retorno','comun','pleno','iguales','dos'].map(k=>[k,etiquetas.flatMap((r,i)=>r[k]?[i]:[])]))
  return {o,casos,cifras:Object.fromEntries(Object.entries(casos).map(([k,ids])=>[k,[ids.length,ids.filter(i=>ventanas[i].marco).length]]))}
 })
 const n=datos.map((s,i)=>({i,abren:s[0][0]===conv('090.076',0),incluye:s.flat().includes('090'),vuelve:orden[0].casos.retorno.includes(i)}))
 return {orden,noventa:n.filter(t=>t.abren||t.incluye)}
}
salida('retornoAccion',{sha256:base.sha256,n:ventanas.length,cotejadas:ventanas.filter(v=>v.marco).length,literal:medir(false,false),numeros:medir(true,false),sin076:medir(false,true),soloBase:medir(true,true),ventanas})