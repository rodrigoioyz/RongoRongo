// Reproduce el cuadro de control B733 a partir del ejemplar del CSIC en este repositorio.
// Uso: node brechas/lamina.cjs [salida.jpg]   (Node 20+ y el paquete sharp)
// Los números de objeto son exclusivos de este PDF. No es un lector PDF general.
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const {createHash} = require('node:crypto')
const sha = bytes => createHash('sha256').update(bytes).digest('hex')
const panels = [
  // Objeto JPEG, página impresa, SHA256 del JPEG, caja izquierda/arriba/ancho/alto, x/y/ancho de salida
  [74,20,'20a01801f6e4663bb5eec4b74427f20c7c18288654980051f13864a9d796d9a4',[750,1490,1420,1210],[60,254,752]],
  [77,21,'ea76ad6dd1f36f6bc2243ec86cb385e6b04c8fc2e92f713898bda13a5ed76b49',[515,1118,780,1140],[864,254,438]],
  [80,22,'214a753e1e2e13fb0d164905cb0762f6b825222c1768f0b026b7692e579c07e3',[657,1652,720,521],[1354,254,416]]
]
function getImage(pdf, id, expected) {
  const tag = Buffer.from('\n'+id+' 0 obj\n<</Type/XObject/Subtype/Image')
  const found = pdf.indexOf(tag)
  assert.ok(found >= 0, 'Falta la imagen '+id)
  const begin = pdf.indexOf('stream\n',found) + 7
  const header = pdf.toString('latin1',found,begin)
  assert.ok(header.includes('/DCTDecode'))
  const len = Number(header.match(/\/Length (\d+)/)[1])
  const jpeg = pdf.subarray(begin,begin+len)
  assert.equal(sha(jpeg),expected,'Verificar el JPEG '+id)
  return jpeg
}
async function build(pdf, out) {
  const sharp = require('sharp')
  const layers = []
  for (const [id,page,digest,[left,top,width,height],[x,y,w]] of panels) {
    const jpg = getImage(pdf, id, digest)
    const input = await sharp(jpg).extract({left,top,width,height}).resize({width:w}).png().toBuffer()
    layers.push({input,left:x,top:y})
    console.log('Página',page,'· objeto',id,'·',digest)
  }
  const txt = (x,y,size,s,color='#17394a',weight='normal') =>
    '<text x="'+x+'" y="'+y+'" font-family="Arial, sans-serif" fill="'+color+'" font-size="'+size+'" font-weight="'+weight+'">'+s+'</text>'
  const teal = '#08635f'
  const svg = '<svg width="1830" height="1160" xmlns="http://www.w3.org/2000/svg">'+
    '<rect width="1830" height="1160" fill="#f7f7f2"/><path d="M60 150H1770 M60 1035H1770" stroke="#91a7a6" stroke-width="2"/>'+
    txt(60,54,24,'RAPA NUI    /    DOCUMENTOS SOBRE PAPEL                                    JAUSSEN   ·   PARÍS, 1893',teal,'bold')+
    txt(60,119,52,'Tres pasajes para reconocer una copia', '#17394a','bold')+
    txt(60,216,31,'P. 20   ·   Tres hileras sin glosas',teal,'bold')+
    txt(864,216,31,'P. 21   ·   Seis entradas',teal,'bold')+
    txt(1354,216,31,'P. 22   ·   Dos glosas',teal,'bold')+
    txt(60,950,27,'En C, comparar la página 229 con estas filas.')+
    txt(60,990,27,'Registrar también los cambios de orden y los giros.')+
    txt(864,950,27,'En A y B, buscar el orden')+
    txt(864,990,27,'de las entradas de arriba abajo.')+
    txt(1354,620,28,'En D, cotejar el fragmento b', '#17394a','bold')+
    txt(1354,664,26,'Ciel figura en el encabezado')+
    txt(1354,702,26,'y vuelve debajo de Ragi.')+
    txt(1354,760,26,'Soleil aparece bajo Raa.')+
    txt(1354,818,26,'Hay dos dibujos en la primera')+
    txt(1354,856,26,'entrada y tres en la segunda.')+
    txt(1354,950,26,'Una entrada puede reunir')+
    txt(1354,990,26,'varias formas gráficas.')+
    txt(60,1090,24,'T. Jaussen, redacción de I. Alazard. Recortes de las páginas 24–26 del PDF de la Biblioteca Tomás Navarro Tomás, CSIC, Simurg 2116694.')+
    txt(60,1127,24,'RongoRongo   ·   B733   ·   CC BY-NC-SA 4.0   ·   Las tres imágenes proceden del impreso. Las referencias a cuadernos son indicaciones de cotejo.',teal)+
    '</svg>'
  await sharp(Buffer.from(svg)).composite(layers).jpeg({quality:92,chromaSubsampling:'4:4:4'}).toFile(out)
}
if (require.main === module) {
  const pdf = fs.readFileSync(path.resolve(__dirname,'../articulos/metoro/Jaussen_1893_CSIC.pdf'))
  assert.equal(sha(pdf),'836089d34a1eba7d9c4131d55386ec9e26cc5b9742e710fd74680c9c732a3426')
  build(pdf,process.argv[2] || path.join(__dirname,'lamina.jpg')).catch(e=>{console.error(e);process.exitCode=1})
}
module.exports = {getImage,build,panels}
