'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')


// B502. Intervalos sin usar ni el numero interior ni la palabra buscada.
// Las distancias entre las referencias se cuentan por cada canal.
const es=(a,b)=>a.join('.')===b
function ventanas(a,iz,der,longitudes){
 const out=[]
 for(let i=0;i<a.length;i++)if(iz(a[i]))
  for(const n of longitudes)if(a[i+n+1]&&der(a[i+n+1]))out.push([i,i+n+1])
 return out
}
function analizar(o){
 const lineas=capa(o)
 const reglas=[
  ['Aa8',a=>es(a,'25.9.5'),a=>es(a,'25.9.5'),a=>a.at(-1)===4,a=>a.at(-1)===4,[2],[2]],
  ['Er4',a=>es(a,'5'),a=>es(a,'8'),a=>es(a,'3.66.189'),a=>es(a,'3.174'),[2,3],[2]],
  ['Aa2',a=>es(a,'25'),a=>es(a,'280'),a=>a.at(-1)===163,a=>a.at(-1)===200,[4],[3]],
  ['Aa6',a=>a.includes(67),a=>a.includes(631),a=>a.at(-1)===157,a=>a.at(-1)===44,[2],[2]],
  ['Er3',a=>es(a,'63'),a=>es(a,'63'),a=>es(a,'3.87'),a=>es(a,'3.87'),[1],[1]]
 ]
 const res=reglas.map(([id,gi,gd,vi,vd,ng,nw])=>{
  const G=[],W=[],pares=[]
  for(const {id:k,g,filas:f} of lineas){
   const a=ventanas(g,gi,gd,ng),b=ventanas(f.map(t=>t.voz),vi,vd,nw)
   for(const [i,j] of a)G.push([k,i+1,j+1])
   for(const [i,j] of b)W.push([k,f[i].W,f[j].W])
   for(const [i,j] of a)for(const [u,v] of b)
    pares.push({k,G:i+1,grupos:g.slice(i,j+1),voz:f.slice(u,v+1)})
  }
  return {id,G,W,pares}
 })
 const frase=[]
 for(const {id,g,filas:f} of lineas)for(const [i,t] of f.entries()){
  if(!('.'+t.voz.join('.')+'.').includes('.28.70.27.'))continue
  const c=Math.floor((i+.5)*g.length/f.length)
  frase.push({id,...t,centro:c+1,ventana:g.slice(Math.max(0,c-2),c+3),
   G386:g.flatMap((a,j)=>a.includes(386)?[j+1]:[])})
 }
 const controles=[[25,163,'Aa2'],[280,200,'Aa2'],[67,157,'Aa6'],[631,44,'Aa6'],[5,66,'Er4'],[8,174,'Er4']].map(([x,y,omitir])=>{
  let n=0,aciertos=0,media=0
  for(const {id,g,filas:f} of lineas){
   if(id===omitir)continue
   const w=f.flatMap((t,i)=>t.voz.includes(y)?[i]:[])
   for(const [i,a] of g.entries())if(a.includes(x)){
    const c=Math.floor((i+.5)*f.length/g.length)
    n++
    for(let j=0;j<f.length;j++)if(w.some(p=>Math.abs(c-(p+j)%f.length)<=2)){
     if(!j)aciertos++
     media+=1/f.length
    }
   }
  }
  return {x,y,omitir,n,aciertos,media}
 })
 return {res,frase,controles}
}
salida('marcos386',{hash,datos:O.map(analizar)})
