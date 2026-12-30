'use strict'
const assert=require('node:assert/strict')
const src=require('node:fs').readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
assert.equal(require('node:crypto').createHash('sha256').update(src).digest('hex'),'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [[D1,D2]]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
assert.deepEqual([D1.length,D2.length],[244,338])
const linea=(m,id)=>m.find(([k])=>k===id)[1]
module.exports={D1,D2,linea}
