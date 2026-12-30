'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')

const T=JSON.parse(require('./base.js').leer('tablets.json'))
const igual=(x,p)=>x.join('.')===p
const cod=(w,p)=>w.slice(-p.split('.').length).join('.')===p
const pruebas=[['53','227.82'],['7','194'],['25.9.5','4']]
function medir(o){
 const l=capa(o)
 const fuera=pruebas.map(([a,b])=>{
  let grupos=0,contactos=0,esp=0
  const casos=[]
  for(const {id,g,filas:f} of l){
   if(id==='Aa8')continue
   const W=f.flatMap((t,i)=>cod(t.voz,b)?[i]:[])
   const G=g.flatMap((v,i)=>igual(v,a)?[i]:[])
   if(!G.length)continue
   const c=G.map(i=>Math.floor((i+.5)*f.length/g.length))
   const total=s=>c.filter(j=>W.some(w=>Math.abs((j+s)%f.length-w)<=2)).length
   grupos+=G.length;contactos+=total(0)
   esp+=f.reduce((n,_,s)=>n+total(s),0)/f.length
   if(W.length)casos.push({id,G:G.map(i=>i+1),W:W.map(i=>f[i].W),k:total(0)})
  }
  return {a,b,grupos,contactos,esp,casos}
 })
 const {g,filas:f}=l.find(t=>t.id==='Aa8')
 assert.deepEqual(g.slice(10,17).map(a=>a.join('.')),['53','730','7','56','25.9.5','10.710','53'])
 assert.deepEqual(f.slice(12,20).map(t=>t.W),[13,14,15,16,17,18,19,20])
 const anclas=[[11,13,0],[13,15,1],[15,18,2],[17,20,0]]
 for(const [i,j,k] of anclas)assert.ok(igual(g[i-1],pruebas[k][0])&&cod(f[j-1].voz,pruebas[k][1]))
 function soluciones(omitir,cero){
  const r=[]
  function paso(i,w,asig){
   if(i===18){if(w===21)r.push(asig);return}
   for(let n=cero?0:1;n<=2;n++){
    if(w+n>21)continue
    const u=Array.from({length:n},(_,a)=>a+w)
    if(anclas.some(([k,j])=>k!==omitir&&k===i&&!u.includes(j)))continue
    paso(i+1,w+n,asig.concat([u]))
   }
  }
  paso(11,13,[])
  const cuenta=(G,W)=>r.filter(a=>a[G-11].includes(W)).length
  return {omitir,cero,n:r.length,g12ika:cuenta(12,14),g16ika:cuenta(16,14),g16kahi:cuenta(16,19),g16solo:r.filter(a=>igual(a[5],'19')).length}
 }
 return {fuera,anclas,fragmento:f.slice(12,20),ajustes:[false,true].flatMap(z=>[0,11,13,15,17].map(k=>soluciones(k,z)))}
}
salida('aa8Ika',{hash,variantes:T.A.Aa8.split('-').slice(10,17),datos:O.map(medir)})
