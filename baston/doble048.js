// B78. node baston/doble048.js [--verificar]
'use strict'
const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict')
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8').replace(/\r\n/g,'\n')
const src=read('../experimentos/Viento_lluvia.js')
assert.equal(require('node:crypto').createHash('sha256').update(src).digest('hex'),
 '2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const leg=g=>!!g?.length&&g.every(x=>Number.isInteger(x)&&x>0&&x!==999)
const inicio=g=>leg(g)&&g.length>1&&g.at(-1)===76
const simple=g=>leg(g)&&g.length===1?g[0]:null
const ver=g=>g?.map(x=>String(x).padStart(3,'0')).join('.')??null
function analizar(ed){
 const parejas=[],integrados=[],otrosI=[],aisladosI=[]
 for(const [l,g]of ed){
  const area=l[0]==='I'?'I':'ABCE'.includes(l[0])?'ABCE':'externo'
  for(let i=0;i<g.length;i++){
   const v=simple(g[i])
   if(v===48&&area==='I'&&simple(g[i-1])!==48&&simple(g[i+1])!==48)
    aisladosI.push({l,k:i+1,despues:ver(g[i+1]),legible:leg(g[i+1]),inicio:inicio(g[i+1])})
   if(!v||simple(g[i+1])!==v)continue
   const marco=[-2,-1,0,1,2].map(d=>g[i+d]),usable=marco.every(leg)
   const cumple=usable&&inicio(g[i-2])&&inicio(g[i+2])
   const row={area,l,k:i+1,marco:marco.map(ver),usable,cumple,
    siguiente:inicio(g[i+2]),exacto:['430.076','633.076'].includes(ver(g[i+2]))}
   if(v===48)parejas.push(row)
   else if(area==='I')otrosI.push(row)
  }
  const a=g.flatMap((w,i)=>w.length?w.map((v,j)=>({v,i,j})):[{v:null,i,j:0}])
  for(let j=0;j+1<a.length;j++){
   if(a[j].v!==48||a[j+1].v!==48)continue
   const {i}=a[j],k=a[j+1].i
   if(i!==k&&g[i].length===1&&g[k].length===1)continue
   integrados.push({area,l,k:i+1,c:a[j].j+1,ultimo:k+1,contexto:g.slice(Math.max(0,i-1),k+2).map(ver)})
  }
 }
 function resumen(z){return {pares:z.length,usables:z.filter(x=>x.usable).length,aciertos:z.filter(x=>x.cumple).length,exactos:z.filter(x=>x.cumple&&x.exacto).length}}
 const porArea=Object.fromEntries(['I','externo','ABCE'].map(a=>[a,resumen(parejas.filter(x=>x.area===a))]))
 const aislados={total:aisladosI.length,legibles:aisladosI.filter(x=>x.legible).length,
  inicio:aisladosI.filter(x=>x.inicio).length}
 return {porArea,control:resumen(otrosI),aislados,parejas,integrados,otrosI,aisladosI}
}
const salida={D1:analizar(M[0]),D2:analizar(M[1])}
if(process.argv.includes('--verificar')){
 assert.deepEqual(salida,require('./doble048.json'))
 console.log('B78 OK',salida.D1.porArea,salida.D2.porArea)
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
muestra('I14-doble048',510,572,208,44,5)
muestra('I8-doble280',416,310,165,43,6)
