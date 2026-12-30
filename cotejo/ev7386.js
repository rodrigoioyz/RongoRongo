'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')


// B503. G en direccion del recitado. El limite G9 W10 procede de B207.
const medidas=(o)=>{
 const filas=capa(o),controles=[],izquierda=[]
 for(const {id,g,filas:f} of filas){
  const G=g.flatMap((a,i)=>a.join('.')==='755'?[i+1]:[])
  const W=f.flatMap((t,i)=>t.voz.includes(108)?[i+1]:[])
  const x=g.flatMap((v,i)=>v.join('.')==='20'?[i+1]:[])
  const y=f.filter(t=>t.voz.join('.')==='103.261.629').map(t=>t.W)
  if(y.length)izquierda.push({id,x,y})
  if(id==='Ev7'||!G.length)continue
  const centros=G.map(i=>1+Math.floor((i-.5)*f.length/g.length))
  const n=f.length
  const maximo=k=>{
   const w=W.map(i=>1+(i-1+k)%n).sort((a,b)=>a-b)
   let s=0,j=0
   for(const c of centros){
    while(j<w.length&&w[j]<c-2)j++
    if(j<w.length&&w[j]<=c+2){s++;j++}
   }
   return s
  }
  const giros=Array.from({length:n},(_,i)=>maximo(i))
  controles.push({id,G,W,centros,k:giros[0],media:giros.reduce((a,b)=>a+b,0)/n})
 }
 const {g,filas:f}=filas.find(t=>t.id==='Ev7')
 assert.equal(g[8].join('.'),'92')
 assert.equal(f[9].voz.join('.'),'3.674')
 const prueba=g.slice(4,9).map((a,i)=>({G:i+5,a,oral:f[i+5]}))
 const anclas=[0,2,4]
 assert.ok(anclas.every(i=>[[20,103],[755,108],[92,674]].some(([x,y])=>
  prueba[i].a.includes(x)&&prueba[i].oral.voz.includes(y))))
 const casos=[]
 // Cada uno de los 3 grupos admite cero, uno o dos segmentos. Se respeta el orden.
 for(let a=0;a<=2;a++)for(let b=0;b<=2;b++){
  const c=3-a-b
  if(c<0||c>2)continue
  const asignados=[f.slice(6,6+a),f.slice(6+a,6+a+b),f.slice(6+a+b,9)]
  casos.push({tamanos:[a,b,c],tara755:asignados[1].some(t=>t.voz.includes(108)),
   W386:asignados[2].map(t=>t.W),tagata386:asignados[2].some(t=>t.voz.includes(28))})
 }
 return {izquierda,controles,prueba,casos}
}
salida('ev7386',{hash,datos:O.map(medidas)})
