'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')


// B516. Comparamos grupos enteros sin cambiar la segmentacion.
// El par mas corto de ventanas no debe tener grupos compartidos.
const leg=q=>q?.length>0&&q.every(x=>Number.isInteger(x)&&x>0&&x!==999)
const eq=(q,r)=>leg(q)&&leg(r)&&q.join('.')===r.join('.')
function comparar(lineas,ampliar=false){
 const peces=[],pares=[]
 for(const [id,g] of lineas)for(let i=0;i<g.length;i++){
  if(g[i].length!==1||!([700,710,711].includes(g[i][0])||(ampliar&&g[i][0]===-700)))continue
  peces.push([id,i+1,g[i][0]])
  for(let j=1;j<g.length;j++){
   // i es el grupo intercalado, j el primero de la derecha en la copia corta
   if(!(j<i-1||j>i+2))continue
   let a=0,b=0
   while(eq(g[i-1-a],g[j-1-a]))a++
   while(eq(g[i+1+b],g[j+b]))b++
   if(!a||!b)continue
   const hueco=j<i?i-j:j-i-1
   pares.push({id,G:i+1,antesDe:j+1,pez:g[i][0],izq:g.slice(i-a,i),der:g.slice(i+1,i+1+b),
    dosPorLado:a>=2&&b>=2&&hueco>=4})
  }
 }
 return {peces,pares}
}
function voz(o){
 const L=capa(o),intervalos=[]
 for(const {id,g,filas:f} of L){
  for(const n of [1,2,3]){
   const G=[],W=[]
   for(let i=0;i<g.length-n;i++)if(g[i].includes(631)&&g[i+n].includes(600))G.push({G:i+1,g:g.slice(i,i+n+1)})
   for(let i=0;i<f.length-n;i++)if(f[i].voz.includes(44)&&f[i+n].voz.includes(40))W.push(f.slice(i,i+n+1))
   if(G.length||W.length)intervalos.push({id,n,G,W})
  }
 }
 const triples=intervalos.filter(t=>t.n===3).map(({id,G,W})=>({
  id,G:G.filter(t=>t.g[2].includes(600)),W:W.filter(t=>t[2].voz.includes(40))
 })).filter(t=>t.G.length||t.W.length)
 return {oral:comparar(L.map(l=>[l.id,l.g])),intervalos,triples}
}
salida('insercion386',{hash,corpus:M.map(l=>comparar(l)),ampliado:comparar(M[0],true),conVoz:O.map(voz)})
