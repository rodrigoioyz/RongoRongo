// B197–B199. node baston/vozFlancos.js [--verificar]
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
const palabras={183:'makere',674:'takaure',729:'koka',37:'pepe',252:'veveke'}
const familia=Object.keys(palabras).map(Number)
function loc(W,nums){return pos(W,w=>w.some(n=>nums.includes(n)))}
function probar(E){
 const censo=E.flatMap(([id,W,G])=>{
  const signos=pos(G,g=>g.length===1&&[90,92,95].includes(g[0]))
  const voces=loc(W,familia)
  if(!voces.length&&!signos.length)return []
  return [{id,signos:signos.map(g=>[g,G[g-1][0]]),voces:voces.map(w=>[w,W[w-1].filter(n=>familia.includes(n))])}]
 })
 const linea=id=>E.find(t=>t[0]===id)
 const [,B,b]=linea('Br7'),[,K,k]=linea('Ev7')
 const sol=(G,n)=>pos(G,g=>g.length===1&&g[0]===n)
 const voz=(W,n)=>pos(W,t=>t.includes(n))
 const producto=a=>a.reduce((xs,v)=>xs.flatMap(x=>v.map(y=>[...x,y])),[[]])
 // Se permiten TODOS los lugares de cada voz. Solo los modelos rígidos imponen distancia exacta.
 function extremos(G,W,iz,de,centro){
  const alternativas=producto([iz[0],voz(W,iz[1]),de[0],voz(W,de[1])])
    .filter(([i,a,j,b])=>i<centro&&centro<j&&a<b)
    .map(([i,a,j,b])=>({i,a,j,b,delta:(b-a)-(j-i),desdeIz:a+centro-i,desdeDe:b+centro-j}))
  const exactas=alternativas.filter(t=>!t.delta)
  const variacion=alternativas.filter(t=>Math.abs(t.delta)<=1)
  const citas=exactas.map(({i,a,j,b})=>{
   const g=centro-i-1,w=a+1+g
   const saltos=[]
   for(let u=i+1;u<j;u++)for(let v=a+1;v<b;v++){
    const orales=Array.from({length:b-a-1},(_,r)=>a+r+1).filter(x=>x!==v)
    saltos.push(u===centro?0:orales[g-(u<centro?1:0)])
   }
   return {i,a,j,b,centro,w,segmento:W[w-1],vecinos:[W[w-2],W[w]],salto:Object.fromEntries([...new Set(saltos)].sort((p,q)=>p-q).map(n=>[n,saltos.filter(x=>x===n).length]))}
  })
  return {alternativas,variacion,citas}
 }
 const keiti=extremos(k,K,[sol(k,755),108],[pos(k,g=>g.at(-1)===9),4],10)
 const br=extremos(b,B,[sol(b,381),28],[sol(b,80),184],sol(b,92)[0])
 const soles=sol(b,8).slice(-3)
 const solar=producto(soles.map(()=>voz(B,174))).filter(a=>a.every((w,i)=>w-soles[i]===a[0]-soles[0]))
 const medio=soles[0]+1
 assert.equal(soles[1],medio+1)
 const brFinal=extremos(b,B,[[soles[0]],174],[[soles[1]],174],medio)
 const controles=solar.map(a=>({soles,a,w:a[0]+1,grupo:b[medio-1],wCentro:B[a[0]],henua:sol(b,1).filter(g=>g>medio&&g<soles[2]).map(g=>[g,g+a[0]-soles[0],B[g+a[0]-soles[0]-1].includes(6)])}))
 // B198. Omitir sucesivamente cada candidato oral. Comparar distancias, sin premiar ningún término.
 const g=sol(k,92),w=loc(K,familia)
 assert.equal(w.length,g.length+1)
 const saltos=w.map((omitir,i)=>{
   const d=w.filter(v=>v!==omitir).map((v,j)=>v-g[j])
   const coste=d.slice(1).reduce((r,x,j)=>r+Math.abs(x-d[j]),0)
   return {omitir,codigo:K[omitir-1].filter(n=>familia.includes(n)),d,coste}
 })
 // Incluir un noveno lugar gráfico cualquiera; las ocho posiciones de 092 se mantienen.
 const insertar=pos(k,t=>true).filter(u=>!g.includes(u)).map(u=>{
  const z=[...g,u].sort((a,b)=>a-b),d=w.map((v,j)=>v-z[j])
  return {u,grupo:k[u-1],coste:d.slice(1).reduce((r,x,j)=>r+Math.abs(x-d[j]),0),d}
 })
 const figuras={g,w,saltos,insertar}
 return {censo,keiti,br,brFinal,controles,figuras}
}
salida('vozFlancos',{hashM,palabras,matrices:O.map(probar)})
