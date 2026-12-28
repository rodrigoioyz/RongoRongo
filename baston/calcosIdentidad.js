// B157. node baston/calcosIdentidad.js Barthel_I.png [carpeta] [--verificar]
// Fuente y recuperación de píxeles de B75. Sin interpolación.
'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const [calco,dir=path.join(__dirname,'marcas')]=process.argv.slice(2).filter(v=>v!=='--verificar')
assert(calco,'Indique la ruta de Barthel_I.png')
fs.mkdirSync(dir,{recursive:true})
// Misma fuente y decodificación que B71.
const zip=require('node:zlib'),crypto=require('node:crypto')
function fuente(archivo,huella){
 const b=fs.readFileSync(archivo)
 assert.equal(crypto.createHash('sha256').update(b).digest('hex'),huella)
 return b
}
// PNG de un canal, 8 bits, sin entrelazado
const c=fuente(calco,'e5d118765309d84c2b35b69d0cc93fa35bc8ce88b41770db6199ce2968d9c90a')
const ancho=c.readUInt32BE(16),alto=c.readUInt32BE(20),bloques=[]
assert.deepEqual([ancho,alto,...c.subarray(24,29)],[2835,617,8,0,0,0,0])
for(let k=8;k<c.length;){
 const n=c.readUInt32BE(k)
 if(c.toString('ascii',k+4,k+8)==='IDAT')bloques.push(c.subarray(k+8,k+8+n))
 k+=12+n
}
const crudo=zip.inflateSync(Buffer.concat(bloques)),gris=Buffer.alloc(ancho*alto)
function paeth(a,b,c){
 const p=a+b-c,x=Math.abs(p-a),y=Math.abs(p-b),z=Math.abs(p-c)
 return x<=y&&x<=z?a:y<=z?b:c
}
for(let y=0;y<alto;y++){
 const f=crudo[y*(ancho+1)]
 assert(f<=4)
 for(let x=0;x<ancho;x++){
  const i=y*ancho+x,a=x?gris[i-1]:0,b=y?gris[i-ancho]:0,g=x&&y?gris[i-ancho-1]:0
  gris[i]=crudo[i+y+1]+[0,a,b,(a+b)>>1,paeth(a,b,g)][f]
 }
}
function crc(buf){
 let v=0xffffffff
 for(const k of buf){
  v^=k
  for(let j=0;j<8;j++)v=(v>>>1)^((v&1)?0xedb88320:0)
 }
 return (v^0xffffffff)>>>0
}
function be(v){const b=Buffer.alloc(4);b.writeUInt32BE(v);return b}
function chunk(tag,bytes){
 let block=Buffer.concat([Buffer.from(tag),bytes])
 return Buffer.concat([be(bytes.length),block,be(crc(block))])
}
function muestra(nombre,x0,y0,w,h,z){
 const iw=w*z,ih=h*z,dat=Buffer.alloc((iw+1)*ih)
 for(let y=0;y<ih;y++)for(let x=0;x<iw;x++){
  dat[y*(iw+1)+x+1]=gris[(y0+Math.floor(y/z))*ancho+x0+Math.floor(x/z)]
 }
 const png=Buffer.concat([
  Buffer.from('89504e470d0a1a0a','hex'),
  chunk('IHDR',Buffer.concat([be(iw),be(ih),Buffer.from([8,0,0,0,0])])),
  chunk('IDAT',zip.deflateSync(dat)),chunk('IEND',Buffer.alloc(0))
 ])
 const file=path.join(dir,nombre+'.png')
 if(process.argv.includes('--verificar'))assert(fs.readFileSync(file).equals(png),nombre)
 else fs.writeFileSync(file,png)
}
const recortes=[["I12-aves",1710,487,207,41,6],["I12-071-090",909,485,84,43,7],["I10-600-090",265,397,83,43,7],["I14-071-600",1636,573,102,43,7],["I1-600-071",1403,2,102,42,6],["I2-071-600",1537,45,94,43,7],["I10-700-071",1420,397,72,43,8],["I13-071-700",671,530,92,43,7],["I4-002-254",2209,133,160,43,5],["I3-076-430",320,89,161,43,5],["I7-076-670",1955,265,150,43,5],["I12-076-530",1210,485,158,43,5]]
for(const t of recortes)muestra(...t)
console.log('OK. Doce recortes de Barthel_I.png')
