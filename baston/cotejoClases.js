// B149. node baston/cotejoClases.js I.csv [--verificar]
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

const fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hashM=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hashM,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const dic=JSON.parse(fs.readFileSync(__dirname+'/../experimentos/Diccionario_HPQ.js','utf8').match(/const dic=(\{[^\n]+\})/)[1])

const {codigo}=require('./marcosVoz.js')

const {lista,resolver,conflictos}=require('./clasesYZ.js')
const prev=require('./clasesYZ.json')
const orden=['I11','I10','I9','I8','I7','I6','I5','I4','I3','I2','I1','I14','I13','I12']
function situar(t,e){
 const id='Ia'+(e?String(orden.indexOf(t.id)+1):t.id.slice(1).padStart(2,'0'))
 const g=M[e].find(r=>r[0]===id)[1],v=g.map(codigo)
 const pedir=[...t.s,t.x].map(x=>num(x).join('.'))
 const grupos=[],completos=[],filtro=[]
 for(let i=0;i<=v.length-3;i++){
  if(!pedir.slice(0,3).every((x,h)=>x===v[i+h]))continue
  grupos.push(i+1)
  const saltar=!!(t.m&&t.impreso&&g[i+3]?.join()==='0')
  filtro.push([i+1,g.slice(i+3,i+5)])
  if(v[i+3+Number(saltar)]===pedir[3])completos.push({k:i+1,barra:saltar})
 }
 return {id,grupos,completos,filtro}
}
const datos=trios.map(t=>{
 const ed=[0,1].map(e=>situar(t,e))
 return {ref:clave(t),s:t.s,x:t.x,m:t.m,impreso:t.impreso,ed,grupo:ed.every(z=>z.grupos.length===1),marco:ed.every(z=>z.completos.length===1)}
})
function seleccionar(k){
 const a=trios.filter((_,i)=>datos[i][k])
 const informe=n=>{const x=lista(a,n);return {...resolver(x),...conflictos(x)}}
 return {literal:informe(false),numerica:informe(true)}
}
assert.deepEqual(resolver(lista(trios)).excepciones,prev.literal.todos.excepciones)
salida('cotejoClases',{sha256:base.sha256,hashM,grupos:seleccionar('grupo'),marco:seleccionar('marco'),datos})
