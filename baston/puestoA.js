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
const tablillas=JSON.parse(raw)
const nums=s=>(s?.match(/\d+/g)||[]).map(Number)
const ok=s=>!!s&&/^\d+[A-Za-z]*(?:[.:]\d+[A-Za-z]*)*$/.test(s)&&nums(s).every(n=>n&&n!==999)
const reg=s=>s?.replace(/\d+/g,n=>String(+n))
const literal=Object.entries(I).map(([l,G])=>['I'+l,G.map(reg)]).concat(Object.values(tablillas).flatMap(t=>Object.entries(t).map(([id,s])=>[id,s.replace(/\*$/,'').split('-').map(reg)])))
const numericas=M.map(m=>m.map(([id,G])=>[id,G.map(a=>a.join('.'))]))

const todos=m=>m.flatMap(([id,G])=>G.map((s,i)=>({id,k:i+1,s,iz:G[i-1]??null,de:G[i+1]??null,z:G[i+2]??null})))
const piezas=[literal,...numericas]
const n=x=>+x.match(/^\d+/)[0]
const partes=x=>x.split(/[.:]/)
const situar=r=>r.id+'#'+r.k

const {capa}=require('./notasRecitado.js')
const [a,b]=O.map(o=>capa(o).find(t=>t.id==='Aa1'))
assert.deepEqual(a.filas,b.filas)
assert(!a.g.flat().includes(13)&&!b.g.flat().includes(13))
const W=a.filas.filter(t=>t.W>=20&&t.W<=41)
const sitios=c=>W.filter(t=>t.voz.includes(c)).map(t=>t.W)
const T=sitios(400),H=sitios(176),tierra=sitios(6)
assert.deepEqual(T,[20,22,24,29,36,39,41])
assert.deepEqual(H,[26,34])
const marcas=W.map(t=>t.W)
function medir(modo,minimo){
 const fijo=modo==='TH'?[...T,...H]:T
 const listas=[]
 function paso(i,u){
  const faltan=10-u.length
  if(faltan===0){
   if(fijo.filter(w=>!u.includes(w)).length===(modo==='Tmenos1'?1:0))listas.push(u)
   return
  }
  const omitidas=fijo.filter(w=>w<i&&!u.includes(w)).length
  if(omitidas>(modo==='Tmenos1'?1:0))return
  if(fijo.filter(w=>w>=i).length>faltan+(modo==='Tmenos1'?1:0)-omitidas)return
  for(let j=i;j<=41-(faltan-1)*(1+minimo);j++)paso(j+1+minimo,[...u,j])
 }
 paso(20,[])
 const intervalos=[]
 for(let k=1;k<=9;k++){
  const frecuencia=marcas.map(w=>[w,listas.filter(t=>t[k-1]<w&&w<t[k]).length]).filter(t=>t[1])
  const f=frecuencia.filter(t=>t[1]===listas.length).map(t=>t[0])
  const con=frecuencia.filter(t=>tierra.includes(t[0])).map(t=>t[1])
  intervalos.push({cierre:k+1,apertura:k,frecuencia,fijos:f,conHenua:con[0]??0,vacios:listas.filter(t=>t[k]===t[k-1]+1).length})
 }
 return {modo,minimo,n:listas.length,intervalos,ejemplos:listas.length>8?[listas[0],listas.at(-1)]:listas}
}
const ensayos=['T','TH','Tmenos1'].flatMap(m=>[0,1].map(i=>medir(m,i)))
salida('puestoA',{hashM,firmas,T,H,tierra,W,ensayos})
