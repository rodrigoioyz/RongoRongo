// B71. Node 18+. Usa el PNG de la lámina de Barthel y los PGM de B26.
// Relieves derivados del modelo 5499, MNHNcl. CC BY-NC-SA 4.0.
// https://doi.org/10.5281/zenodo.10291413
'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const zip=require('node:zlib'),crypto=require('node:crypto')
const [calco,carpeta,dir]=process.argv.slice(2)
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
// Mayor número de píxeles oscuros en UNA columna dentro de cada ventana.
// Las ventanas se eligieron viendo el calco. No es un detector de barras.
const casos=[
 ['I7 #9',1919,1922,274,306],['I7 #11',2336,2339,274,306],['I7 #12',2378,2381,274,306],
 ['I8 #8',1475,1478,315,350],['I8 #9',1580,1586,315,350],['I8 #10',1821,1823,315,350],
 ['I10 #4',2233,2236,404,438],['I10 001',2294,2297,404,438],['I10 #5',2354,2357,404,438]
]
const umbrales=[96,128,160]
const mediciones=casos.map(([id,x0,x1,y0,y1])=>{
 const medidas=umbrales.map(u=>{
  let tope=0,total=0
  for(let x=x0;x<=x1;x++){
   let n=0
   for(let y=y0;y<=y1;y++)if(gris[y*ancho+x]<u)n++
   tope=Math.max(tope,n)
   total+=n
  }
  return [tope,total]
 })
 return {id,x0,x1,y0,y1,medidas}
})
const detalle={umbrales,mediciones}
console.log(JSON.stringify(detalle))
if(process.argv.includes('--verificar'))assert.deepEqual(detalle,require('./controlBarrasI.json'))
if(!dir||dir==='--verificar')process.exit(0)
fs.mkdirSync(dir,{recursive:true})
const W=4900,H=800
let d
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
function recorte(name,x0,y0,w,h,z,impar){
 const iw=w*z,ih=h*z,dat=Buffer.alloc((iw+1)*ih)
 for(let y=0;y<ih;y++)for(let x=0;x<iw;x++){
  // I3 e I7 se invierten en x. Para I8 e I10 se invierte y.
  const rx=x0-.5+(impar?w-(x+.5)/z:(x+.5)/z),ry=y0-.5+(impar?(y+.5)/z:h-(y+.5)/z)
  let a=Math.floor(rx),b=Math.floor(ry),i=b*W+a,u=rx-a,v=ry-b
  dat[y*(iw+1)+x+1]=Math.round((1-v)*((1-u)*d[i]+u*d[i+1])+v*((1-u)*d[i+W]+u*d[i+W+1]))
 }
 fs.writeFileSync(path.join(dir,name+'.png'),Buffer.concat([
  Buffer.from('89504e470d0a1a0a','hex'),
  chunk('IHDR',Buffer.concat([be(iw),be(ih),Buffer.from([8,0,0,0,0])])),
  chunk('IDAT',require('node:zlib').deflateSync(dat)),chunk('IEND',Buffer.alloc(0))
 ]))
}


const hash={4:'fbcfd1e33fa3cef9572f02e1bf963f767db00d3e20254b89b4694286f86db01d',
 8:'39584e52d3547afde335fa80a8d8c69297237a04922eebb8f187944f81c9126b'}
for(const r of [4,8]){
 const pgm=fuente(path.join(carpeta,'relieve'+r+'.pgm'),hash[r])
 d=pgm.subarray(16)
 assert.equal(d.length,W*H)
 recorte('I7-busqueda-r'+r,50,395,1390,203,1,true)
 recorte('I8-busqueda-r'+r,2220,355,1600,188,1,false)
 recorte('I10-busqueda-r'+r,3420,226,1400,206,1,false)
}

// Calco ya orientado. Sin invertir los ejes.
function muestra(nombre,x0,y0,w,h,z){
 const iw=w*z,ih=h*z,dat=Buffer.alloc((iw+1)*ih)
 for(let y=0;y<ih;y++)for(let x=0;x<iw;x++){
  dat[y*(iw+1)+x+1]=gris[(y0+Math.floor(y/z))*ancho+x0+Math.floor(x/z)]
 }
 fs.writeFileSync(path.join(dir,nombre+'.png'),Buffer.concat([
  Buffer.from('89504e470d0a1a0a','hex'),
  chunk('IHDR',Buffer.concat([be(iw),be(ih),Buffer.from([8,0,0,0,0])])),
  chunk('IDAT',zip.deflateSync(dat)),chunk('IEND',Buffer.alloc(0))
 ]))
}
muestra('I7-calco',1880,269,556,40,3)
muestra('I8-calco',1420,311,446,40,3)
muestra('I10-calco',2195,401,194,40,6)
