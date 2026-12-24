// R236. Recuento determinista de las ventanas del informe externo.
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const fuente = fs.readFileSync(path.join(__dirname,'../experimentos/Viento_lluvia.js'),'utf8').replace(/\r\n/g,'\n')
const sha256 = require('node:crypto').createHash('sha256').update(fuente).digest('hex')
assert.equal(sha256,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [,O] = JSON.parse(require('node:zlib').inflateSync(Buffer.from(fuente.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
// Índices de palabras en W. Los códigos gráficos se buscan solamente en G.
const H=176,K=635
function contar(ed){
 const oral=new Map(),pares=new Map(),filas=[]
 const suma=(m,k)=>m.set(k,(m.get(k)||0)+1)
 const validos=g=>g.length&&g.every(x=>x!==0&&x!==999)
 const repetidos=m=>[...m.values()].filter(n=>n>=4).length
 let exactos=0
 for(const [linea,W,G] of ed){
  const hk=[],h=[]
  for(let j=0;j+3<W.length;j++){
   const comun=i=>[...new Set(W[i])].filter(w=>W[i+2].includes(w))
   const a=comun(j),b=comun(j+1)
   for(const x of a)for(const y of b)if(x!==y)suma(oral,x+','+y)
   if(a.includes(H))h.push(j)
   if(a.includes(H)&&b.includes(K))hk.push(j)
  }
  const centros=[]
  for(let i=0;i+1<G.length;i++){
   const a=G[i],b=G[i+1],z=0.5+(i+1)*W.length/G.length
   if(!validos(a)||!validos(b))continue
   suma(pares,JSON.stringify([a,b]))
   if(a.length!==2||b.length!==2||a[0]!==4||b[0]!==22)continue
   if(a[1]===430&&b[1]===380)centros.push(z)
   if(!linea.startsWith('Er'))continue
   const dist=j=>Math.abs(j+2.5-z)
   const j=h.filter(t=>dist(t)<=3).sort((a,b)=>dist(a)-dist(b))[0]
   filas.push({linea,g:i+1,x:a[1],y:b[1],w:j===undefined?null:j+1,completa:hk.includes(j)})
  }
  exactos+=hk.filter(j=>centros.some(z=>Math.abs(j+2.5-z)<=3)).length
 }
 const marcos=filas.filter(f=>f.w!==null)
 return {formulas:repetidos(oral),pares:repetidos(pares),exactos,validos:filas.length,
  marcos:marcos.length,completos:marcos.filter(f=>f.completa).length,
  excepciones:marcos.filter(f=>!f.completa),filas}
}
const datos=O.map(contar)
assert.deepEqual(datos.map(d=>[d.formulas,d.pares,d.exactos,d.validos,d.marcos,d.completos]),
 [[91,50,6,15,10,7],[91,51,6,14,10,7]])
for(const d of datos)assert.deepEqual(d.excepciones.map(f=>[f.linea,f.x,f.y,f.w]),
 [['Er4',430,380,29],['Er8',670,380,40],['Er9',670,430,22]])
if(process.argv.includes('--verificar'))console.log('R236 OK')
else console.log(JSON.stringify({D1:datos[0],D2:datos[1]},null,2))
