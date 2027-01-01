'use strict'
// B1090. Node.js 24. Se necesitan pngjs 7 y los calcos solo para recortar de nuevo.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict')
const raiz=__dirname,destino=path.join(raiz,'tiras91.svg')
const verificar=process.argv.includes('--verificar')
const previo=verificar?fs.readFileSync(destino,'utf8').replace(/\r\n/g,'\n'):null
const recortes=previo?[...previo.matchAll(/base64,([a-zA-Z0-9+/=]+)/g)].map(m=>m[1]):[]
const hashes={
 Hr:'a9e45ff208e24f15c8e405f91fce77dc3062352ee58afefdc5fc407dbf41c3cd',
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
const W=1140,H=1080,ink='#142e42',muted='#465f70',teal='#006c64',red='#93401b'
const out=['<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'">',
 '<title>Dos lugares donde varía la posición de 003</title>',
 '<desc>En los calcos de H y Q se distingue 670 sin tira y con tira. En otro tramo del catálogo RRC las dos tiras junto a 095 están repartidas de distinta forma.</desc>',
 '<rect width="100%" height="100%" fill="white"/>',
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
txt(44,42,'RONGORONGO     /     LA TIRA DENTADA 003',16,teal,700)
txt(1015,42,'B1090',16,muted,700)
txt(42,100,'Una tira de diferencia junto a 670',41,ink,700)
txt(44,143,'Las líneas marcan el grupo que precede a 099 y 007. Los calcos se ampliaron a la misma escala.',21,muted)
const filas=[
 ['Hr3','Gran Santiago',[747,54,117,25],813,831,'670','381.008.003    600.003    381.010.003    670    099    007','3 tiras'],
 ['Qr3','Pequeña San Petersburgo',[758,67,154,34],848,875,'670.003','008.381.003    600.003    381.010.003    670.003    099    007','4 tiras']
]
filas.forEach(([id,name,c,a,b,codigo,seq,n],i)=>{
 const y=174+i*215,z=4.1,x=750-((a+b)/2-c[0])*z,col=i?teal:red
 line(44,y,1096,y)
 txt(44,y+50,id,27,col,700)
 txt(44,y+83,name,18,ink,600)
 txt(44,y+123,codigo,24,col,700)
 img(id.slice(0,2),c,x,y+80-c[3]*z/2,z)
 line(x+(a-c[0])*z,y+84+c[3]*z/2,x+(b-c[0])*z,y+84+c[3]*z/2,col,5)
 txt(46,y+193,n,21,col,700)
 txt(262,y+193,seq,22,ink,600)
})
line(44,604,1096,604)
txt(44,648,'En otro tramo cambia la posición y se conserva el total',33,ink,700)
txt(44,686,'Las casillas siguen el orden de los componentes en RRC. El gris indica que no hay tira en ese lugar.',20,muted)
const filas2=[['H y Q',['256','003','095','003','']],['P',['256','','095','003','003']]]
filas2.forEach(([id,codigos],i)=>{
 const y=717+i*76
 txt(45,y+41,id,23,ink,700)
 codigos.forEach((k,j)=>{
  const x=161+j*114
  const color=k==='003'?teal:ink
  out.push('<rect x="'+x+'" y="'+y+'" width="102" height="56" rx="4" fill="'+(!k?'#ecf0f2':k==='003'?'#d7f3eb':'#e4ebf4')+'"/>')
  txt(x+(k?29:42),y+38,k||'–',25,color,700)
 })
 txt(774,y+37,i?'Dos tiras después de 095':'Una tira a cada lado de 095',21,ink,600)
})
txt(44,901,'El segundo contraste se encuentra en Hr3-036–037, Pr3-029–030 y Qr3-024–025.',20,muted)
txt(44,939,'En ambos casos desconocemos qué versión es anterior. Ninguna de las posiciones prueba una abreviación.',20,ink)
line(44,971,1096,971)
txt(44,1013,'Arriba, calcos de T. S. Barthel (1958) vía Wikimedia Commons. Los códigos de ambos cuadros siguen RRC.',18,muted)
txt(44,1046,'H y Q tienen nueve grupos consecutivos con 003 en la misma línea. P ofrece una forma incierta junto a 099.',18,muted)
out.push('</g>','</svg>','')
if(verificar){
 assert.equal(recortes.length,2)
 assert.equal(previo,out.join('\n'))
 console.log('OK tiras91.svg',hash(Buffer.from(previo)))
}else fs.writeFileSync(destino,out.join('\n'))
