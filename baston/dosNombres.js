// B119. node baston/dosNombres.js I.csv [--verificar]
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

const src=require('node:fs').readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hashM=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hashM,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))

function analizar(a){
 const casos=a.map(t=>{
  const v=t.s.slice(-5),[c,x,l,d,y]=v
  const coincidencias=[]
  for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)if(v[i]===v[j])coincidencias.push((i+1)+'-'+(j+1))
  return {...t,v,coincidencias,C:c===d,nombres:c===d&&x!==y,estricto:c===d&&new Set([c,x,l,y]).size===4}
 })
 const conteo=censo(casos.flatMap(t=>t.coincidencias)),pares={}
 for(let i=1;i<=4;i++)for(let j=i+1;j<=5;j++)pares[i+'-'+j]=conteo[i+'-'+j]||0
 const sumar=q=>({n:q.length,longitud:censo(q.map(t=>t.s.length)),C:q.filter(t=>t.C).length,nombres:q.filter(t=>t.nombres).length,estricto:q.filter(t=>t.estricto).length})
 return {total:sumar(casos),conBarra:sumar(casos.filter(t=>t.barra)),pares,casos}
}
function enI(numeros){
 return analizar(limpias.filter(t=>t.n>=6).map(t=>({id:clave(t),barra:!!t.impreso,s:t.s.map(w=>numeros?num(w).join('.'):w)})))
}
function fuera(ed){
 const a=[]
 for(const [id,g] of ed){
  if(id.startsWith('I'))continue
  const leg=x=>x.length>0&&x.every(q=>Number.isInteger(q)&&q>0&&q!==999)
  const comienzo=x=>leg(x)&&x.length>1&&x.at(-1)===76
  const indices=g.flatMap((x,i)=>comienzo(x)?[i]:[])
  for(let k=1;k<indices.length;k++){
   const i=indices[k-1],j=indices[k]
   if(j-i<6||!g.slice(i+1,j).every(q=>leg(q)&&!q.includes(76)))continue
   a.push({id:id+'#'+(i+1),s:g.slice(i,j).map(v=>v.map(b=>String(b).padStart(3,'0')).join('.'))})
  }
 }
 return analizar(a)
}
salida('dosNombres',{sha256:base.sha256,hashM,I:enI(false),numerica:enI(true),D1:fuera(M[0]),D2:fuera(M[1])})
