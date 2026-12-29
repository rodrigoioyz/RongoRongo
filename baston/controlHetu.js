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
const firmas551=piezas.map(m=>todos(m).filter(r=>ok(r.s)&&nums(r.s).some(x=>[551,552].includes(x))))
const familia=[[551],[552],[551,552],[8],[81],[82],[8,81,82]]
const cuadro=O.map(o=>{
 const fuera=capa(o).filter(t=>t.id!=='Aa1')
 const control=fuera.flatMap(({id,filas})=>filas.filter(t=>t.voz.some(c=>[184,427].includes(c))).map(t=>[id,t.W,t.voz.filter(c=>[184,427].includes(c))]))
 const clases=familia.map(cod=>{
  const casos=fuera.flatMap(({id,g,filas})=>g.flatMap((grupo,j)=>{
   if(!grupo.some(c=>cod.includes(c)))return []
   const p=1+Math.floor((j+.5)*filas.length/g.length)
   const z=filas.filter(t=>t.voz.some(c=>c===184||c===427)).map(t=>({w:t.W,d:Math.abs(t.lectura-p),c:t.voz.filter(c=>[184,427].includes(c))}))
   return [{id,G:j+1,grupo,p,z}]
  }))
  const resumen=[[184],[427],[184,427]].map(pal=>{
   const h=casos.filter(t=>t.z.some(a=>a.c.some(c=>pal.includes(c))))
   const f=h.filter(t=>t.z.some(a=>a.d<=2&&a.c.some(c=>pal.includes(c))))
   const posiciones=[...new Set(f.flatMap(t=>t.z.filter(a=>a.d<=2&&a.c.some(c=>pal.includes(c))).map(a=>t.id+'#'+a.w)))]
   return {pal,misma:h.length,cerca:f.length,posiciones}
  })
  return {cod,n:casos.length,resumen,casos}
 })
 return {control,clases}
})
salida('controlHetu',{hashM,firmas,firmas551,cuadro})
