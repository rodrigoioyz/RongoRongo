// B200–B202. node baston/dosParesB.js tablets.json [--verificar]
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

const raw=fs.readFileSync(process.argv[2],'utf8').replace(/\r\n/g,'\n').trimEnd()
assert.equal(require('node:crypto').createHash('sha256').update(raw).digest('hex'),'92d1a2946e7325ad61345dc49706e74a0181dac6991b4c2a62e878c6f2cd098c')
const R=JSON.parse(raw)
const pos=(a,f)=>a.flatMap((v,i)=>f(v)?i+1:[])
const at=(W,n)=>pos(W,w=>w.includes(n))
const shape=(G,n)=>pos(G,g=>g[0]===n&&g.length===1)
const seg=(L,i)=>L[i-1]
const patrones=Object.entries(R).flatMap(([p,ls])=>Object.entries(ls).flatMap(([id,s])=>{
 const a=s.replace(/\*$/,'').split('-')
 return a.flatMap((g,i)=>/^0?9[025]f$/.test(g)&&'ABCE'.includes(p)?[{id,k:i+1,g}]:[])
}))
function distribuir(g1,g2,w1,w2,permitirCero=false){
 const r=[]
 function avanzar(g,w,mapa,usado){
  if(g===g2){if(w===w2&&usado===permitirCero)r.push(mapa);return}
  for(let n=permitirCero&&!usado?0:1;n<=3&&w+n<=w2;n++){
   avanzar(g+1,w+n,{...mapa,[g]:Array.from({length:n},(_,i)=>w+i)},usado||!n)
  }
 }
 avanzar(g1+1,w1+1,{},false)
 return r
}
const marco=['54','66',null,'66',null,'6.74','307','66','22','66']
function buscar(E){
 return E.flatMap(([id,G])=>G.flatMap((g,i)=>marco.every((a,j)=>a===null||G[i+j]?.join('.')===a)?[{id,inicio:i+1,centro:i+3,grupos:G.slice(i,i+10)}]:[]))
}
function oral(E){
 const voces=E.flatMap(([id,W,G])=>{
  // Tapar nuku y hakaua: localizar la continuación por tres palabras.
  const dentro=(w,n)=>seg(W,w)?.includes(n)
  const pasos=W.flatMap((t,i)=>t.some(n=>[225,223].includes(n))&&i>=3&&dentro(i+3,145)&&dentro(i+4,77)?[{pivote:i+1,codigo:t.filter(n=>[225,223].includes(n)),w:i-2,centro:W[i-3],siguiente:W[i+1],anterior:W[i-1]}]:[])
  if(!pasos.length)return []
  return [{id,pasos,nuku:at(W,78),hakaua:at(W,280),sencillos:shape(G,95)}]
 })
 const [,W,G]=E.find(([id])=>id==='Bv6')
 const a=shape(G,95),b=shape(G,92)
 assert.equal(a[1],a[0]+1);assert.equal(b[1],b[0]+1)
 const tierras=at(W,6),maitaki=at(W,47)
 const unos=pos(G,g=>g.includes(1)),dos=pos(G,g=>g.includes(2))
 assert.equal(unos.length+1,tierras.length)
 assert.equal(dos.length,maitaki.length)
 const ensayos=tierras.map(omitir=>{
  const h=tierras.filter(w=>w!==omitir)
  const z=unos.map((g,i)=>[g,h[i]]).concat(dos.map((g,i)=>[g,maitaki[i]])).sort((x,y)=>x[0]-y[0])
  const a=[[0,0],...z,[G.length+1,W.length+1]]
  const cabe=a.slice(1).every(([g,w],i)=>{
   const dg=g-a[i][0]-1,dw=w-a[i][1]-1
   return dw>=dg&&dw<=3*dg
  })
  return {omitir,z,cabe}
 })
 const viables=ensayos.filter(e=>e.cabe)
 assert.equal(viables.length,1)
 const z=viables[0].z
 const porPar=(p,n)=>{
  const [l,u]=z.filter(([g])=>g<p[0]).at(-1),[r,v]=z.find(([g])=>g>p[1])
  const opciones=[false,true].map(cero=>{
   const m=distribuir(l,r,u,v,cero)
   const cuenta=Object.create(null)
   for(const d of m){
    const k=p.map(g=>d[g].join('+')||'-').join('/')
    cuenta[k]=(cuenta[k]||0)+1
   }
   return {cero,total:m.length,conVoz:m.filter(d=>p.every(g=>d[g].length)).length,
    conObjetivo:m.filter(d=>p.some(g=>d[g].some(w=>seg(W,w).includes(n)))).length,
    unoPorSigno:m.filter(d=>p.every(g=>d[g].some(w=>seg(W,w).includes(n)))).length,cuenta:{...cuenta}}
  })
  return {p,l,r,u,v,n,opciones}
 }
 const bv6={ensayos,z,nuku:at(W,78),veveke:at(W,252),makere:at(W,183),hakaua:at(W,280),a:porPar(a,78),b:porPar(b,252)}
 const presencia=E.filter(([id])=>patrones.some(t=>t.id===id)).map(([id,V,S])=>({id,makere:at(V,183),hakaua:at(V,280),nuku:at(V,78),grupos:pos(S,g=>g.length===1&&[90,92,95].includes(g[0])).map(k=>[k,S[k-1][0]])}))
 return {bv6,voces,presencia}
}
const datos={hashM,patrones,matrices:M.map((e,i)=>({escritura:buscar(e),...oral(O[i])}))}
salida('dosParesB',datos)
