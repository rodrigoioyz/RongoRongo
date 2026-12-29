// B31. node baston/barras076.js [--verificar]
// Pares a ambos lados de / en las pp. 70–74 del impreso de Barthel (1958).
// Abreviación de espacios y puntos de laguna. No son medidas de la madera.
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

const pares={
 I1:'602?s/90.76 V71/604.76 2/390.76 28/571.76',
 I2:'70/90.76 V2/700.76 74/99.76 76/604.76',
 I3:'2/606.76 .../90.76 73.6/27.76 38/205.76 499/90.76 49/205.76 499/23.76 430.61/200.76',
 I4:'700/V71.76 27/V71.76 381.52xh/200.76 60/90.76 254/90.76',
 I5:'.../90.76 755/606.76 185/430.76 381/90.76 532c/606.76... 11/440.76 28/208.76 4?f/21:V290.76 2/406.76? V71.78/604.76 7/4.76 V298/V71.76 496/D72.76',
 I6:'61.48.61/48.76 V726/430 300.32/606 593/755.76.75 23/90.76 70/202.76 146.10/129 224/607... 305/404.76 90/9.76',
 I7:'139/V49.76 76/76 76.73?/69.76 73.64/90.76 21:95/604.76?.75 V71/99.76 538b/8.76 67/194.76 518/90.76 73f:490/240.76 V372/90 10.700/76.76t 90/451.76',
 I8:'430/69.76 50:42/V445.76 76f/29y.76 631/499.76 501/499.62.76 73.6/48.76 V282/630.76? 720/21:90.76 607/90.76 52/69.76 700/472.76 50/45.76',
 I9:'V71.65.V71/604?.76? 600/50.76 V2/76 535s/208.76 244/90.76 V71.65.V71/700.76 519/6.76 40/2.76 382/76 6:700/406.76? 90/V720.76 600.75/90.76 440/741.76 48/690.76',
 I10:'90.76:...76/29y.76 700/73.64.76 720/59f.76 280/D379.76 2/V200.76 600f/430.76',
 I11:'',
 I12:'90f/90.76 V600.9/633.76',
 I13:'V76?/21:V90.76 20.10.76/7.76 700f/90.76 V72.6/161',
 I14:'76/V430.76 499/107a.76 90/90.76'
}
const casos=Object.entries(pares).flatMap(([l,s])=>s?s.split(' ').map((p,i)=>{
 const [a,b]=p.split('/')
 assert(a&&b)
 return {l,i:i+1,p,duda:/\?|\.\./.test(p),VD:/[VD]/.test(p),a,b}
}):[])
const estricto=x=>/\.76$/.test(x)
const amplio=x=>/\.76[a-z]*$/.test(x)
function contar(v,fn=estricto){
 const n=f=>v.filter(f).length
 const derecha=n(t=>fn(t.b)&&!fn(t.a)),izquierda=n(t=>fn(t.a)&&!fn(t.b)),ambos=n(t=>fn(t.a)&&fn(t.b))
 const ninguno=v.length-derecha-izquierda-ambos
 return {n:v.length,derecha,izquierda,ambos,ninguno,solo76iz:n(t=>t.a==='76'),solo76de:n(t=>t.b==='76')}
}
const validos=casos.filter(t=>!t.duda)
const porLinea=Object.fromEntries(Object.keys(pares).map(l=>[l,contar(validos.filter(t=>t.l===l))]))
const resumen={
 barras:casos.length,descartadas:casos.filter(t=>t.duda).map(t=>t.l+'#'+t.i),porLinea,
 primario:contar(validos),sinI3I5:contar(validos.filter(t=>!['I3','I5'].includes(t.l))),
 sinVD:contar(validos.filter(t=>!t.VD)),conVariantesFinales:contar(validos,amplio),
 noDerechaExclusiva:validos.filter(t=>estricto(t.a)||!estricto(t.b)).map(t=>[t.l,t.i,t.p])
}
// Cota sobre arranques explícitos incluso asignando cada barra a un compuesto.
// D1 se da como referencia editorial separada. No se asume igualdad D1 = impreso.
const referencias=M.map(ed=>ed.filter(([l])=>l.startsWith('I')).map(([l,G])=>({
 l,grupos:G.length,compuestos:G.filter(g=>leg(g)&&g.length>1&&g.at(-1)===76).length
})))
emitir('barras076.json',{pares,resumen,referencias})
