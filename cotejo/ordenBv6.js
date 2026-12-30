'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')
// B441. Repartir W8 a W31 usando exclusivamente referencias ajenas a henua y fenua.
// Se cuentan soluciones combinatorias. Ninguna recibe una probabilidad de lectura.
function analizar(o){
 const tabla=capa(o),b=tabla.find(l=>l.id==='Bv6'),{g,filas:f}=b
 const sitios=(l,p)=>l.flatMap((t,i)=>p(t)?[i+1]:[])
 const G=x=>sitios(g,a=>a.includes(x)),W=w=>sitios(f,t=>t.voz.includes(w))
 assert.deepEqual(G(2),[4,7,27,33]);assert.deepEqual(W(47),[4,8,31,39])
 assert.deepEqual(G(95),[12,13]);assert.deepEqual(W(78),[13,14])
 assert.deepEqual(G(700),[22]);assert.deepEqual(W(169),[25])
 assert.deepEqual(f.map(t=>t.W),f.map((_,i)=>i+1))
 const externas=tabla.filter(t=>t.id!==b.id)
 const referencias=[[2,47],[95,78],[700,169]].map(([x,w])=>{
  const grupo=t=>t.g.some(a=>a.includes(x)),voz=t=>t.filas.some(r=>r.voz.includes(w))
  return {x,w,G:G(x),W:W(w),otras:[externas.filter(grupo).length,externas.filter(voz).length,externas.filter(t=>grupo(t)&&voz(t)).length]}
 })
 const focos=[11,14,15,23]
 function prueba(nuku,ika,flexible,cero){
  const anclas=new Map([[7,8],[27,31]])
  if(nuku){anclas.set(12,13);anclas.set(13,14)}
  if(ika)anclas.set(22,25)
  const series=[],actual=[]
  function paso(j,k,usados){
   if(j===27){
    if(k===31&&usados===cero)series.push(actual.slice())
    return
   }
   if(k>31||k+(27-j)-(cero-usados)>31)return
   for(let n=0;n<=3;n++){
    if(!n&&(usados===cero||anclas.has(j)))continue
    const v=anclas.get(j)
    if(v!==undefined&&(flexible?!(k<=v&&v<k+n):k!==v||n!==1))continue
    const ws=Array.from({length:n},(_,i)=>k+i)
    if(focos.includes(j))actual.push(ws)
    paso(j+1,k+n,usados+Number(!n))
    if(focos.includes(j))actual.pop()
   }
  }
  paso(8,9,0)
  // Asignaciones completas, solo ahora se consultan las palabras de interes.
  const objetivo=[12,15,16,26]
  const cuenta=p=>series.filter(p).length
  const detalle=focos.map((G,i)=>{
   const listas={}
   for(const a of series){const k=a[i].join('.')||'-';listas[k]=(listas[k]||0)+1}
   return {G,W:objetivo[i],incluye:cuenta(a=>a[i].includes(objetivo[i])),solo:cuenta(a=>a[i].join('.')===String(objetivo[i])),listas}
  })
  return {nuku,ika,flexible,cero,n:series.length,detalle,
   par:cuenta(a=>a[0].includes(12)&&a[3].includes(26)),
   parSolo:cuenta(a=>a[0].join('.')==='12'&&a[3].join('.')==='26'),
   cuatro:cuenta(a=>a.every((v,i)=>v.includes(objetivo[i])))}
 }
 const contraste=[[1,1,0,0],[1,0,0,0],[0,1,0,0],[0,0,0,0],[1,1,1,0],[1,1,0,1],[1,1,1,1]].map(a=>prueba(...a))
 const otros=externas.filter(t=>t.filas.some(q=>q.voz.includes(344))||t.g.some(a=>a.includes(105))).map(t=>({id:t.id,G105:sitios(t.g,a=>a.includes(105)),W344:sitios(t.filas,q=>q.voz.includes(344))}))
 return {referencias,contraste,otros,grupos:g.slice(6,27),voz:f.slice(7,31)}
}
salida('ordenBv6',{hash,datos:O.map(analizar)})
