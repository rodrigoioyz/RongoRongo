'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')
// B461. Fronteras de W y orden de las voces. No emparejar G y W.
function estudiar(o){
 const lineas=capa(o),piri=[],maitaki=[],pares=[]
 for(const {id,g,filas:f} of lineas){
  const v=f.map(t=>t.voz),anota=(i,c)=>({id,W:f[i].W,c,voz:v[i],antes:v[i-1]??[],despues:v[i+1]??[],dos:v[i+2]??[]})
  v.forEach((a,i)=>{
   for(const c of a)if([370,390,411].includes(c))piri.push({...anota(i,c),linea002:g.some(x=>x.includes(2)),linea47:v.some(x=>x.includes(47))})
   if(a.includes(47)){
    maitaki.push(anota(i,47))
    if(v[i+2]?.includes(47))pares.push({id,W:f[i].W,medio:v[i+1]})
   }
  })
 }
 const porForma=[390,370,411].map(c=>{
  const l=piri.filter(t=>t.c===c),n=f=>l.filter(f).length
  return {c,n:l.length,mismo:n(t=>t.voz.includes(47)),antes:n(t=>t.antes.includes(47)),despues:n(t=>t.despues.includes(47)),dos:n(t=>t.dos.includes(47)),henua47:n(t=>t.despues.includes(6)&&t.dos.includes(47)),sin47:n(t=>!t.linea47),sin002:n(t=>!t.linea002)}
 })
 const henuaM=maitaki.filter(t=>t.antes.includes(6)),mh=maitaki.filter(t=>t.despues.includes(6))
 return {porForma,piri,segmentos47:maitaki.length,solo:maitaki.filter(t=>t.voz.join('.')==='47').length,te:maitaki.filter(t=>t.voz.join('.')==='3.47').length,henuaM,mh,pares}
}
salida('vozCierre',{hash,datos:O.map(estudiar)})
