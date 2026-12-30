'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')
// B434. Dentro de cada linea se intercambian solo las etiquetas simples.
// La asignacion de una W a un centro precede a la consulta del texto.
const vars=['henua','teHenua','kiTeHenua','despues']
const ambos=a=>[1,11].every(x=>a.some(t=>t.x===x))
function reunir(o,radio){
 const lineas=[]
 for(const {id,filas,g}of capa(o)){
  const centros=g.flatMap((a,i)=>a.length===1&&[1,11].includes(a[0])?
   [{G:i+1,x:a[0],p:1+Math.floor((i+.5)*filas.length/g.length),W:[]}]:[])
  if(!ambos(centros))continue
  const empates=[]
  for(const f of filas){
   const dist=t=>Math.abs(t.p-f.lectura)
   const d=Math.min(...centros.map(dist))
   if(d>radio)continue
   const lista=centros.filter(t=>dist(t)===d)
   if(lista.length>1){empates.push(f);continue}
   lista[0].W.push(f)
  }
  for(const t of centros){
   const v=t.W.map(f=>f.voz).filter(u=>u.includes(6))
   t.henua=v.length>0
   t.teHenua=v.some(u=>u.join('.')==='3.6')
   t.kiTeHenua=v.some(u=>u.slice(-3).join('.')==='5.3.6')
   t.despues=v.some(u=>u.indexOf(6)<u.length-1)
  }
  assert.equal(new Set(centros.flatMap(t=>t.W.map(f=>f.W))).size,centros.reduce((n,t)=>n+t.W.length,0))
  lineas.push({id,centros,empates})
 }
 return lineas
}
function comb(n,k){
 if(k<0||k>n)return 0
 let r=1
 for(let j=1;j<=k;j++)r=r*(n-j+1)/j
 return r
}
function evaluar(lineas,v){
 const estratos=[],total=[0,0,0,0]
 let prob=[1],media=0
 for(const {id,centros}of lineas){
  const c=centros.filter(t=>t.W.length&&(v==='henua'||t.henua))
  if(!ambos(c))continue
  const n=c.length,m=c.filter(t=>t.x===11).length,k=c.filter(t=>t[v]).length
  const a=c.filter(t=>t.x===11&&t[v]).length
  const cuenta=[a,m,k-a,n-m]
  cuenta.forEach((q,i)=>total[i]+=q)
  estratos.push({id,cuenta})
  const p=Array(prob.length+m).fill(0)
  for(let i=0;i<=m;i++)for(const [j,t]of prob.entries())p[j+i]+=t*comb(k,i)*comb(n-k,m-i)/comb(n,m)
  prob=p
  media+=m*k/n
 }
 assert.ok(Math.abs(prob.reduce((a,b)=>a+b)-1)<1e-9)
 const bilateral=prob.reduce((s,p,i)=>s+(Math.abs(i-media)+1e-10>=Math.abs(total[0]-media)?p:0),0)
 return {v,total,estratos,media,prob,bilateral:prob.filter(p=>p>0).length>1?Math.min(1,bilateral):null}
}
function medir(o,radio){
 const lineas=reunir(o,radio)
 const resumen=vars.map(v=>evaluar(lineas,v))
 const sin=Object.fromEntries([...new Set(lineas.map(l=>l.id[0]))].map(p=>[p,vars.map(v=>evaluar(lineas.filter(l=>l.id[0]!==p),v).total)]))
 return {radio,lineas,resumen,sin}
}
salida('vozOnce',{hash,orden:['si11','n11','si1','n1'],datos:O.map(o=>[1,0].map(r=>medir(o,r)))})
