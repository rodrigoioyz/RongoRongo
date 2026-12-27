// B91. node baston/desdeVoz.js [--verificar]
// B51. node baston/competencia.js [--verificar]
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
 } else console.log(JSON.stringify(data))
}

const dic=JSON.parse(fs.readFileSync(path.resolve(__dirname,'../experimentos/Diccionario_HPQ.js'),'utf8').match(/const dic=(\{[^\n]+\})/)[1])

const contrastes=[['Ab4',79,80,330,48,47],['Bv12',59,60,330,48,47],['Aa8',77,77,200,280,290]]
function medir(e,opcion){
 return contrastes.map(([l,a,b,v,z,otro])=>{
  const [,w,orig]=e.find(x=>x[0]===l)
  const g=orig.slice()
  // Sensibilidad añadida tras el cotejo de Bv12. Sin desplazar vecinos ni retocar el margen.
  if(opcion&&l==='Bv12'){
   assert.deepEqual(g.slice(-5).map(txt),['048','099','207','000','050'])
   g[g.length-2]=[opcion]
  }
  assert.ok(w[a-1].includes(v)&&w[b-1].includes(v))
  if(a===b)assert.equal(w[a-1].filter(x=>x===v).length,2)
  const fichas=g.map((x,i)=>({G:i+1,grupo:txt(x),W:1+Math.floor((2*i+1)*w.length/(2*g.length)),
   claro:leg(x),objetivo:x.includes(z),alterna:x.includes(otro),simple:x.length===1}))
  const candidatas=fichas.filter(x=>x.objetivo||x.alterna)
  const pares=[]
  for(const j of candidatas)for(const k of candidatas){
   if(j.G>=k.G||!j.claro||!k.claro||Math.abs(j.W-a)>2||Math.abs(k.W-b)>2)continue
   pares.push({G:[j.G,k.G],W:[j.W,k.W],directo:j.objetivo&&k.objetivo,simples:j.simple&&k.simple,
    entre:g.slice(j.G,k.G-1).map(txt)})
  }
  return {l,a,b,voz:dic[v],nG:g.length,nW:w.length,candidatas,ventana:fichas.filter(x=>x.W>=a-2&&x.W<=b+2).map(x=>[x.G,x.grupo,x.W]),pares}
 })
}
emitir('desdeVoz.json',{sha256,D1:medir(O[0]),D2:medir(O[1]),Bv12_condicional:[46,48].map(opcion=>({opcion,ediciones:O.map(e=>medir(e,opcion)[1])}))})
