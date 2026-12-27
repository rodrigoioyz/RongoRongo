// B51. node baston/competencia.js [--verificar]
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const src = fs.readFileSync(path.resolve(__dirname,'../experimentos/Viento_lluvia.js'),'utf8').replace(/\r\n/g,'\n')
const sha256 = require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(sha256,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O] = JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const leg = g => Boolean(g?.length) && g.every(x=>Number.isInteger(x) && x>0 && x!==999)
const txt=g=>g?.map(x=>String(x).padStart(3,'0')).join('.')||'_'
function emitir(file,data){
 if(process.argv.includes('--verificar')){
  assert.deepEqual(JSON.parse(JSON.stringify(data)),JSON.parse(fs.readFileSync(path.join(__dirname,file),'utf8')))
  console.log('OK',file)
 } else console.log(JSON.stringify(data))
}

const dic=JSON.parse(fs.readFileSync(path.resolve(__dirname,'../experimentos/Diccionario_HPQ.js'),'utf8').match(/const dic=(\{[^\n]+\})/)[1])
assert.deepEqual([40,44,330,273,427,174,227,178].map(k=>dic[k]),['manu','moa','mauga','heke','hetuu','raa','ua','kava'])
const aves=[40,44],montes=[330,273],meta=[430,48,47],otras=[400,600,630,97,134]
const tiene=(g,A)=>g.some(x=>A.includes(x))
const fuera=['Br1','Br2','Ab4','Ca9','Ca10','Ca11','Ca12']
function ventanas(ed){
 let ocho=[],hetuu=[],ambos=[],escrito=[],oral=[]
 for(const [l,W,G] of ed){
   for(let i=0;i+2<G.length;i++)
     if(txt(G[i])==='008'&&txt(G[i+2])==='008'&&leg(G[i+1])&&G[i+1].length===1)
       ocho.push([l,i+1,txt(G[i+1])])
   for(let i=0;i+2<W.length;i++){
     if(W[i].includes(427)&&W[i+2].includes(427))hetuu.push([l,i+1,W[i+1]])
     if(tiene(W[i],[427,174])&&tiene(W[i+2],[427,174]))ambos.push([l,i+1,W.slice(i,i+3)])
   }
   for(let i=0;i+1<G.length;i++){
     const par=G.slice(i,i+2).map(txt)
     if(par.includes('047')&&tiene(par,['430','048']))escrito.push([l,i+1,par])
   }
   for(let i=0;i+1<W.length;i++)
     if((tiene(W[i],aves)&&tiene(W[i+1],montes))||(tiene(W[i],montes)&&tiene(W[i+1],aves)))
       oral.push([l,i+1,W.slice(i,i+2)])
 }
 return {ocho,hetuu,ambos,escrito,oral}
}
// Las palabras no determinan el emparejamiento. Primero se maximiza la
// cobertura y se minimiza la distancia. Luego se recogen extremos por celda.
const claves=meta.flatMap(x=>['n','ave','monte','manu','moa','mauga','heke'].map(t=>x+'_'+t))
const vacio=()=>claves.map(()=>0)
function indicadores(g,w){
  return claves.map(k=>{
    let [x,t]=k.split('_')
    return +(g===+x && (t==='n'||!!w&&tiene(w,({ave:aves,monte:montes,manu:[40],moa:[44],mauga:[330],heke:[273]})[t])))
  })
}
const suma=(v,w)=>v.map((a,i)=>a+w[i])
function analizar([l,W,G],amplio){
 const bases=amplio?[...meta,...otras]:meta
 const A=[],B=[]
 G.forEach((g,i)=>{
  if(!leg(g)||!tiene(g,bases)||!amplio&&g.length!==1)return
  // Una unidad por grupo. Si contiene varios candidatos compite, pero no se acredita a un componente concreto.
  const signos=[...new Set(g.filter(n=>bases.includes(n)))]
  const tipo=signos.length===1?signos[0]:-1
  A.push([i+1,Math.floor((i+0.5)*W.length/G.length)+1,tipo,txt(g)])
 })
 W.forEach((w,j)=>{
   const voces=w.filter(x=>aves.includes(x)||montes.includes(x))
   if(voces.length)B.push([j+1,voces])
 })
 const cache=new Map()
 function dp(i,j){
   if(i===A.length||j===B.length)return {n:0,d:0,min:vacio(),max:vacio()}
   const k=i+':'+j
   if(cache.has(k))return cache.get(k)
   const t=[dp(i+1,j),dp(i,j+1)]
   const d=Math.abs(A[i][1]-B[j][0])
   if(d<=2){
      const z=dp(i+1,j+1),v=indicadores(A[i][2],B[j][1])
      t.push({n:z.n+1,d:z.d+d,min:suma(z.min,v),max:suma(z.max,v)})
   }
   t.sort((a,b)=>b.n-a.n||a.d-b.d)
   const {n,d:dist}=t[0],opt=t.filter(x=>x.n===n&&x.d===dist)
   const r={n,d:dist,min:claves.map((_,m)=>Math.min(...opt.map(z=>z.min[m]))),max:claves.map((_,m)=>Math.max(...opt.map(z=>z.max[m])))}
   cache.set(k,r)
   return r
 }
 const r=dp(0,0)
 const total=meta.map(x=>A.filter(a=>a[2]===x).length)
 const pares=Object.fromEntries(claves.map((k,m)=>[k,[r.min[m],r.max[m]]]).filter(([,v])=>v[1]))
 return {l,A,B,total,pares}
}
function tabla(a){
 const filas=a.filter(r=>r.total.some(Boolean))
 const total=filas.reduce((v,r)=>suma(v,r.total),[0,0,0])
 const celdas=Object.fromEntries(claves.map(k=>[k,filas.reduce((v,r)=>suma(v,r.pares[k]||[0,0]),[0,0])]))
 const mixtos=filas.flatMap(r=>r.B.filter(([,v])=>v.length>1).map(t=>[r.l,...t]))
 return {total,celdas,mixtos}
}
function medir(ed){
 let out={...ventanas(ed)}
 for(const modo of ['simples','amplio']){
   const a=ed.map(r=>analizar(r,modo==='amplio')).filter(r=>r.total.some(Boolean))
   out[modo]={completa:tabla(a),recorte:tabla(a.filter(x=>!fuera.includes(x.l))),filas:a}
 }
 out.ligados=ed.flatMap(([l,W,G])=>G.flatMap((g,i)=>['048.076','430.076'].includes(txt(g))?[[l,i+1,txt(g)]]:[]))
 return out
}
const [D1,D2]=O.map(medir)
emitir('competencia.json',{sha256,meta,otras,fuera,D1,D2})
