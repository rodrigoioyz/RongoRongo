'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')
// B444. Cada linea conserva la correlacion entre todas sus palabras.
// Se invierte el signo del vector de diferencias completo por linea.
function estudiar(o,radio,simple){
 const lineas=[]
 for(const {id,g,filas}of capa(o)){
  const candidatos=g.flatMap((a,i)=>{
   if(a.includes(0)||a.includes(999)||(simple&&a.length!==1)||a.includes(1)===a.includes(11))return []
   return [{G:i+1,x:a.includes(11)?11:1,p:1+Math.floor((i+.5)*filas.length/g.length),W:[],voz:[]}]
  })
  if(![1,11].every(x=>candidatos.some(t=>t.x===x)))continue
  for(const f of filas){
   const d=t=>Math.abs(f.lectura-t.p),m=Math.min(...candidatos.map(d))
   if(m>radio)continue
   const a=candidatos.filter(t=>d(t)===m)
   if(a.length!==1)continue
   a[0].W.push(f.W)
   a[0].voz=[...new Set(a[0].voz.concat(f.voz).filter(w=>w!==0))]
  }
  const centros=candidatos.filter(t=>t.W.length)
  if(![1,11].every(x=>centros.some(t=>t.x===x)))continue
  lineas.push({id,centros})
 }
 const V=[...new Set(lineas.flatMap(l=>l.centros.flatMap(t=>t.voz)))].sort((a,b)=>a-b)
 const palabras=V.map(w=>{
  const delta=lineas.map(l=>{
   function prop(x){
    const c=l.centros.filter(t=>t.x===x)
    return c.filter(t=>t.voz.includes(w)).length/c.length
   }
   return prop(11)-prop(1)
  })
  const suma=delta.reduce((a,b)=>a+b,0)
  const piezas=Object.fromEntries([...'ABCE'].map(p=>[p,delta.reduce((n,d,i)=>n+(lineas[i].id[0]===p?d:0),0)]))
  const sin=Object.fromEntries(Object.entries(piezas).map(([k,d])=>[k,suma-d]))
  return {w,suma,delta,piezas,sin}
 })
 const n=lineas.length
 assert.ok(n>0&&n<20)
 const maximos=[]
 for(let m=0;m<2**n;m++){
  let max=0
  for(const p of palabras){
   let v=0
   for(let j=0;j<n;j++)v+=(m>>j&1)?-p.delta[j]:p.delta[j]
   max=Math.max(max,Math.abs(v))
  }
  maximos.push(max)
 }
 for(const t of palabras){
  t.cola=maximos.filter(q=>q>=Math.abs(t.suma)-1e-9).length/maximos.length
  t.pasa=t.cola<=.05&&Object.values(t.piezas).filter(x=>x>1e-9).length>=2&&Object.values(t.sin).every(x=>x>1e-9)
 }
 palabras.sort((a,b)=>b.suma-a.suma||a.w-b.w)
 return {radio,simple,lineas,inversiones:maximos.length,palabras,retenidos:palabras.filter(t=>t.pasa).map(t=>t.w)}
}
salida('vocabularioOnce',{hash,datos:O.map(o=>[estudiar(o,1,false),estudiar(o,1,true),estudiar(o,0,false),estudiar(o,0,true)])})
