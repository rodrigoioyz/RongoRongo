// B33. node baston/lados070.js [--verificar]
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

function comparar(ed){
 const despues674=[],antes070=[],trios=[],otros=[]
 for(const [l,G] of ed)for(let [i,g] of G.entries()){
  const iz=txt(G[i-1]),de=txt(G[i+1]),par=leg(g)&&g.length===2&&g[1]===76
  const id=l+'#'+(i+1)
  if(!leg(g))continue
  if(iz==='006.074')despues674.push({id,x:txt(g),par})
  if(de==='070'&&par)antes070.push({id,x:txt(g)})
  if(iz==='006.074'&&de==='070')trios.push({id,x:txt(g),par})
  if(de==='070'&&g.some(x=>[430,48].includes(x))&&!par)otros.push({id,x:txt(g)})
 }
 return {despues674,antes070,basesAntes070:[...new Set(antes070.map(t=>t.x))].sort(),trios,otros}
}
const [D1,D2]=M.map(comparar)
emitir('lados070.json',{sha256,D1,D2})
