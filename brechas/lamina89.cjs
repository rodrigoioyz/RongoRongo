'use strict'
// B1065. Node.js 24. Se necesitan pngjs 7 y los calcos solo para recortar de nuevo.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict')
const raiz=__dirname,destino=path.join(raiz,'lamina89.svg')
const verificar=process.argv.includes('--verificar')
const previo=verificar?fs.readFileSync(destino,'utf8').replace(/\r\n/g,'\n'):null
const recortes=previo?[...previo.matchAll(/base64,([a-zA-Z0-9+/=]+)/g)].map(m=>m[1]):[]
const hashes={
 Hv:'4a23ccda655bff37addd4a790f6b2803c04acee398ad28e9fabb8ff0f8eac461',
 Pv:'4974b84d443ea3b2600a6f08cfe7fb0bfa18ba19202a796ce232481b01a6854b',
 Qv:'6642e49c111413c15840cafd52c7434f76840c8c01876fea468cbff3c92a37dd',
 Hr:'a9e45ff208e24f15c8e405f91fce77dc3062352ee58afefdc5fc407dbf41c3cd',
 Pr:'b55050278a3e221afe0ff1a22c091b292ec44bec29e14dd7d0c3a4a0aeadb020',
 Qr:'928ebd5218acde7e8ea0a7ff3dac08093e086601a40e06dd7d600e0bbd107701'
}
let ix=0
const hash=b=>crypto.createHash('sha256').update(b).digest('hex')
function png(n,x,y,w,h){
 let buf
 if(verificar)buf=Buffer.from(recortes[ix++],'base64')
 else{
  const {PNG}=require('pngjs')
  const dat=fs.readFileSync(path.join(process.argv[2],'Barthel_'+n+'.png'))
  assert.equal(hash(dat),hashes[n])
  const ent=PNG.sync.read(dat),r=new PNG({width:w,height:h})
  PNG.bitblt(ent,r,x,y,w,h,0,0)
  buf=PNG.sync.write(r,{colorType:2})
 }
 assert.equal(buf.readUInt32BE(16),w)
 assert.equal(buf.readUInt32BE(20),h)
 return buf.toString('base64')
}
const W=1160,H=1224,ink='#102d40',muted='#3d5869',teal='#006f69',red='#9d4318'
const out=['<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'">',
 '<title>Dos comparaciones en los calcos de Barthel</title>',
 '<desc>Arriba se señalan los tres grupos 600 de Q y las posiciones correspondientes de H y P. Abajo se comparan las marcas bajas 005 y 001 en dos pasajes de las mismas tablillas.</desc>',
 '<rect width="100%" height="100%" fill="#fff"/>',
 '<g font-family="Arial, Liberation Sans, sans-serif">']
function txt(x,y,t,size=20,color=ink,b=400){
 out.push('<text x="'+x+'" y="'+y+'" font-size="'+size+'" font-weight="'+b+'" fill="'+color+'">'+t+'</text>')
}
function line(x,y,x2,y2,col='#c6d6d9',w=1){
 out.push('<line x1="'+x+'" y1="'+y+'" x2="'+x2+'" y2="'+y2+'" stroke="'+col+'" stroke-width="'+w+'"/>')
}
function img(n,c,x,y,z){
 const [a,b,w,h]=c
 out.push('<image x="'+x+'" y="'+y+'" width="'+w*z+'" height="'+h*z+'" style="image-rendering:pixelated" xlink:href="data:image/png;base64,'+png(n,a,b,w,h)+'"/>')
}
txt(42,47,'RONGORONGO    /    H · P · Q                                            CALCOS DE BARTHEL, 1958',17,teal,700)
txt(42,101,'Tres posiciones de 600 dentro del renglón',37,ink,700)
txt(42,139,'Las marcas señalan el comienzo de cada 600 en Q y el lugar correspondiente en H y P.',21,muted)
const datos=fs.readFileSync(path.join(raiz,'margen89.tsv'),'utf8').trim().split(/\r?\n/).slice(1).map(t=>t.split('\t'))
for(const [i,[id,c]] of [['Qv6',[513,175,234,28]],['Hv3',[610,54,125,24]],['Pv5',[600,96,101,21]]].entries()){
 const f=datos.filter(t=>t[0]===id)
 assert.equal(f.length,3)
 const Y=176+i*128,x=155,z=3,col=i===0?teal:red
 txt(42,Y+48,id,26,ink,700)
 img(id.slice(0,2),c,x,Y,z)
 for(const t of f){
  const a=x+(+t[14]-c[0])*z
  assert(+t[14]>c[0]&&+t[14]<c[0]+c[2]&&+t[15]>60&&+t[15]<80)
  line(a,Y-12,a,Y-1,col,4)
  line(a-5,Y-12,a+5,Y-12,col,3)
 }
 txt(886,Y+36,f[0][15].replace('.',',')+' – '+f[2][15].replace('.',',')+' %',22,col,700)
 txt(886,Y+65,'del renglón dibujado',17,muted)
 line(42,Y+102,1118,Y+102)
}
txt(42,569,'La escala cambia entre tablillas. Los porcentajes indican posición horizontal en cada calco.',19,muted)
txt(42,634,'La marca baja cambia entre dos pasajes',36,ink,700)
txt(42,674,'Pasaje 1     ·     005 antes de 099 en RRC',22,teal,700)
txt(614,674,'Pasaje 2     ·     001 antes de 004 en RRC',22,red,700)
const datos2=[
 ['Hr7',716,157,26,769,'Hr8',99,183,26,153],
 ['Pr7',63,142,25,116,'Pr7',385,142,25,439],
 ['Qr7',455,200,32,508,'Qr7',920,200,32,972]
]
for(const [i,f] of datos2.entries()){
 for(let j=0;j<2;j++){
  const [id,a,b,h,p]=f.slice(5*j,5*j+5),X=42+572*j,Y=704+i*140,z=4,col=j===0?teal:red
  txt(X,Y+58,id,24,ink,700)
  img(id.slice(0,2),[a,b,80,h],X+91,Y,z)
  const x=X+91+(p-a)*z
  line(x-14,Y+h*z+2,x+14,Y+h*z+2,col,4)
 }
}
line(42,1130,1118,1130)
txt(42,1162,'Se conservan los trazos de los calcos. La clasificación de la mano varía entre transcripciones.',19,ink)
txt(42,1194,'Fuentes     T. S. Barthel, láminas H, P y Q vía Wikimedia Commons     ·     Referencias y coordenadas en B1061–B1065',17,muted)
out.push('</g>','</svg>','')
if(verificar){
 assert.equal(recortes.length,9)
 assert.equal(previo,out.join('\n'))
 console.log('OK lamina89.svg',hash(Buffer.from(previo)))
}else fs.writeFileSync(destino,out.join('\n'))
