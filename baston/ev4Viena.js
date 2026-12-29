// B94. node baston/ev4Viena.js [--verificar]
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

function medir(e,d){
 const er=e.find(([l])=>l===(d?'Eb4':'Ev4'))[1],n=e.find(([l])=>l==='Na3')[1]
 const [,w,g]=O[d].find(([l])=>l==='Ev4')
 assert.deepEqual(g,er.slice().reverse())
 const fichas=g.map((u,i)=>({G:i+1,B:g.length-i,v:txt(u),W:1+Math.floor((2*i+1)*w.length/(2*g.length))}))
 const voces=w.flatMap((s,i)=>s.includes(200)?[i+1]:[])
 const candidatos=fichas.filter(f=>f.v==='280')
 const coberturas=[]
 for(const a of candidatos)for(const b of candidatos)if(a.G<b.G&&Math.abs(a.W-voces[0])<=2&&Math.abs(b.W-voces[1])<=2)coberturas.push([a.G,b.G])
 // Solo se usan los flancos de Keiti para localizar la secuencia. Las lagunas nunca son comodines.
 const flancos=[]
 for(const [l,h]of e){
  for(let i=0;i+7<h.length;i++){
   if(txt(h[i])!=='380.001'||txt(h[i+6])!=='380.001'||txt(h[i+7])!=='001')continue
   flancos.push({l,G:i+1,segmento:h.slice(i,i+8).map(txt)})
  }
 }
 const alinear=[]
 // Control exploratorio. Intervalos de 9 componentes entre dos 380 y dos voces kiore.
 // Se invierte también el interior de cada grupo de Ev4, como control de la orientación.
 const a=er.flat().reverse()
 for(let i=0;i+8<a.length;i++)if(a[i]===380&&a[i+8]===380){
  for(let k=0;k+8<w.length;k++)if(w[k].includes(635)&&w[k+8].includes(635)){
   const componentes=a.slice(i,i+9),ventana=w.slice(k,k+9)
   const donde=c=>componentes.flatMap((x,j)=>x===c?[j]:[])
   const aciertos=(u,v)=>donde(u).filter(j=>ventana[j].includes(v)).length
   alinear.push({inic:i+1,W:k+1,componentes,ventana,henua:[aciertos(1,6),donde(1).length],honu:[aciertos(280,200),donde(280).length],maitaki:[aciertos(2,47),donde(2).length]})
  }
 }
 // Segundo control. Se comparan los compuestos enteros por los extremos sin imponer
 // orden interior. Se exigen kiore y henua en cada extremo y 5 segmentos intermedios.
 const flanco=(w,k)=>[635,6].every(x=>w[k].includes(x)||w[k+1].includes(x))&&
    !w[k].every(x=>x!==635&&x!==6)&&!w[k+1].every(x=>x!==635&&x!==6)
 const extremos=[],limites=[]
 for(let i=0;i+6<g.length;i++){
  if(txt(g[i])==='380.001'&&txt(g[i+6])==='380.001')extremos.push({G:i+1,consecutivos:!g.slice(i+1,i+6).some(x=>txt(x)==='380.001'),s:g.slice(i,i+7).map(txt)})
 }
 for(let j=0;j+8<w.length;j++){
  if(flanco(w,j)&&flanco(w,j+7))limites.push({W:j+1,interioresHenua:[w[j+2],w[j+5]].map(t=>t.includes(6)),s:w.slice(j,j+9)})
 }
 return {extremos,limites,N:n.map(txt),E:er.slice(0,16).map(txt),flancos,orales:w.slice(37,46),nG:g.length,nW:w.length,fichas:fichas.filter(x=>x.B>=6&&x.B<=12),voces,coberturas,alinear}
}
emitir('ev4Viena.json',{sha256,D1:medir(M[0],0),D2:medir(M[1],1)})
