'use strict'
// B1090. Node.js 24. Se necesitan pngjs 7 y los calcos solo para recortar de nuevo.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict')
const raiz=__dirname,destino=path.join(raiz,'lamina91.svg')
const verificar=process.argv.includes('--verificar')
const previo=verificar?fs.readFileSync(destino,'utf8').replace(/\r\n/g,'\n'):null
const recortes=previo?[...previo.matchAll(/base64,([a-zA-Z0-9+/=]+)/g)].map(m=>m[1]):[]
const hashes={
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
const W=1160,H=1150,ink='#142e42',muted='#465f70',teal='#006c64',red='#93401b'
const out=['<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'">',
 '<title>¿Cuál de los dos 069 de Santiago corresponde al de Q?</title>',
 '<desc>Calcos de Hr5, Pr4 y Qr4. El componente 069 de Q corresponde al primero o al segundo de H. Solo el primer encaje deja sin pareja el grupo completo 060.069.</desc>',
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
txt(44,42,'RONGORONGO     /     COMPARACIÓN DE TRES INSCRIPCIONES',16,teal,700)
txt(1000,42,'B1090',16,muted,700)
txt(42,99,'¿Cuál de los dos 069 de Santiago corresponde al de Q?',38,ink,700)
txt(44,141,'La línea verde delimita el tramo comparado. A la derecha, los puntos unen componentes de un grupo en RRC.',19,muted)
const filas=[
 ['Hr5','Gran Santiago','Hr5-003 a 005',[1,107,83,25],31,69,'060   001.069   060.069','5 componentes en 3 grupos'],
 ['Pr4','Gran San Petersburgo','Pr4-044 a 047',[640,71,74,21],669,698,'060   001   060   069','4 componentes en 4 grupos'],
 ['Qr4','Pequeña San Petersburgo','Qr4-042',[785,103,76,31],817,842,'060.001.069','3 componentes en 1 grupo']
]
filas.forEach(([id,name,place,c,start,end,code,count],i)=>{
 const y=167+i*135,z=3.55,x=457-c[2]*z/2
 line(44,y,1116,y)
 txt(44,y+43,id,26,teal,700)
 txt(44,y+75,name,18,ink,600)
 txt(44,y+101,place,17,muted)
 img(id.slice(0,2),c,x,y+63-c[3]*z/2,z)
 line(x+(start-c[0])*z,y+65+c[3]*z/2,x+(end-c[0])*z,y+65+c[3]*z/2,teal,5)
 txt(667,y+61,code,29,ink,700)
 txt(667,y+96,count,20,muted)
})
line(44,572,1116,572)
txt(44,620,'Dos correspondencias posibles sin cambiar el orden',30,ink,700)
txt(44,655,'Cada columna representa un componente de H. Las barras superiores indican los tres grupos de H.',19,muted)
const x0=165,step=100
for(const [a,b] of [[0,0],[1,2],[3,4]])line(x0+a*step,691,x0+b*step+90,691,ink,4)
const rows=[['H',['060','001','069','060','069']],['Q · A',['060','001','069','','']],['Q · B',['060','001','','','069']]]
rows.forEach(([id,codes],i)=>{
 const y=703+i*83
 txt(45,y+40,id,25,i?teal:ink,700)
 codes.forEach((c,j)=>{
  const x=x0+j*step
  out.push('<rect x="'+x+'" y="'+y+'" width="90" height="59" rx="5" fill="'+(!i?'#eaf0f4':c?'#dcf3ed':'#fcf1e9')+'"/>')
  txt(x+(c?24:35),y+39,c||'–',25,!i?ink:c?teal:red,700)
 })
})
txt(700,736,'Posiciones de H  1 · 2 · 3 · 4 · 5',20,ink,700)
txt(700,805,'A   El primer 069 tiene pareja.',20,teal,700)
txt(700,833,'Queda libre el grupo entero 060.069.',19,ink)
txt(700,888,'B   El segundo 069 tiene pareja.',20,teal,700)
txt(700,916,'Queda libre una parte de cada grupo final.',19,ink)
line(44,965,1116,965)
txt(44,1006,'P conserva un segundo 060 antes de su único 069. Al alinear las tres versiones por etapas se obtiene B.',20,ink)
txt(44,1040,'Los guiones indican posiciones sin pareja. Ninguna alineación demuestra qué versión se escribió primero.',20,ink)
txt(44,1090,'Calcos de T. S. Barthel (1958) vía Wikimedia Commons. Recortes ampliados a la misma escala digital.',17,muted)
txt(44,1118,'Los códigos siguen el catálogo RRC. Los dibujos y las transcripciones son interpretaciones de las superficies.',17,muted)
out.push('</g>','</svg>','')
if(verificar){
 assert.equal(recortes.length,3)
 assert.equal(previo,out.join('\n'))
 console.log('OK lamina91.svg',hash(Buffer.from(previo)))
}else fs.writeFileSync(destino,out.join('\n'))
