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

const valores=[13,27,110,200]
const val=s=>ok(s)?nums(s).join('.'):null
const es=s=>valores.includes(+val(s))
function medir(m){
 const quince=[],patrones=[],vecinas=[],cercanos=[]
 for(const [id,g] of m){
  if('HPQ'.includes(id[0]))continue
  const t=g.map(val)
  for(let i=0;i<g.length;i++){
   const ref=id+'#'+(i+1)
   if(t[i]==='15')quince.push({ref,antes:g[i-1]??null,despues:g.slice(i+1,i+4)})
   if(!es(g[i]))continue
   if(t[i+1]==='15'||t[i+1]==='22')vecinas.push({ref,grupos:g.slice(i,i+4)})
   for(let paso=2;paso<=4;paso++){
    if(!t[i+paso]||!es(g[i+paso])||t[i]===t[i+paso])continue
    const u=t.slice(i,i+paso+1)
    if(u.some(x=>!x))continue
    const cercania={ref,paso,u}
    cercanos.push(cercania)
    // Dos finales distintos, seguidos del mismo cierre de uno o dos
    // grupos. Para dos, se excluye que el segundo invada el final siguiente.
    for(const q of [1,2]){
     if(paso<=q)continue
     const cierre=t.slice(i+1,i+q+1),otro=t.slice(i+paso+1,i+paso+q+1)
     if(cierre.every((x,k)=>x&&otro[k]===x))patrones.push({ref,paso,q,grupos:g.slice(i,i+paso+q+1)})
    }
   }
  }
 }
 return {quince,vecinas,cercanos,patrones}
}
const capas=piezas.map(medir)
salida('salidaFinales',{hashM,firmas,valores,capas})
