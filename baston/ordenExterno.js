// B41. node baston/ordenExterno.js [--verificar]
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
 } else console.log(JSON.stringify(data,null,2))
}

const marcas=[430,48]
const vecino=g=>leg(g)&&!g.includes(76)
function tabla(v){
 const n=v.length, ok=v.filter(t=>t.s>0).length, mal=v.filter(t=>t.s<0).length
 return {n,ok,mal,empate:n-ok-mal}
}
function medir(ed,j){
 const salidas=[],prueba=[]
 const conocidas=j?['Gb3','Tb10']:['Gv3']
 const freq=new Map()
 const par=x=>freq.get(x)||[0,0]
 for(const [l,G] of ed)for(const [i,g] of G.entries()){
  if(!leg(g)||g[0]===76||!(g.length===1||g.length===2&&g[1]===76))continue
  if(!vecino(G[i-1])||!vecino(G[i+1]))continue
  const a=txt(G[i-1]),b=txt(G[i+1]),m=g.length===2
  const fila={l,i:i+1,x:txt(g),a,b,m}
  if(l[0]==='I'){
   if(!m||marcas.includes(g[0]))continue
   salidas.push(fila)
   for(const [k,z] of [a,b].entries()){
    const v=par(z)
    v[k]++
    freq.set(z,v)
   }
  }else prueba.push(fila)
 }
 function puntuar(t){
  const [ai,ad]=par(t.a),[bi,bd]=par(t.b)
  const s=Math.sign((bd+1)*(ai+1)-(ad+1)*(bi+1))
  return {...t,s,vistos:+!!(ai+ad)+ +!!(bi+bd)}
 }
 const externas=prueba.map(puntuar)
 const independientes=externas.filter(t=>!conocidas.includes(t.l))
 const grupo=v=>{
  const r=v.filter(t=>t.m)
  const c=v.filter(t=>!t.m)
  const tipos=new Set()
  const unicos=r.filter(t=>{
   const k=t.a+'|'+t.b
   if(tipos.has(k))return false
   tipos.add(k)
   return true
  })
  const comparable=c.filter(t=>r.some(w=>w.l===t.l&&w.x.split('.')[0]===t.x))
  return {con:tabla(r),ambosVistos:tabla(r.filter(t=>t.vistos===2)),porPar:tabla(unicos),
   sin:tabla(c),sinMismaLineaYBase:tabla(comparable)}
 }
 const porLinea=Object.fromEntries([...new Set(independientes.filter(t=>t.m).map(t=>t.l))].map(l=>[l,grupo(independientes.filter(t=>t.l===l)).con]))
 // Sensibilidad posterior. Las tres discrepancias de B20 se expresan
 // aquí por el centro (su tabla numera el grupo anterior). T5 se revisó aparte.
 const fuera=['Tb8#12','Tb8#14','Tb6#3']
 const literal=['Tb9#6','Tb7#8','Tb6#12','Tb6#15','Tb4#3']
 const material=independientes.filter(t=>t.l[0]==='T'&&t.m&&!fuera.includes(t.l+'#'+t.i))
 const controles={basesT:tabla(material),literalT:tabla(material.filter(t=>literal.includes(t.l+'#'+t.i))),
  sin530T:tabla(material.filter(t=>t.b!=='530')),
  sinGv6:tabla(independientes.filter(t=>t.l[0]==='G'&&t.l!==(j?'Gb6':'Gv6')&&t.m))}
 const referencia=['006.074','070'].map(x=>[x,par(x)])
 const foco=externas.filter(t=>t.m&&t.a==='006.074'&&t.b==='070')
 return {controles,nI:salidas.length,referencia,foco,conocidas,todas:grupo(externas),resto:grupo(independientes),
  G:grupo(independientes.filter(t=>t.l[0]==='G')),T:grupo(independientes.filter(t=>t.l[0]==='T')),
  otras:grupo(independientes.filter(t=>!'GT'.includes(t.l[0]))),porLinea,
  vecinosI:Object.fromEntries(freq),marcadas:externas.filter(t=>t.m)}
}
const [D1,D2]=M.map(medir)
emitir('ordenExterno.json',{sha256,D1,D2})
