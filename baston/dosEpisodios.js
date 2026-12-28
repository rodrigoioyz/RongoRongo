// B151. node baston/dosEpisodios.js I.csv [--verificar]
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


const porId=new Map(trios.map(t=>[clave(t),t]))
function probar(a,b,c,d){
 const sal=[]
 for(const u of a)for(const v of b){
  if(u===v||!c.includes(u)||!d.includes(v))continue
  const exclusivos=!b.includes(u)&&!a.includes(v)&&!d.includes(u)&&!c.includes(v)
  sal.push({u,v,exclusivos,puestos:[a.indexOf(u),b.indexOf(v),c.indexOf(u),d.indexOf(v)].map(x=>'YZ'[x]).join('')})
 }
 return sal
}
function medir(salto,letras){
 const vista=s=>letras?s:num(s).join('.')
 const ventanas=[]
 for(const t of trios){
  const v=[t]
  while(v.length<=salto+1){
   const u=porId.get(t.id+'#'+v.at(-1).d)
   if(!u)break
   v.push(u)
  }
  if(v.length!==salto+2)continue
  const cuatro=[v[0],v[1],v[salto],v[salto+1]]
  const x=cuatro.map(r=>vista(r.s[0]))
  const yz=cuatro.map(r=>[...new Set(r.s.slice(1).map(vista))])
  const [a,b,c,d]=yz
  const primera=x[0]===x[1],cambia=primera&&x[2]!==x[0]&&x[3]!==x[0]
  const segunda=cambia&&x[2]===x[3]
  ventanas.push({id:t.id,k:v.map(u=>u.k),refs:cuatro.map(clave),x,yz,primera,cambia,segunda,directo:probar(a,b,c,d),inverso:probar(a,b,d,c)})
 }
 function contar(v){
  const n=orden=>[v.filter(t=>t[orden].length).length,v.filter(t=>t[orden].some(p=>p.exclusivos)).length]
  return {n:v.length,directo:n('directo'),inverso:n('inverso')}
 }
 return {salto,todas:contar(ventanas),primera:contar(ventanas.filter(t=>t.primera)),cambia:contar(ventanas.filter(t=>t.cambia)),segunda:contar(ventanas.filter(t=>t.segunda)),ventanas}
}
const a=['nombre1','niño'],b=['niña','nombre2'],c=['jefe','nombre1'],d=['niña','nombre2']
assert(probar(a,b,c,d).some(t=>t.exclusivos&&t.u==='nombre1'&&t.v==='nombre2'))
assert.equal(probar(a,b,d,c).length,0)
assert(!probar(['A','B'],['B','C'],['A','B'],['B','D']).some(t=>t.exclusivos))
salida('dosEpisodios',{sha256:base.sha256,literal:[2,3,4].map(k=>medir(k,true)),numerica:[2,3,4].map(k=>medir(k,false))})
