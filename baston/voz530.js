// B05. node baston/voz530.js [--verificar]
// Lee la matriz como datos, sin evaluar el programa fuente.
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const src = fs.readFileSync(path.resolve(__dirname,'../experimentos/Viento_lluvia.js'),'utf8').replace(/\r\n/g,'\n')
const sha256 = require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(sha256,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [,O] = JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const distintos = xs=>[...new Set(xs)].sort((a,b)=>a-b)
function estudiar(ed) {
  const filas=ed.flatMap(([l,W,G])=>G.flatMap((g,i)=>{
    if(!g.includes(530))return []
    const w=Math.floor((i+.5)*W.length/G.length)
    return [{l,g:i+1,grupo:g,n:G.length,w:w+1,m:W.length,
      ventana:W.slice(Math.max(0,w-2),w+3).map((v,k)=>({i:Math.max(0,w-2)+k+1,v}))}]
  }))
  assert.deepEqual(filas.map(r=>r.l).sort(),['Aa2','Aa2','Aa2','Cb14'])
  const [,A]=ed.find(([l])=>l==='Aa2'),[,C]=ed.find(([l])=>l==='Cb14')
  const indices=(W,s)=>W.flatMap((v,i)=>v.includes(s)?[i+1]:[])
  const a=filas.filter(f=>f.l==='Aa2'), c=filas.find(f=>f.l==='Cb14')
  const radios=[0,1,2].map(r=>{
    const enVentana=f=>distintos(f.ventana.filter(t=>Math.abs(f.w-t.i)<=r).flatMap(t=>t.v))
    const todos=distintos(a.flatMap(enVentana)).filter(v=>a.every(f=>enVentana(f).includes(v)))
    const candidatos=todos.map(v=>({v,A:indices(A,v),C:indices(C,v),enDestino:enVentana(c).includes(v)}))
    // Control auxiliar: entre los centros con ventanas completas de C, cuántos darían algún acierto.
    const alternativos=C.flatMap((_,i)=>i>=r&&i<C.length-r&&C.slice(i-r,i+r+1).some(s=>s.some(v=>todos.includes(v)))?[i+1]:[])
    return {r,candidatos,centrosCompletos:C.length-2*r,alternativos}
  })
  return {filas,radios}
}
const salida={sha256,D1:estudiar(O[0]),D2:estudiar(O[1])}
if(process.argv.includes('--verificar')){
  assert.deepEqual(salida,JSON.parse(fs.readFileSync(path.join(__dirname,'voz530.json'),'utf8')))
  console.log('B05 · centros candidatos y control verificados')
}else console.log(JSON.stringify(salida,null,2))
