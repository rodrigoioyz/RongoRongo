// B61. node baston/listaHP.js [--verificar]
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const src = fs.readFileSync(path.resolve(__dirname,'../experimentos/Viento_lluvia.js'),'utf8').replace(/\r\n/g,'\n')
const sha256 = require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(sha256,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M] = JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const leg = g => Boolean(g?.length) && g.every(x=>Number.isInteger(x) && x>0 && x!==999)
const txt=g=>g?.map(x=>String(x).padStart(3,'0')).join('.')||'_'
function emitir(file,data){
 if(process.argv.includes('--verificar')){
  assert.deepEqual(JSON.parse(JSON.stringify(data)),JSON.parse(fs.readFileSync(path.join(__dirname,file),'utf8')))
  console.log('OK',file)
 } else console.log(JSON.stringify(data,null,2))
}


function cotejo(ed,i){
 const lineas=Object.fromEntries(ed), b=i?'b':'v'
 const h='H'+b+'9', p='P'+b+'10', fin='P'+b+'11'
 const H=lineas[h], P=lineas[p]
 const marcas=(g,min,max)=>g.flatMap((x,j)=>j+1>=min&&j+1<=max&&txt(x)==='011.010'?[j+1]:[])
 const mh=marcas(H,17,53), mp=marcas(P,29,56)
 assert.deepEqual(mh,[17,22,30,33,39,48,51])
 assert.deepEqual(mp,[29,32,39,42,52,55])
 // El quinto lugar de P tiene 001.010 en la matriz. Se señala como
 // correspondencia propuesta por los flancos, sin sumarlo al recuento.
 assert.equal(txt(P[45]),'001.010')
 assert.equal(txt(P[44]),'019')
 assert.equal(txt(H[37]),'019')
 const pp=[...mp.slice(0,4),46,...mp.slice(4)]
 const filas=mh.map((m,k)=>{
  const n=pp[k], a=H.slice(m,(mh[k+1]??54)-1)
  const c=P.slice(n,(pp[k+1]??57)-1)
  if(k===6)c.push(lineas[fin][0])
  return {orden:k+1,H:[h,m,txt(H[m-1]),a.map(txt)],P:[p,n,txt(P[n-1]),c.map(txt)],primerSimpleComun:leg(a[0])&&a[0].length===1&&txt(a[0])===txt(c[0])?txt(a[0]):null}
 })
 const objetivos=[70,280,430,400,600,630,48,47,49]
 const lugares=(linea,inicio,final)=>lineas[linea].flatMap((g,j)=>j+1>=inicio&&j+1<=final&&g.some(x=>objetivos.includes(x))?[[linea,j+1,txt(g)]]:[])
 return {mh,mp,filas,objetivos,apariciones:[...lugares(h,17,53),...lugares(p,29,56),...lugares(fin,1,1)],previoH:lugares(h,1,16)}
}
const [D1,D2]=M.map(cotejo)
emitir('listaHP.json',{sha256,D1,D2})
