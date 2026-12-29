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
// Segmentos completos, sin concatenar palabras entre dos W.

function formula(v){
 for(let j=0;j<v.length;j++)if(v[j]===43){
  const c=v[j+1]===13?v[j+2]:v[j+1]
  if([17,226].includes(c))return c
 }
 return 0
}
const grupos={
 tere:v=>formula(v)===17,rave:v=>formula(v)===226,
 dos:v=>!!formula(v),resto:v=>v.includes(43)&&!formula(v),
 sinHaga:v=>!v.includes(43)&&(v.includes(17)||v.includes(226)),
 todo:v=>v.includes(43)
}

function ventanas(l){
 return l.flatMap(({id,g,filas:f})=>f.map((t,i)=>{
  const j=Math.floor((i+.5)*g.length/f.length)
  return {id,w:t.W,p:j+1,v:t.voz,c:formula(t.voz),
   cerca:[0,1].map(r=>[...new Set(g.slice(Math.max(0,j-r),j+r+1).flat().filter(x=>x>0&&x!==999))])}
 }))
}
function clasificar(v,r,objetivo){
 const total=v.filter(objetivo).length
 if(!total)return {total,primero:[],tabla:[]}
 const tabla=new Map()
 for(const t of v){
  for(const x of t.cerca[r]){
   if(!tabla.has(x))tabla.set(x,{x,n:0,h:0})
   const a=tabla.get(x)
   a.n++
   if(objetivo(t))a.h++
  }
 }
 const orden=[...tabla.values()].map(t=>({...t,f1:2*t.h/(t.n+total)})).sort((a,b)=>b.f1-a.f1||a.x-b.x)
 const primero=orden.filter(t=>t.f1===orden[0].f1).map(t=>t.x)
 return {total,tipos:orden.length,primero,tabla:orden.filter((t,i)=>i<6||t.x===27)}
}
function evaluar(v,r){
 const muestra={todos:()=>true,sinBv56:t=>!['Bv5','Bv6'].includes(t.id),sinB:t=>t.id[0]!=='B',sinC:t=>t.id[0]!=='C',sinE:t=>t.id[0]!=='E',sinA:t=>t.id[0]!=='A'}
 const pruebas=Object.entries(muestra).map(([k,f])=>{
  const entrenamiento=v.filter(f),otros=v.filter(t=>!f(t))
  const ajuste=clasificar(entrenamiento,r,t=>t.c)
  const contraste=ajuste.primero.map(x=>{
   const z=otros.filter(t=>t.cerca[r].includes(x))
   return {x,positivos:otros.filter(t=>t.c).length,recuperados:z.filter(t=>t.c).length,avisos:z.length}
  })
  return {k,ajuste,contraste}
 })
 const separado=[17,226].map(c=>clasificar(v,r,t=>t.c===c))
 const amplio=clasificar(v,r,t=>t.v.includes(43))
 const inventario=v.filter(t=>t.cerca[r].includes(27)).map(t=>[t.id,t.w,t.c,t.v.includes(43)])
 return {r,pruebas,separado,amplio,inventario}
}
const resultados=O.map(o=>{
 const v=ventanas(capa(o))
 return [0,1].map(r=>evaluar(v,r))
})
salida('buscarFinal',{hashM,firmas,resultados})
