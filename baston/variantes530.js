// B06. node baston/variantes530.js [--verificar]
// Lee la matriz como datos, sin evaluar el programa fuente.
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const src = fs.readFileSync(path.resolve(__dirname,'../experimentos/Viento_lluvia.js'),'utf8').replace(/\r\n/g,'\n')
const sha256 = require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(sha256,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M] = JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const leg = g => Boolean(g?.length) && g.every(x=>Number.isInteger(x) && x>0 && x!==999)
const inicio = g => leg(g) && g.length>1 && g.at(-1)===76
const texto = g => g?.map(x=>String(x).padStart(3,'0')).join('.') || '_'
// Colación manual de cada grupo libre de D1 en I y D2 en T con el impreso.
// I, g D1, página, grafía del centro, línea D2, g D2 (0 = sin equivalente seguro).
const I=[
 [1,120,71,'V530',11,121],
 [2,14,71,'V530',10,0], [2,34,71,'530',10,32],
 [3,7,71,'V530',9,7], [3,20,71,'D530',9,20], [3,26,71,'D530',9,26],
 [3,34,71,'D530',9,34], [3,76,71,'D530',9,75], [3,79,71,'D530',9,78],
 [3,101,71,'530',9,100], [4,75,71,'530',8,72], [5,17,71,'D530',7,17],
 [6,5,72,'530',6,4], [6,77,72,'V530',6,73], [10,34,73,'V530',2,34],
 [11,25,73,'V530',1,25], [11,78,73,'V530',1,76], [12,30,74,'D530',14,31],
 [13,42,74,'V530',13,41], [13,68,74,'D530',13,67], [13,129,74,'V530',13,128],
 [14,8,74,'V530',12,7]
]
// T, página, grafía del centro, línea D2, g D2.
const T=[[3,80,'530',9,7],[4,80,'530.722',8,4],[8,80,'530',4,4],[8,80,'530',4,7]]
function leer(ed,l,g){
  if(!g)return null
  const G=M[ed].find(([n])=>n===l)[1]
  assert.ok(G[g-1].includes(530))
  const [x,y,z]=G.slice(g-2,g+1)
  return {l,g,x:texto(x),y:texto(y),z:texto(z),apto:inicio(x)&&texto(y)==='530',simple:leg(z)?z.length===1:null}
}
const filas=[
  ...I.map(([n,g,p,forma,l,h])=>({linea:'I'+n,p,forma,D1:leer(0,'Ia'+String(n).padStart(2,'0'),g),D2:leer(1,'Ia'+l,h)})),
  ...T.map(([n,p,forma,l,h])=>({linea:'T'+n,p,forma,D1:null,D2:leer(1,'Tb'+l,h)}))
]
for(const [ed,pieza] of [[0,'I'],[1,'I'],[1,'T']]){
  const libres=M[ed].flatMap(([l,G])=>l.startsWith(pieza)?G.flatMap((a,i)=>texto(a)==='530'?[l+'/'+(i+1)]:[]):[])
  const manual=filas.filter(f=>f.linea.startsWith(pieza)).map(f=>f['D'+(ed+1)]).filter(r=>r?.y==='530').map(r=>r.l+'/'+r.g)
  assert.deepEqual(manual.sort(),libres.sort())
}
const resumen={}
for(const forma of ['D530','V530','530']){
  const f=filas.filter(r=>r.linea.startsWith('I')&&r.forma===forma)
  const aptos=f.filter(r=>r.D1.apto)
  const iguales=aptos.filter(r=>r.D2?.apto&&r.D2.x===r.D1.x&&r.D2.z===r.D1.z)
  resumen[forma]={total:f.length,aptos:aptos.length,simples:aptos.filter(r=>r.D1.simple).length,
    coincideXYZ:iguales.map(r=>[r.linea,r.D1.g,r.D1.x,r.D1.z])}
}
const salida={sha256,resumen,filas}
if(process.argv.includes('--verificar')){
  assert.deepEqual(salida,JSON.parse(fs.readFileSync(path.join(__dirname,'variantes530.json'),'utf8')))
  console.log('B06 · posiciones cotejadas y conteos verificados')
}else console.log(JSON.stringify(salida,null,2))
