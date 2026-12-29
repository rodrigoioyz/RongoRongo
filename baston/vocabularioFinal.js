'use strict'
const assert=require('node:assert/strict')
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

const hash=s=>require('node:crypto').createHash('sha256').update(s).digest('hex')
function read(path){return fs.readFileSync(path,'utf8').replace(/\r\n/g,'\n').trimEnd()}
const csv=read(process.argv[2]),raw=read(process.argv[3])
const firmas=[hash(csv),hash(raw)]
assert.deepEqual(firmas,['b8d0db836598ac6709f2c39ce4e5a7c59ad5f4da12ee099c5b6507b4b6550e0d','92d1a2946e7325ad61345dc49706e74a0181dac6991b4c2a62e878c6f2cd098c'])

const I=Object.fromEntries(csv.split('\n').map(l=>{let [k,s]=l.split(',');return [+k.slice(2),s.split('-')]}))
const T=JSON.parse(raw)
const nums=s=>(s?.match(/\d+/g)||[]).map(Number)
const ok=s=>!!s&&/^\d+[A-Za-z]*(?:[.:]\d+[A-Za-z]*)*$/.test(s)&&nums(s).every(n=>n&&n!==999)
const reg=s=>s?.replace(/\d+/g,n=>String(+n))
const literal=Object.entries(I).map(([l,G])=>['I'+l,G.map(reg)]).concat(Object.values(T).flatMap(t=>Object.entries(t).map(([id,s])=>[id,s.replace(/\*$/,'').split('-').map(reg)])))
const numericas=M.map(m=>m.map(([id,G])=>[id,G.map(a=>a.join('.'))]))

const todos=m=>m.flatMap(([id,G])=>G.map((s,i)=>({id,k:i+1,s,iz:G[i-1]??null,de:G[i+1]??null,z:G[i+2]??null})))
const piezas=[literal,...numericas]
const n=x=>+x.match(/^\d+/)[0]
const partes=x=>x.split(/[.:]/)
const situar=r=>r.id+'#'+r.k

const {capa}=require('./notasRecitado.js')
const lado=['A','B','C','E']

const pictos=[13,27,110,200,300]
const vocab=[6,43,28,48,95,110,176]
function datos(o){
 const lineas=capa(o)
 // Cada grupo gráfico proyecta un solo centro sobre el recitado.
 const gs=lineas.flatMap(({id,g,filas:f})=>g.flatMap((a,k)=>{
  if(!a.length||a.some(n=>!n||n===999))return []
  const p=Math.floor((k+.5)*f.length/g.length)
  return [{id,k:k+1,a,v:[0,1].map(r=>[...new Set(f.slice(Math.max(0,p-r),p+r+1).flatMap(t=>t.voz))])}]
 }))
 const todosV=[...new Set(lineas.flatMap(t=>t.filas.flatMap(u=>u.voz)))]
 const lista=[]
 for(const r of [0,1])for(const solo of [true,false]){
  const universo=gs.filter(t=>!solo||t.a.length===1)
  const conjuntos=[['todo',universo],...['A','B','C','E'].map(k=>['sin'+k,universo.filter(t=>t.id[0]!==k)])]
  for(const [k,u] of conjuntos){
   const n=new Map()
   for(const z of u)for(const y of z.v[r])n.set(y,(n.get(y)||0)+1)
   for(const x of pictos){
    const pos=u.filter(t=>t.a.includes(x))
    if(!pos.length)continue
    const h=new Map()
    for(const z of pos)for(const y of z.v[r])h.set(y,(h.get(y)||0)+1)
    const clasificacion=[...n].map(([y,b])=>({y,avisos:b,h:h.get(y)||0,f1:2*(h.get(y)||0)/(pos.length+b)})).sort((a,b)=>b.f1-a.f1||a.y-b.y)
    const ganan=clasificacion.filter(t=>t.f1===clasificacion[0].f1).map(t=>t.y)
    lista.push({x,r,solo,k,grupos:u.length,tipos:n.size,casos:pos.length,ganan,filas:clasificacion.flatMap((a,i)=>i<4||vocab.includes(a.y)?[[a.y,a.h,a.avisos,a.f1,1+clasificacion.findIndex(t=>t.f1===a.f1)]]:[])})
   }
  }
 }
 return {tipos:todosV.length,lista}
}
const resultados=O.map(datos)
salida('vocabularioFinal',{hashM,firmas,pictos,vocab,resultados})
