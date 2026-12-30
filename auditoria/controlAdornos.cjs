'use strict'
// Comprobación independiente de los denominadores de baston/baston_y.py, función adornos.
// node auditoria/controlAdornos.cjs desde la rama de investigación.
// El archivo fuente se lee como datos. Su contenido JavaScript no se ejecuta.
const assert = require('node:assert/strict')
const fs = require('node:fs'), path = require('node:path')
const leer = p => fs.readFileSync(path.join(__dirname, '..', p), 'utf8').replace(/\r\n/g,'\n')
const origen = leer('experimentos/Viento_lluvia.js')
const y = JSON.parse(leer('baston/resultados_y.json'))
assert.equal(require('node:crypto').createHash('sha256').update(origen).digest('hex'), y.SHA256_matriz)
const [M] = JSON.parse(require('node:zlib').inflateSync(Buffer.from(origen.match(/[a-zA-Z0-9+/=]{500,}/)[0], 'base64')))
const signos = grupos => grupos.flat().filter(x => x !== 0 && x !== 999)
const objetos = ['J','L','X'].map(id => ({
  id, codigos:M[1].filter(([l]) => l[0] === id).flatMap(([,g]) => signos(g))
}))
const clave = x => String(x).padStart(3,'0')
const resultados = M.map((matriz,i) => {
  const edicion = 'D' + (i+1), datos = y[edicion], lineas = new Map(matriz)
  const seccion = ids => ids.flatMap(id => signos(lineas.get(id)))
  const primera = seccion(datos.lineas.slice(0,datos.corte))
  const segunda = seccion(datos.lineas.slice(datos.corte))
  assert.deepEqual([primera.length,segunda.length], datos.adornos.longitud_secciones)
  const inventario = new Set([...primera,...segunda])
  const peso = (v,x) => (v.filter(a => a===x).length + 0.5) / (v.length + 1)
  const detalle = objetos.map(({id,codigos}) => ({
    id, disponibles:codigos.length, usados:codigos.filter(x => inventario.has(x)).length,
    excluidos:codigos.filter(x => !inventario.has(x)).map(clave)
  }))
  assert.deepEqual(detalle.map(t => t.usados),[1,37,24])
  const cortes = ['ninguno','L','051'].map((quitar,index) => {
    const disponibles = objetos.filter(a => a.id !== quitar)
      .flatMap(a => a.codigos).filter(x => quitar !== '051' || x !== 51)
    const usados = disponibles.filter(x => inventario.has(x))
    const media = usados.reduce((s,x) => s + Math.log(peso(segunda,x)/peso(primera,x)),0) / usados.length
    assert.equal(usados.length,[62,25,54][index])
    assert.ok(Math.abs(media - datos.adornos.log_razon_al_quitar[quitar]) < 1e-12)
    return {quitar, disponibles:disponibles.length, usados:usados.length, media}
  })
  return {edicion, detalle, cortes}
})
console.log(JSON.stringify(resultados,null,2))
