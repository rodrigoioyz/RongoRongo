// B203–B204. node baston/controlBr2.js [--verificar]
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

const pos=(a,f)=>a.flatMap((x,i)=>f(x)?i+1:[])
const voz=(W,n)=>pos(W,w=>w.includes(n))
const sig=(G,n)=>pos(G,g=>g[0]===n&&g.length===1)
function medir(E){
 const [,W,G]=E.find(t=>t[0]==='Br2')
 const ult=sig(G,22).filter(g=>G[g-2].join('.')==='17'&&G[g].join('.')==='430').at(-1)
 const x=sig(G,95).filter(g=>g<ult).slice(-2)
 const r=sig(G,6).find(g=>g>x[0]&&g<x[1])
 assert.deepEqual([x[0]-ult,r-ult,x[1]-ult],[-6,-4,-2])
 const luna=voz(W,77).map(w=>({w,puestos:x.map(g=>g-ult+w),mano:w+r-ult,rima:W[w+r-ult-1]?.includes(70)}))
 const manos=voz(W,70),nuku=voz(W,78),hanau=voz(W,85)
 const extremos=voz(W,46).filter(w=>W[w]?.includes(44))
 const maitaki=voz(W,47),dos=pos(G,g=>g.includes(2))
 const base=manos.at(-1),final=extremos.at(-1)-1
 assert(W[final-1].includes(86))
 const izquierdo=[dos.at(-1),maitaki.at(-1)],derecho=[ult-1,final]
 function repartir([a,p],[b,q],centro){
  const rutas=[]
  // Cubrir el interior en orden con 1-3 segmentos por grupo, o silenciar exactamente un segmento oral.
  for(const silencio of [null,...Array.from({length:q-p-1},(_,i)=>p+1+i)]){
   const cola=Array.from({length:q-p-1},(_,i)=>p+1+i).filter(v=>v!==silencio)
   function paso(g,w,lista){
    if(g===b){
     if(!w.length)rutas.push({silencio,lista,centro:lista[centro-a-1],cubre:lista[centro-a-1].map(v=>W[v-1])})
     return
    }
    for(let i=1;i<=3&&i<=w.length;i++)paso(g+1,w.slice(i),[...lista,w.slice(0,i)])
   }
   paso(a+1,cola,[])
  }
  return rutas
 }
 const primer=repartir(izquierdo,[r,base],x[0]),segundo=repartir([r,base],derecho,x[1])
 const h=E.filter(([id])=>id!=='Br2').flatMap(([id,V,S])=>{
  const w=voz(V,85)
  if(!w.length)return []
  const simple=sig(S,95),componente=pos(S,g=>g.includes(95))
  return [{id,w,simple,componente,heu:voz(V,79)}]
 })
 const todasHeu=E.flatMap(([id,V,S])=>voz(V,79).length?[{id,w:voz(V,79),simple:sig(S,95)}]:[])
 const con95=E.filter(([id,V,S])=>id!=='Br2'&&sig(S,95).length>0).map(([id,V,S])=>({id,simple:sig(S,95),hanau:voz(V,85)}))
 return {ult,x,r,luna,manos,nuku,hanau,extremos,izquierdo,derecho,primer,segundo,h,todasHeu,con95}
}
salida('controlBr2',{hashM,matrices:O.map(medir)})
