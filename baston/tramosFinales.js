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

const orden=require('./ordenFinales.json')
const letras=t=>t, numeros=t=>nums(t).join('.')
const clave=t=>t?.map(x=>x.s)
function prueba(m,i){
 const sitios=orden.casos[i].seq.flat()
 const grupos=['P','Q','H'].map(f=>{
  const fila=m.find(([id])=>id[0]===f&&/^[PQH][ar]5$/.test(id))
  const lista=f==='H'?[fila,m.find(([id])=>id===fila[0].slice(0,2)+'6')]:[fila]
  return lista.flatMap(([id,g])=>g.map((s,k)=>({s,p:id+'#'+(k+1)})))
 })
 function medir(a,b,convertir){
  const [g,h]=[a,b].map(x=>grupos.find(r=>r.some(t=>t.p===x.coord)))
  const j=g.findIndex(t=>t.p===a.coord),k=h.findIndex(t=>t.p===b.coord)
  assert.equal(g[j].s,a.fila[1])
  assert.equal(h[k].s,b.fila[1])
  function continuar(d){
   let t=1
   while(ok(g[j+d*t]?.s)&&ok(h[k+d*t]?.s)&&convertir(g[j+d*t].s)===convertir(h[k+d*t].s))t++
   return {n:t-1,primera:[g[j+d*t]?.s??null,h[k+d*t]?.s??null]}
  }
  const iz=continuar(-1),de=continuar(1)
  return {a:a.coord,b:b.coord,x:a.fila[1],y:b.fila[1],iz,de,tramo:clave(g.slice(j-iz.n,j+de.n+1))}
 }
 const juegos=(i===0?[letras,numeros]:[numeros]).map(c=>{
  const filas=sitios.flatMap((a,u)=>sitios.slice(u+1).map(b=>medir(a,b,c)))
  return {edicion:c===letras?'grafia':'numero',filas}
 })
 return {juegos}
}
const capas=piezas.map(prueba)
const quince=todos(literal).filter(t=>ok(t.s)&&nums(t.s).join('.')==='15')
const q=orden.casos[0].seq[1].map(t=>t.fila)
const h=orden.casos[0].seq[2].map(t=>t.fila)
const previo=[[0,0],[0,1],[1,0],[1,1],[2,2]].map(([j,k])=>{
 const [a,b]=[q[j],h[k]]
 return {a,b,identicos:a.map((s,r)=>s===b[r]),numeros:a.map((s,r)=>numeros(s)===numeros(b[r]))}
})
salida('tramosFinales',{hashM,firmas,capas,quince,previo})
