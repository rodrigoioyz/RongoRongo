// B25. Node.js 18+. Sin terceros. El destino debe ser una carpeta nueva.
// node baston/fotosIT.js destino [carpeta_origen_local]
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const {createHash} = require('node:crypto')
const items = require('./fotosIT.json')
const [out, src] = process.argv.slice(2)
if (!out) throw Error('Falta la ruta de una carpeta nueva')
fs.mkdirSync(out)
async function copiar(item) {
  const name = new URL(item.url).pathname.split('/').pop()
  const plain = decodeURIComponent(name)
  let data
  if (src) {
    const file = [name,plain].map(n=>path.join(src,n)).find(p=>fs.existsSync(p))
    if (!file) throw Error('Falta ' + name)
    data = fs.readFileSync(file)
  } else {
    const r = await fetch(item.url,{signal:AbortSignal.timeout(45000),
      headers:{'User-Agent':'RongoRongo-archivo/1.0 (https://github.com/rodrigoioyz/RongoRongo)'}})
    if (!r.ok) throw Error('HTTP ' + r.status)
    data = Buffer.from(await r.arrayBuffer())
  }
  if (data.length !== item.bytes || createHash('sha256').update(data).digest('hex') !== item.sha256)
    throw Error('Contenido distinto. Revisar la fuente antes de usarlo')
  fs.writeFileSync(path.join(out,plain),data,{flag:'wx'})
  console.log(item.tipo, item.id, data.length, 'OK')
}
;(async()=>{
  // Priorizar fotos y conservar todos los resultados válidos si falla un servidor.
  for (const i of [...items].reverse()) {
    try { await copiar(i) } catch(e) { console.error(i.id,e.message); process.exitCode=1 }
  }
  fs.copyFileSync(path.join(__dirname,'fotosIT.json'),path.join(out,'fotosIT.json'))
})()
