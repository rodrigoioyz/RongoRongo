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
function analizar(o){
 const l=capa(o)
 const todos=l.flatMap(({id,g,filas:f})=>f.flatMap((t,i)=>{
  const p=Math.floor((i+.5)*g.length/f.length)
  const locales=[0,1,2].map(d=>[...new Set(g.slice(Math.max(0,p-d),p+d+1).flat().filter(n=>n>0&&n!==999))])
  return t.voz.flatMap((y,j)=>{
   if(![17,226].includes(y))return []
   const marco=t.voz.slice()
   marco[j]='_'
   return [{id,w:t.W,j:j+1,y,marco:marco.join('.'),g:p+1,locales}]
  })
 }))
 const pares=todos.filter(t=>t.y===17).flatMap(a=>todos.filter(t=>t.y===226&&t.marco===a.marco).map(b=>{
  const comunes=a.locales.map((z,i)=>z.filter(x=>b.locales[i].includes(x)))
  return {a,b,comunes}
 }))
 const condiciones=['total','sinHaga','sinTereRave','conHaga']
 const contraste=[43,17,226,13,72].flatMap(y=>condiciones.map(k=>{
  const casos=l.flatMap(({id,g,filas:f})=>f.flatMap((t,i)=>{
   const v=t.voz
   if(!v.includes(y)||k==='sinHaga'&&v.includes(43)||k==='conHaga'&&!v.includes(43)||k==='sinTereRave'&&(v.includes(17)||v.includes(226)))return []
   const p=Math.floor((i+.5)*g.length/f.length)
   const ns=g.flatMap((a,j)=>a.includes(27)?[Math.abs(j-p)]:[])
   return [[id,t.W,ns.length?Math.min(...ns):null]]
  }))
  const resumen=[casos.length,...[0,1,2].map(r=>casos.filter(t=>t[2]!=null&&t[2]<=r).length)]
  return {y,k,resumen}
 }))
 return {pares,contraste}
}
const resultados=O.map(analizar)
salida('paresHaga',{hashM,firmas,resultados})
