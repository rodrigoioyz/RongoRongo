// Control del registro, sin ejecutar los experimentos históricos.
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const {inflateSync} = require('node:zlib')
const {Script} = require('node:vm')
process.chdir(__dirname)
const inv = require('./datos/inventario.json')
const {versiones,hitos} = require('./datos/iteraciones.json')
const read = file => fs.readFileSync(file, 'utf8')
const map = new Map(inv.map(x=>[x.name,x]))
assert.equal(inv.length,map.size)
assert.ok(inv.length>=204 && versiones.length>=90 && hitos.length>=46)
const fichas = read('iteraciones/hitos.md')
const hist = read('iteraciones/historico.md')
for (const [i,v] of versiones.entries()){
  assert.equal(v.id,'V'+(i+1))
  assert.ok(hist.includes('| '+v.id+' | '+v.avance+' |'),v.id)
}
for(const [i,r] of hitos.entries()){
  assert.equal(r.id,'R'+String(i+1).padStart(3,'0'))
  const body = fichas.split('## '+r.id+'\n')[1]?.split('\n## ')[0]
  assert.ok(body?.includes(r.hallazgo) && body.includes(r.decision),r.id)
}
for(const t of [...versiones,...hitos]) for(const n of t.fuentes) assert.ok(map.has(n),n)
let matrices=0,links=0
for (const m of inv.filter(m=>m.ruta)){
  assert.ok(fs.existsSync(m.ruta) && path.basename(m.ruta)===m.name,m.name)
  if(!m.ruta.endsWith('.js')) continue
  const s=read(m.ruta)
  new Script(s,{filename:m.name})
  for(const [blob] of s.matchAll(/[\w+/=]{500,}/g)){
    const a=JSON.parse(inflateSync(Buffer.from(blob,'base64')))
    assert.ok(Array.isArray(a),m.name)
    matrices++
  }
}
for(const f of ['README.md',...['docs','iteraciones','experimentos','mamari'].flatMap(d=>fs.readdirSync(d).filter(n=>n.endsWith('.md')).map(n=>d+'/'+n))]){
  for(const [,url] of read(f).matchAll(/\]\(([^)\s]+)\)/g)){
    if(/^https?:/.test(url)) continue
    const [file,id]=url.split('#')
    const target=path.join(path.dirname(f),file)
    assert.ok(fs.existsSync(target),url)
    if(id) assert.ok(read(target).includes('## '+id.toUpperCase()+'\n'),url)
    links++
  }
}
assert.ok(matrices>=25)
console.log({versiones:versiones.length,hitos:hitos.length,referencias:inv.length,matrices,enlacesLocales:links})

const bibliografia = read('docs/BIBLIOGRAFIA.md')
const entradas = bibliografia.split('## Referencias\n\n')[1].split('\n\n## Fuentes por informe')[0].split('\n\n')
assert.ok(entradas.length >= 34)
const informes=inv.filter(m=>m.ruta?.endsWith('.html'))
for(const m of informes){
  const s=read(m.ruta)
  const partes=s.split('<details class="rr-apa"')
  assert.equal(partes.length,2,m.ruta)
  const bloque=partes[1].split('</details>')[0]
  assert.ok(bloque.includes('APA 7') && bibliografia.includes('../'+m.ruta),m.ruta)
  for(const [,ref] of bloque.matchAll(/<p style="text-indent:[^>]+>(.*?)<\/p>/g)){
    const plain=ref.replace(/<\/?em>/g,'*').replace(/<[^>]+>/g,'').replace(/&amp;/g,'&')
    assert.ok(entradas.includes(plain),plain)
  }
}
console.log({referenciasAPA:entradas.length,informesConCitas:informes.length})

require('./mamari/cotejo.js')
const canto = require('./mamari/canto.json')
assert.equal(canto.rows.length,8)
assert.deepEqual(canto.all.filter(t=>t.hits===7),[{cutAfter:'IV',hits:7,errors:['II']}])
assert.equal(canto.omitOne.filter(t=>t.cutAfter.length===1).length,6)

// R063–R066. Comprobar que los resultados publicados se pueden regenerar.
for (const nombre of ['moldes','contexto592','restitucion','final300']) {
  const archivo = 'mamari/' + nombre
  const salida = require('node:child_process').execFileSync(process.execPath, [require.resolve('./' + archivo + '.js')])
  assert.deepStrictEqual(JSON.parse(salida), JSON.parse(read(archivo + '.json')), nombre)
}
console.log('R063–R066 reproducidos')

// R068 y R071 son cotejos documentales. El resto incluye resultados numéricos.
for (const nombre of ['figuras','paralelo464','marco180','rangoHP','cambio084','sufijo084','voz084','posicion084']) {
  const archivo = 'mamari/' + nombre
  const salida = require('node:child_process').execFileSync(process.execPath, [require.resolve('./' + archivo + '.js')])
  assert.deepStrictEqual(JSON.parse(salida), JSON.parse(read(archivo + '.json')), nombre)
}
console.log('R068–R077 · ocho resultados numéricos reproducidos')

// R078 y R080 son cotejos documentales. El resto incluye resultados numéricos.
for (const nombre of ['serie607','unidad062','periodo3','voz407','alternanciaCb4','kuaTu','contrasteCb2','toga064','prediceToga']) {
  const archivo = 'mamari/' + nombre
  const salida = require('node:child_process').execFileSync(process.execPath, [require.resolve('./' + archivo + '.js')])
  assert.deepStrictEqual(JSON.parse(salida), JSON.parse(read(archivo + '.json')), nombre)
}
console.log('R078–R088 · nueve resultados numéricos reproducidos')

// R089 fija el protocolo. El resto incluye resultados numéricos.
for (const nombre of ['marcos004','solos004','anclasBr6','controles004','simetria004','sentidosToga','inversaToga','vecinosAa8','serie059','orden059','doble004']) {
  const archivo = 'mamari/' + nombre
  const salida = require('node:child_process').execFileSync(process.execPath, [require.resolve('./' + archivo + '.js')])
  assert.deepStrictEqual(JSON.parse(salida), JSON.parse(read(archivo + '.json')), nombre)
}
console.log('R089–R100 · once resultados numéricos reproducidos')

// R101 es el plan y R110 contiene las fichas de reconstrucción.
for (const nombre of ['variantesFormula','limitesFormula','antes034','lexicoFormula','posicionFormula','busquedaFormula','retornoFormula','conjuntoFormula','verboFormula']) {
  const archivo = 'mamari/' + nombre
  const salida = require('node:child_process').execFileSync(process.execPath, [require.resolve('./' + archivo + '.js')])
  assert.deepStrictEqual(JSON.parse(salida), JSON.parse(read(archivo + '.json')), nombre)
}
console.log('R101–R111 · nueve resultados numéricos reproducidos')

// R112 fija el plan y R123 resume las conclusiones.
for (const nombre of ['avesVuelo','paresVuelo','marcoBr2','transferirVuelo','signosVuelo','anclasBv10','contrasteVuelo','repeticionVuelo','alasVuelo','lineasVuelo']) {
  const archivo = 'mamari/' + nombre
  const salida = require('node:child_process').execFileSync(process.execPath, [require.resolve('./' + archivo + '.js')])
  assert.deepStrictEqual(JSON.parse(salida), JSON.parse(read(archivo + '.json')), nombre)
}
console.log('R112–R123 · diez resultados numéricos reproducidos')

// R124 es el plan. R125 y R126 conservan la evidencia fotográfica.
for (const nombre of ['variantesAla','marcoRei','interiorAa8','controlRei','partesAa8','henua011','fueraTahua','limite011','kiTeHenua']) {
  const archivo = 'mamari/' + nombre
  const salida = require('node:child_process').execFileSync(process.execPath, [require.resolve('./' + archivo + '.js')], {maxBuffer: 16000000})
  assert.deepStrictEqual(JSON.parse(salida), JSON.parse(read(archivo + '.json')), nombre)
}
for (const [file,w,h] of [['Br2-G8',208,170],['Br2-G12',208,170],['Br2-G17',208,170],['Br2-G21',208,170],['Tahua-Ab1',665,185],['Tahua-Ab4',430,205]]) {
  const png = fs.readFileSync('mamari/'+file+'.png')
  assert.equal(png.readUInt32BE(16),w); assert.equal(png.readUInt32BE(20),h)
}
console.log('R124–R135 · nueve resultados numéricos reproducidos y seis recortes verificados')

// R136 fija los criterios de los contrastes posteriores.
for (const nombre of ["marcos011050","tasas011050","paresTahua","tres380","contraste050","maro050","pareja040050","ave040050","variantes050C","formasAC"]) {
  const archivo = 'mamari/' + nombre
  const salida = require('node:child_process').execFileSync(process.execPath, [require.resolve('./' + archivo + '.js')], {maxBuffer: 16000000})
  assert.deepStrictEqual(JSON.parse(salida), JSON.parse(read(archivo + '.json')), nombre)
}
console.log('R136–R146 · diez resultados numéricos reproducidos')
