'use strict'
// B737. Recortes de la edición de 1893, sin calcar ni girar los signos.
// node brechas/kiore.cjs [salida.jpg]    Node 20+, sharp
const {getImage}=require('./lamina.cjs')
const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict')
const {createHash}=require('node:crypto')
const panels=[
  // Objeto, página impresa, SHA256 del JPEG, caja en el original y posición de salida.
  [83,23,'3d2737e6b86ea9b83ead688ad016d96eeb38280f0145e9fc0d83c88579d6eef2',[1316,887,810,855],[58,214,756]],
  [102,29,'4151c3d912add84e3fa25bef06591c2d44432b8e8dc18fe96764ebd40a0bc05c',[571,905,533,380],[872,214,535]],
  [111,32,'5735164866f05459a2425d00880a5fdc60acfbc8808e566fe8c5fa02376b5f22',[635,1550,737,223],[872,784,737]]
]
async function build(pdf,out){
  const sharp=require('sharp'), layers=[]
  assert.equal(createHash('sha256').update(pdf).digest('hex'),'836089d34a1eba7d9c4131d55386ec9e26cc5b9742e710fd74680c9c732a3426')
  for(const [id,page,expected,[left,top,width,height],[x,y,w]] of panels){
    const jpg=getImage(pdf,id,expected)
    const input=await sharp(jpg).extract({left,top,width,height}).resize({width:w}).png().toBuffer()
    layers.push({input,left:x,top:y})
    console.log('Página',page,'· objeto',id,'·',expected)
  }
  const ink='#18384a',green='#09645f'
  const t=(x,y,size,s,color=ink,weight='normal')=>
    '<text x="'+x+'" y="'+y+'" font-family="Arial, sans-serif" fill="'+color+'" font-size="'+size+'" font-weight="'+weight+'">'+s+'</text>'
  const svg='<svg width="1700" height="1290" xmlns="http://www.w3.org/2000/svg">'+
    '<rect width="1700" height="1290" fill="#f7f7f2"/><path d="M58 137H1642 M58 1162H1642" stroke="#91a7a6" stroke-width="2"/>'+
    t(58,48,23,'RONGORONGO      /     MANUSCRITO E                                      T. JAUSSEN     ·     PARÍS, 1893',green,'bold')+
    t(58,109,48,'El orden de vai y kiore en dos páginas',ink,'bold')+
    t(58,187,29,'P. 23    ·    Dos entradas separadas por un título',green,'bold')+
    t(872,187,29,'P. 29    ·    Dos expresiones consecutivas',green,'bold')+
    t(58,1060,26,'Nueve formas bajo Vai. Seis bajo Kiore.')+
    t(58,1100,26,'En la fila inferior de Vai, el segundo y el cuarto')+
    t(58,1136,26,'óvalo tienen otro contorno en su interior.')+
    t(872,643,26,'El primer dibujo muestra una mano junto al óvalo.')+
    t(872,679,26,'En el segundo, la figura se une a una franja vertical.')+
    t(872,754,29,'P. 32    ·    Kikiu',green,'bold')+
    t(872,1060,26,'La glosa se refiere al chillido de la rata.')+
    t(872,1100,26,'Un parecido de perfil deja abierta la elección')+
    t(872,1136,26,'entre el nombre del animal y la acción.')+
    t(58,1210,23,'Recortes de Jaussen, edición de I. Alazard. Biblioteca Tomás Navarro Tomás, CSIC, Simurg 2116694. Escalas distintas.')+
    t(58,1251,23,'RongoRongo   ·   B737   ·   CC BY-NC-SA 4.0   ·   Todos los dibujos son del impreso de 1893. Tori 4 se coteja por separado.',green)+
    '</svg>'
  await sharp(Buffer.from(svg)).composite(layers).jpeg({quality:92,chromaSubsampling:'4:4:4'}).toFile(out)
}
if(require.main===module) build(fs.readFileSync(path.join(__dirname,'../articulos/metoro/Jaussen_1893_CSIC.pdf')),process.argv[2]||path.join(__dirname,'kiore.jpg')).catch(e=>{console.error(e);process.exitCode=1})
module.exports={build,panels}
