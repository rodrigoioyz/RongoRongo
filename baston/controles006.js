// B75. node baston/controles006.js [--verificar] [Barthel_I.png carpeta]
'use strict'
const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict')
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8').replace(/\r\n/g,'\n')
const src=read('../experimentos/Viento_lluvia.js')
assert.equal(require('node:crypto').createHash('sha256').update(src).digest('hex'),
 '2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
// Catálogo local para revisar todas las filas CSV de B74 y el control de B72.
// Línea impresa, D1 línea y grupo, D2 línea y grupo. No se infieren códigos de una laguna.
const cruces=[
 [1,'Ia01',98,'Ia11',98],
 [4,'Ia04',2,'Ia8',2],
 [4,'Ia04',98,'Ia8',94],
 [6,'Ia06',30,'Ia6',28],
 [9,'Ia09',54,'Ia3',53],
 [12,'Ia12',98,'Ia14',96],
 [14,'Ia14',116,'Ia12',114]
]
function ventana(d,l,k){
 const g=M[d].find(x=>x[0]===l)[1], t=a=>a.map(n=>String(n).padStart(3,'0')).join('.')
 return {l,k,antes:g.slice(Math.max(0,k-3),k-1).map(t),desde:g.slice(k-1,k+5).map(t)}
}
const casos=cruces.map(([I,l,k,r,j])=>({I,D1:ventana(0,l,k),D2:ventana(1,r,j)}))
// Buscar la sucesión de componentes en orden, sin saltar ceros ni atravesar renglones.
function serie(ed){
 const hits=[]
 for(const [l,g] of ed){
  const z=g.flatMap((v,i)=>v.map((a,j)=>({a,G:i+1,C:j+1})))
  for(let i=0;i+2<z.length;i++){
   if(z[i].a!==430||z[i+1].a!==76||z[i+2].a!==6)continue
   hits.push({l,G:z[i].G,C:z[i].C,grupos:g.slice(z[i].G-1,z[i].G+3)})
  }
 }
 return {lineas:ed.length,hits}
}
const salida={casos,D1:serie(M[0]),D2:serie(M[1])}
if(process.argv.includes('--verificar')){
 assert.deepEqual(salida,require('./controles006.json'))
 console.log('B75 OK')
}else console.log(JSON.stringify(salida))
const [calco,dir]=process.argv.slice(2).filter(v=>v!=='--verificar')
if(!calco)process.exit(0)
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
 fs.writeFileSync(path.join(dir,nombre+'.png'),Buffer.concat([
  Buffer.from('89504e470d0a1a0a','hex'),
  chunk('IHDR',Buffer.concat([be(iw),be(ih),Buffer.from([8,0,0,0,0])])),
  chunk('IDAT',zip.deflateSync(dat)),chunk('IEND',Buffer.alloc(0))
 ]))
}
muestra('I1-despues',1908,3,135,42,7)
muestra('I4-inicio',0,134,123,42,7)
muestra('I4-despues',2056,134,150,42,7)
muestra('I14-despues',2548,573,150,43,7)
muestra('I12-final',2460,486,270,42,4)
