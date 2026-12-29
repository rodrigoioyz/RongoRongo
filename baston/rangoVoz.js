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
const igual=(a,b)=>a.length===b.length&&a.every((x,j)=>x===b[j])
const contiene=(a,b)=>a.some((_,i)=>igual(a.slice(i,i+b.length),b))
function estudiar(o){
 const L=capa(o),W=L.flatMap(({id,filas,g})=>filas.map((t,j)=>({id,w:t.W,a:t.voz,antes:filas[j-1]?.voz,despues:filas[j+1]?.voz,con13:g.flat().includes(13)})))
 const rank=[]
 for(const c of [48,644]){
  const sitios=[],palabras=[],enlace=[]
  for(const {id,filas,g} of L){
   const gg=g.flatMap((v,i)=>v.includes(21)?[i+1]:[])
   const ww=filas.filter(t=>t.voz.includes(c))
   const w=k=>1+Math.floor((k-.5)*filas.length/g.length)
   const G=i=>1+Math.floor((i-.5)*g.length/filas.length)
   const gg90=g.flatMap((v,i)=>v.includes(90)?[i+1]:[])
   for(const k of gg){
    const dist=ww.map(t=>Math.abs(t.lectura-w(k)))
    sitios.push({id,k,grupo:g[k-1],p:w(k),gg90,ww:ww.map(t=>t.W),d:dist.length?Math.min(...dist):null})
   }
   for(const t of ww){
    const dist=gg.map(k=>Math.abs(G(t.lectura)-k))
    palabras.push({id,W:t.W,voz:t.voz,G:G(t.lectura),gg,d:dist.length?Math.min(...dist):null})
   }
   for(const p of gg)for(const q of gg90)enlace.push({id,p,q,distancia:Math.abs(p-q)})
  }
  const resumen=a=>({n:a.length,lineas:new Set(a.map(t=>t.id)).size,comparten:a.filter(t=>t.d!==null).length,radios:[0,1,2,3,4,5].map(r=>a.filter(t=>t.d!==null&&t.d<=r).length)})
  rank.push({c,sitios,palabras,enlace,signos:resumen(sitios),voces:resumen(palabras)})
 }
 const frases=[]
 for(const [nombre,b] of Object.entries({henua:[6],meaKe:[41,99],noTeHenua:[9,3,6],huriHia:[153,72],toki:[87],teManu:[3,40],kuaHuki:[16,110],Ev6:[3,41,99,9,3,6],Er4:[6,153,72],Br5:[87,3,6]})){
  const h=W.filter(t=>contiene(t.a,b)),unicas=h.filter(t=>igual(t.a,b))
  const porId=Object.fromEntries([...new Set(h.map(t=>t.id))].map(id=>[id,h.filter(t=>t.id===id).map(t=>t.w)]))
  frases.push({nombre,b,n:h.length,nSin:h.filter(t=>!t.con13).length,exactas:unicas.length,porId})
 }
 const huki=W.filter(t=>igual(t.a,[16,110]))
 const cruces=W.filter(t=>contiene(t.a,[41,99])&&contiene(t.a,[9,3,6]))
 const apoyos=[]
 for(const [id,desde,hasta] of [['Ev6',5,12],['Ev6',43,45],['Br5',1,7],['Er4',10,17],['Er1',25,29],['Bv8',14,17],['Ca1',5,9]]){
  const {filas,g}=L.find(x=>x.id===id)
  apoyos.push({id,desde,hasta,g13:g.flatMap((v,i)=>v.includes(13)?[i+1]:[]),filas:filas.filter(t=>t.W>=desde&&t.W<=hasta)})
 }
 // Sucesor del segundo bloque, sin modificar la posición ya propuesta en B303.
 const recurrentes=[]
 for(const {id,g,filas} of L){
  for(let i=0;i+5<filas.length;i++){
   const [a,b,x,a2,b2,y]=filas.slice(i,i+6)
   if(igual(a.voz,a2.voz)&&igual(b.voz,b2.voz))recurrentes.push({id,W:a.W,a:a.voz,b:b.voz,x:x.voz,y:y.voz,comun:x.voz.filter(t=>y.voz.includes(t))})
  }
 }
 return {n:W.length,rank,frases,huki,cruces,apoyos,recurrentes}
}
const estudios=O.map(estudiar)
salida('rangoVoz',{hashM,firmas,estudios})
