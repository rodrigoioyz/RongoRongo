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

// B358. Solo para Pr5 #58 se acepta también el grupo que contiene punto y coma.
const valido=s=>ok(s?.replaceAll(';','.'))
const clave=s=>valido(s)?nums(s).join('.'):'?'
function margenes(m){
 const iz=[],de=[],vecinos=[]
 for(const [id,g] of m)for(let i=0;i+1<g.length;i++){
  const a=clave(g[i]),b=clave(g[i+1])
  const f={id,k:i+1,ant:g[i-1],a:g[i],b:g[i+1],sig:g[i+2]}
  if((a==='66.9'&&b==='66.6')||(a==='66.9.549'&&b==='66.6.549'))iz.push(f)
  if(a==='67'&&b==='15.34')de.push(f)
  if(a==='65.9'&&b==='65.6')vecinos.push(f)
 }
 const completos=iz.flatMap(a=>de.filter(b=>b.id===a.id&&b.k>a.k+2).map(b=>({id:a.id,desde:a.k+2,hasta:b.k-1})))
 return {iz,de,vecinos,completos}
}
// B359. Se usan los dos márgenes independientes de P, solo el primero
// en H y Q, y la ventana homóloga identificada antes en R208 para A.
function fase(m,i){
 const limites=margenes(m)
 assert.equal(limites.completos.length,1)
 const g=Object.fromEntries(m)
 const tramos=[]
 const pa=limites.completos[0],ids=limites.iz.map(t=>t.id)
 for(const id of [...ids,'Aa1']){
  const esA=id==='Aa1',esP=id[0]==='P',esH=id[0]==='H'
  const h6=id.slice(0,2)+'6'
  const desde=esA?g[id].findIndex(s=>clave(s)==='554')+1:limites.iz.find(t=>t.id===id).k+2
  const hasta=esA?g[id].findIndex(s=>clave(s)==='553')+2:esP?pa.hasta:g[id].length
  function expandir(l,a,b){
   return g[l].slice(a-1,b).flatMap((s,j)=>(valido(s)?nums(s):[0]).map((v,k)=>({l,k:j+a,j:k+1,v,s})))
  }
  let t=expandir(id,desde,hasta)
  if(esH)t=t.concat(expandir(h6,1,g[h6].length))
  const stop=t.findIndex(x=>!x.v)
  const roto=stop<0?null:t[stop]
  if(roto)t=t.slice(0,stop)
  const regla=esA?[22]:[15,22]
  const cortes=t.flatMap((u,j)=>regla.every((v,k)=>t[j+k]?.v===v)?[j]:[])
  let p=0
  const celdas=cortes.map((j,k)=>{
   const a=t.slice(p,j),b=t.slice(j,j+regla.length)
   p=j+regla.length
   const cuerpo=a.map(x=>x.v)
   return {num:k+1,cuerpo,desde:a[0]?.l+'#'+a[0]?.k,fin:b.at(-1).l+'#'+b.at(-1).k,
    justoAntes:a.at(-1)?.v,inicioEnGrupo:b[0].j>1,
    despuesCambioLinea:!!t[p]&&t[p].l!==b.at(-1).l,
    contiene13:a.some(x=>x.v===13),
    posterior:t[p]?.s}
  })
  const sobrante=t.slice(p).map(x=>x.v)
  const entre=esA?null:{inicial:cortes[0]>=0,final:cortes.at(-1)+2===t.length,
   cortes:cortes.filter(j=>t[j+1].j>1).length,completas:cortes.slice(1).filter((j,k)=>j>cortes[k]+2).length}
  const cerrar={completas:celdas.filter(u=>u.cuerpo.length).length,final:!!sobrante.length,
   divisiones:cortes.filter(j=>t[j+regla.length]?.j>1).length}
  const abrir={completas:cortes.filter((j,k)=>(cortes[k+1]??t.length)>j+regla.length).length,
   inicial:cortes[0]>0,final:!sobrante.length,divisiones:celdas.filter(u=>u.inicioEnGrupo).length}
  tramos.push({id,desde,hasta,roto,regla,celdas,sobrante,abrir,cerrar,entre})
 }
 // B360. Prueba por el ancla 200. Ocultar todos los signos finales entre
 // el primer cierre y la entrada que termina en 200, sin usar 13 al alinear.
 const lecturas=tramos.filter(t=>t.id!=='Aa1').map(t=>{
  const j=t.celdas.findIndex(u=>u.justoAntes===200)
  assert(j>=2)
  return {id:t.id,ancla200:j+1,antes:t.celdas.slice(1,j).map(t=>t.cuerpo),anterior:t.celdas[j-1].justoAntes,
   siguiente:t.celdas[j+1]?.cuerpo||t.sobrante}
 })
 const distintos=lecturas.map(t=>({id:t.id,propuesto:t.anterior,
  testigos:lecturas.filter(u=>t.id!==u.id).map(u=>u.anterior)}))
 // Control de retirada. ¿Se puede dejar solo el prefijo de una celda
 // con 13 ante el mismo cierre? No se asimilan 551 y 81.61.
 const cuerpos=tramos.flatMap(t=>t.celdas.map(h=>({id:t.id,num:h.num,desde:h.desde,c:h.cuerpo,cierre:t.regla})))
 const quita=cuerpos.filter(x=>x.c.at(-1)===13).map(x=>{
   const antes=x.c.slice(0,-1)
   const resto=cuerpos.filter(y=>y.c.at(-1)!==13&&y.c.length>=antes.length&&antes.every((a,j)=>y.c[j]===a))
   const r=resto.map(y=>({id:y.id,num:y.num,desde:y.desde,queda:y.c.slice(antes.length),misma:y.cierre.length===x.cierre.length}))
   const finalidades=tramos.map(t=>({id:t.id,n:t.celdas.length,con13:t.celdas.filter(h=>h.cuerpo.includes(13)).length}))
   return {x,antes,r,finalidades}
 })
 return {limites,tramos,lecturas,distintos,quita}
}
const resultados=piezas.map(fase)
salida('bordes13',{hashM,firmas,resultados})
