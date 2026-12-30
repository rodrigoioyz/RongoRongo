// Ejecutar con Node sobre la carpeta corpus creada por replica/reproducir.py.
'use strict'
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const corpus = path.resolve(process.argv[2])
const data = path.resolve(__dirname, '../analisis')
const m = require(path.join(corpus,'mamari/numerales.js'))
const read = s => JSON.parse(fs.readFileSync(path.join(data,s),'utf8'))
const rec = read('recitado_98.json'), ref = read('ventanas.json')
const raw = fs.readFileSync(path.join(corpus,'experimentos/Viento_lluvia.js'),'utf8')
const [,mat] = JSON.parse(require('node:zlib').inflateSync(Buffer.from(raw.match(/[\w+/=]{500,}/)[0],'base64')))
for(const a of mat) assert.deepEqual(Object.fromEntries(a.map(([l,w])=>[l,w])),rec)
const out=m.calcular().map(({edicion,principal,sensibilidad},i)=>{
    assert.deepEqual(principal,ref[i].principal)
    const grupos=['C','externas','sinLunar']
    const filas={}
    for(const k of grupos){
        const b=principal[k], s=sensibilidad.separadas[k]
        filas[k]={base:[b.menciones,b.aciertos],ampliado:[s.menciones,s.aciertos],
                  p_giros:s.giros.p,p_etiquetas:s.permutacion.p}
    }
    return {edicion,filas}
})
console.log(JSON.stringify(out,null,2))
