// R050. Solo se usa la voz. Las ediciones no son dos observaciones.
'use strict'
const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict')
const src=fs.readFileSync(path.join(__dirname,'../experimentos/Viento_lluvia.js'),'utf8')
const [,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const oral=x=>x.map(([id,w])=>[id,w])
const lines=oral(O[0])
assert.deepEqual(lines,oral(O[1]))
assert.equal(lines.length,83)
const keys={moe:109,ahi:91,ika:169}
const permutations=a=>a.length?a.flatMap(x=>permutations(a.filter(y=>y!==x)).map(p=>[x,...p])):[[]]
function count(seq){
  const hits=lines.flatMap(([id,w])=>w.flatMap((_,i)=>seq.every((t,d)=>w[i+d]?.includes(keys[t]))?
    [{id,inicio:i+1,fin:i+seq.length}]:[]))
  const dentro=hits.filter(t=>['Ca6','Ca7','Ca8'].includes(t.id)).length
  return {seq,dentro,fuera:hits.length-dentro,hits}
}
console.log(JSON.stringify([count(['ahi','ika']),...permutations(Object.keys(keys)).map(count)],null,2))
