// B157. node baston/cortesIdentidad.js I.csv [--verificar]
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

const b=require('./cotejoClases.json').datos
const lineas=M.map(ed=>new Map(ed.map(([id,g])=>[id,g.flatMap((v,i)=>(v.length?v:[null]).map((n,k)=>({n,i:i+1,k:k+1,g:v})))])))
function buscar(t,j,id){
 const a=lineas[j].get(id)
 const [x,y,z,s]=[...t.s,t.x].map(u=>num(u).map(Number))
 const q=[...x,...y,...z],cortes=[x.length-1,x.length,x.length+y.length]
 const hits=[]
 for(let i=0;i+q.length+s.length<=a.length;i++){
  if(a[i].k!==1||!q.every((n,k)=>a[i+k].n===n))continue
  const fin=i+q.length
  if(a[fin].k!==1)continue
  const barra=!!(t.m&&t.impreso&&a[fin].n===0&&a[fin].g.length===1)
  const h=fin+Number(barra)
  if(!s.every((n,k)=>a[h+k]?.n===n)||a[h+s.length]?.k>1)continue
  const unido=cortes.map(u=>a[i+u-1].i===a[i+u].i)
  const grupos=a.slice(i,h+s.length).filter(u=>u.k===1).map(u=>u.g)
  hits.push({k:a[i].i,barra,unido,grupos})
 }
 return {id,hits}
}
const datos=trios.map((t,i)=>{
 assert.equal(b[i].ref,clave(t))
 const ed=b[i].ed.map((q,j)=>buscar(t,j,q.id))
 return {ref:b[i].ref,s:t.s,x:t.x,ed,ambas:ed.every(q=>q.hits.length===1)}
})
const f=datos.filter(t=>t.ambas)
const patrones=[0,1].map(i=>censo(f.map(t=>t.ed[i].hits[0].unido.map(Number).join(''))))
const limites=['X_076','076_Y','Y_Z'].map((k,i)=>{
 const n=t=>t.ed.map(e=>Number(e.hits[0].unido[i])).join('')
 const clases=censo(f.map(n)),dif=f.filter(t=>['10','01'].includes(n(t))).map(q=>q.ref)
 return {k,clases,dif}
})
salida('cortesIdentidad',{sha256:base.sha256,hashM,n:f.length,patrones,limites,datos})
