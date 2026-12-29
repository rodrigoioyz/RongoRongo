'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')
const meta=[1,11,13,15,50,101,105,164,165,110,200]
const tipos=['1','1+','+1','11','13','15','50','101','105','164','165','110','200']
const cat=(a,x)=>x!==1?String(x):a.length===1?'1':a[0]===1?'1+':'+1'
function medir(m,radio){
 const rec=Object.fromEntries(tipos.map(t=>[t,{n:0,solo:0,con:0,exactos:0,neutros:0,de:0,aportes:0,mayor:0,menor:0}]))
 const traza=[],reparto={},positivos=[],simples={}
 for(const {id,g,filas:f} of m){
  const pos=g.map((a,i)=>({G:i+1,a,p:1+Math.floor((i+.5)*f.length/g.length),xs:a.filter(x=>meta.includes(x))}))
  const porLinea=Object.fromEntries(tipos.map(t=>[t,[0,0]]))
  let n0=0,h0=0
  for(const r of f){
   const grupos=pos.filter(t=>Math.abs(t.p-r.lectura)<=radio)
   const xs=grupos.flatMap(t=>t.xs.map(x=>({G:t.G,x,tipo:cat(t.a,x)})))
   const dudosa=grupos.some(t=>!t.a.length||t.a.includes(0)||t.a.includes(999))
   const h=+r.voz.includes(6)
   const clase=dudosa?'laguna':xs.length>1?'varios':xs.length?'unico':'ninguno'
   reparto[clase]=(reparto[clase]||0)+h
   if(clase==='ninguno'){n0++;h0+=h}
   for(const tipo of new Set(xs.map(v=>v.tipo)))rec[tipo].n++
   if(clase==='unico'){
    const tipo=xs[0].tipo,t=rec[tipo]
    if(radio===1&&h&&['13','110','200'].includes(tipo))positivos.push({id,G:xs[0].G,a:g[xs[0].G-1].join('.'),W:r.W,voz:r.voz.join('.')})
    if(g[xs[0].G-1].length===1){
     const a=simples[tipo]??=[0,0,0]
     a[0]+=h;a[1]++;a[2]+=+(r.voz.join('.')==='3.6')
    }
    t.solo++;t.con+=h;t.exactos+=+(r.voz.join('.')==='3.6')
    porLinea[tipo][0]++;porLinea[tipo][1]+=h
   }
  }
  for(const [k,[n,v]] of Object.entries(porLinea)){
   if(!n||!n0)continue
   const r=rec[k]
   r.neutros+=v;r.de+=n;r.aportes+=n*h0/n0
   if(v*n0>h0*n)r.mayor++
   if(v*n0<h0*n)r.menor++
  }
  for(const t of pos)if(t.xs.some(x=>x===13||x===110)){
   const flanco=f.filter(r=>Math.abs(t.p-r.lectura)<=radio).map(r=>{
    const vecinos=pos.filter(b=>b.G!==t.G&&Math.abs(b.p-r.lectura)<=radio)
    const otros=vecinos.flatMap(v=>v.xs)
    return {W:r.W,voz:r.voz.join('.'),otros,laguna:vecinos.some(v=>v.a.includes(0)||v.a.includes(999))}
   })
   traza.push({id,G:t.G,a:t.a.join('.'),p:t.p,flanco})
  }
 }
 for(const t of Object.values(rec))t.aportes=+t.aportes.toFixed(5)
 assert.equal(Object.values(reparto).reduce((a,b)=>a+b,0),358)
 return {radio,reparto,rec,simples,positivos,traza:radio===1?traza:undefined}
}
salida('competidores',{hash,meta,datos:O.map(o=>[0,1,2].map(r=>medir(capa(o),r)))})
