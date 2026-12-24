'use strict'
// R214–R216. Cálculo independiente, sin paquetes ni funciones de los adjuntos.
// Se aprende en A, B y C. Solo se puntúa E. Los grupos vacíos conservan su lugar.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const fuente=fs.readFileSync(path.join(__dirname,'../experimentos/Viento_lluvia.js'),'utf8')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(fuente.match(/[\w+/=]{500,}/)[0],'base64')))
const suma=a=>a.reduce((s,x)=>s+x,0), media=a=>suma(a)/a.length
const red=(x,k=6)=>Number(x.toFixed(k))
const serie=(n,f)=>Array.from({length:n},(_,i)=>f(i))
function aprender(lineas){
 assert.equal(lineas.length,66)
 assert(lineas.every(([l])=>'ABC'.includes(l[0])))
 const instancias=[],fondo=new Map()
 for(const [,W,G] of lineas){
  const pos=G.flatMap((g,k)=>g.map(c=>[c,(k+.5)/G.length]))
  W.forEach((s,j)=>{
   const p=(j+.5)/W.length
   const candidatos=pos.filter(([,q])=>Math.abs(q-p)*W.length<5)
    .map(([c,q])=>[c,Math.exp(-.5*((q-p)*W.length/2)**2)])
   for(const w of s){
    instancias.push([w,candidatos])
    fondo.set(w,(fondo.get(w)||0)+1)
   }
  })
 }
 let tabla
 for(let paso=0;paso<8;paso++){
  const t=new Map()
  for(const [w,C] of instancias){
   const a=C.map(([c,v])=>v*(tabla?(tabla.get(c)?.get(w)||0):1))
   const z=suma(a)
   if(!z)continue
   C.forEach(([c],i)=>{
    if(!t.has(c))t.set(c,new Map())
    const b=t.get(c)
    b.set(w,(b.get(w)||0)+a[i]/z)
   })
  }
  for(const b of t.values()){
   const total=suma([...b.values()])
   for(const [w,x] of b)b.set(w,x/total)
  }
  tabla=t
 }
 return (C,w)=>{
  const b=fondo.has(w)?fondo.get(w)/instancias.length:2e-5
  return Math.log(media(C.map(c=>tabla.has(c) ? .7*(tabla.get(c).get(w)||0)+.3*b : b))/b)
 }
}
function preparar(d){
 const L=O[d].map(([l,w,g])=>[l,w,g.map(x=>x.map(Math.abs).filter(Boolean))])
 const razon=aprender(L.filter(([l])=>l[0]!=='E'))
 const E=L.filter(([l])=>l[0]==='E')
 assert.equal(E.length,17)
 for(const [l,,g] of E){
  const ref=d?l.replace('Er','Ea').replace('Ev','Eb'):l
  const natural=M[d].find(([x])=>x===ref)[1].map(v=>v.map(Math.abs).filter(Boolean))
  assert.deepEqual(g,l[1]==='v'?natural.reverse():natural)
 }
 function puntuar(W,G,control=false){
  const m=W.length,n=G.length,todos=G.flat(),total=W.flat().length
  const trazas=Array(m).fill(0)
  W.forEach((_,i)=>{
   const p=(i+.5)/m
   const v=G.flatMap((g,j)=>Math.abs((j+.5)/n-p)*n<=2.5?g:[])
   const cerca=v.length?v:todos
   const aporte=s=>suma(s.map(w=>razon(cerca,w)))
   trazas[0]+=aporte(W[i])
   if(control)for(let k=4;k<=m-4;k++)trazas[k]+=aporte(W[(i+k)%m])
  })
  return {s:trazas[0],n:total,local:control?(trazas[0]-media(trazas.slice(4,m-3)))/total:null}
 }
 const [[,w1,g1],[,w2,g2]]=E.filter(([l])=>l==='Ev1'||l==='Ev2')
 function par(a,b,control=false){
  const u=puntuar(w1,a,control),v=puntuar(w2,b,control)
  return {valor:(u.s+v.s)/(u.n+v.n),local:[u.local,v.local]}
 }
 const bloque=g1.slice(0,6).reverse(), resto=g1.slice(6), final=g2.concat(bloque)
 const pruebas=[]
 for(const sentido of ['escritura','inverso'])for(let k=sentido==='escritura'?0:1;k<=15;k++){
  const z=g1.slice(0,k)
  if(sentido==='escritura')z.reverse()
  const q=par(g1.slice(k),g2.concat(z),true)
  pruebas.push({sentido,signos:k,puntaje:red(q.valor,4),local:q.local.map(x=>red(x,3))})
 }
 pruebas.sort((a,b)=>b.puntaje-a.puntaje)
 const caras={}
 for(const cara of ['Er','Ev','EvCorregida']){
  const l=E.filter(([x])=>x.startsWith(cara.slice(0,2))).map(([l,w,g])=>{
   const grupos=cara!=='EvCorregida'?g:l==='Ev1'?resto:l==='Ev2'?final:g
   return {l,...puntuar(w,grupos,true)}
  })
  caras[cara]={media:red(media(l.map(x=>x.local))),ponderada:red(suma(l.map(x=>x.n*x.local))/suma(l.map(x=>x.n))),
   lineas:l.map(x=>[x.l,red(x.local)])}
 }
 const fijo=par(resto,final).valor
 const valores=k=>par(g1.slice(k),g2.concat(g1.slice(0,k).reverse())).valor
 // En el orden oral de la matriz, origen 0 equivale al final escrito de Ev1.
 function rejilla(k,invertir,vacio=false){
  const a=[]
  for(let i=0;i<=g1.length-k;i++){
   const u=puntuar(w1,g1.slice(0,i).concat(g1.slice(i+k)))
   const b=vacio?serie(k,()=>[]):g1.slice(i,i+k)
   if(invertir)b.reverse()
   for(let j=0;j<=g2.length;j++){
    const v=puntuar(w2,g2.slice(0,j).concat(b,g2.slice(j)))
    a.push({i,j,s:(u.s+v.s)/(u.n+v.n)})
   }
  }
  const propio=a[g2.length].s
  const mejores=a.sort((x,y)=>y.s-x.s)
  return {k,n:a.length,propio:red(propio),rango:1+a.filter(x=>x.s>propio+1e-10).length,
   igualOMejor:a.filter(x=>x.s>=propio-1e-10).length,
   maximos:mejores.slice(0,3).map(({i,j,s})=>[i,j,red(s)])}
 }
 const ordenes=[]
 function permuta(prefix,r){
  if(!r.length){ordenes.push(par(resto,g2.concat(prefix)).valor);return}
  const usados=new Set()
  for(const [k,x] of r.entries()){
   if(usados.has(String(x)))continue
   usados.add(String(x))
   permuta([...prefix,x],r.filter((_,j)=>j!==k))
  }
 }
 permuta([],bloque)
 const origenes=serie(g1.length-5,k=>par(g1.slice(0,k).concat(g1.slice(k+6)),g2.concat(g1.slice(k,k+6).reverse())).valor)
 const destinos=serie(g2.length+1,k=>par(resto,g2.slice(0,k).concat(bloque,g2.slice(k))).valor)
 const resumen=a=>({n:a.length,igualOMejor:a.filter(x=>x>=fijo-1e-10).length,
  mejor:red(Math.max(...a)),media:red(media(a)),minimo:red(Math.min(...a))})
 const posiciones=a=>({...resumen(a),maximoEn:a.indexOf(Math.max(...a)),puntos:a.map(x=>red(x))})
 const ocultar=ids=>par(resto,g2.concat(bloque.map(g=>g.filter(c=>!ids.includes(c))))).valor
 const v0=valores(0)
 // Comparar los siete pares consecutivos de la misma cara con la operación fija.
 const ev=E.filter(([l])=>l.startsWith('Ev'))
 const pares=ev.slice(1).map(([l,w,g],i)=>{
  const [ant,u,h]=ev[i]
  assert.equal(l,'Ev'+(i+2))
  const total=w.flat().length+u.flat().length
  const s=(a,b)=>(puntuar(u,a).s+puntuar(w,b).s)/total
  const base=s(h,g),movido=s(h.slice(6),g.concat(h.slice(0,6).reverse()))
  return {lineas:[ant,l],base:red(base),movido:red(movido),cambio:red(movido-base)}
 })
 return {edicion:'D'+(d+1),bloque_escritura:O[d].find(x=>x[0]==='Ev1')[2].slice(0,6).reverse(),pruebas,caras,
  controles:{base:red(v0),seis:red(fijo),ordenes:resumen(ordenes),origenes:posiciones(origenes),destinos:posiciones(destinos),
   escritura:rejilla(6,true),inverso:rejilla(6,false),sinContenido:rejilla(6,true,true),pares,
   vacios:red(par(resto,g2.concat(bloque.map(()=>[]))).valor),sinAnclas:red(ocultar([9,50,5])),
   signosGuy:red(par(resto,g2.concat([[254],[9],[4,64],[50],[1],[5,37]])).valor),
   pendientes:[9,50,5].map(c=>[c,red(ocultar([c]))]),mejoresQueBase:ordenes.filter(x=>x>v0).length}}
}
function calcular(){return [0,1].map(preparar)}
function comprobar(x){
 for(const [i,d] of x.entries()){
  assert.equal(d.pruebas.length,31)
  assert.equal(d.pruebas.find(z=>z.signos===0).puntaje,[-.1228,.0168][i])
  assert.equal(d.pruebas.find(z=>z.sentido==='escritura'&&z.signos===6).puntaje,[.2441,.1185][i])
  assert.equal(d.controles.ordenes.n,360)
  const c=d.controles
  assert.equal(c.mejoresQueBase,360)
  assert.equal(c.ordenes.igualOMejor,[48,134][i])
  assert.equal(c.escritura.n,[1140,1015][i])
  assert.equal(c.escritura.igualOMejor,1)
  assert.equal(c.escritura.rango,1)
  assert.equal(c.pares[0].movido,c.seis)
  assert.equal(c.pares[0].base,c.base)
 }
}
if(require.main===module){
 const x=calcular()
 comprobar(x)
 if(process.argv[2]){
  const ref=JSON.parse(fs.readFileSync(process.argv[2],'utf8'))
  for(const {edicion,bloque_escritura,pruebas} of x)assert.deepEqual({bloque_escritura,pruebas},ref[edicion])
 }
 console.log(JSON.stringify(x,null,2))
}
module.exports={calcular,comprobar}
