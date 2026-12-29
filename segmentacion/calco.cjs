'use strict'
// Se reutiliza el decodificador PNG de B170.
const assert=require('node:assert/strict'),fs=require('node:fs'),calco=process.argv[2]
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

const centros=[23,68,113,157,201,245,289,333,377,421,466,509,553,597]
function detectar(limite){
 const visitado=new Uint8Array(ancho*alto),res=centros.map(()=>[])
 for(let i=0;i<gris.length;i++){
  if(visitado[i]||gris[i]>=limite)continue
  const pila=[i];visitado[i]=1
  let a=ancho,b=0,c=alto,d=0,num=0
  while(pila.length){
   const j=pila.pop(),x=j%ancho,y=Math.floor(j/ancho)
   num++;a=Math.min(a,x);b=Math.max(b,x);c=Math.min(c,y);d=Math.max(d,y)
   for(let u=Math.max(0,x-1);u<=Math.min(ancho-1,x+1);u++)
    for(let v=Math.max(0,y-1);v<=Math.min(alto-1,y+1);v++){
     const k=v*ancho+u
     if(!visitado[k]&&gris[k]<limite){pila.push(k);visitado[k]=1}
    }
  }
  const w=b-a+1,h=d-c+1
  if(h<12||w>5||h<4*w)continue
  const dist=centros.map(y=>Math.abs(y-(c+d)/2)),fila=dist.indexOf(Math.min(...dist))
  res[fila].push({x:(a+b)/2,y:(c+d)/2,w,h,num})
 }
 return res.map(f=>f.sort((p,q)=>p.x-q.x))
}
const muestras=[128,96,160].map(umbral=>({umbral,filas:detectar(umbral)}))
// A partir de aquí se incorporan las referencias editoriales.
const comunes=require('../baston/conciliarBarras.json').coincidencias
const impresas=require('../baston/barras076.json').pares
const ref={3:[1113,1239],5:[283,371],7:[1920,2337,2379],8:[1476,1583,1822],10:[2234,2295,2355]}
for(const m of muestras){
 const por=m.filas.map((f,i)=>{
  const id='I'+(i+1),n=f.length,b=comunes.filter(t=>t.id===id).length,p=impresas[id].split(' ').filter(Boolean).length
  const estables=f.filter(t=>muestras.every(o=>o.filas[i].some(u=>Math.abs(t.x-u.x)<=3))).length
  return {id,n,b,p,estables,mas:Math.max(n-b,0),menos:Math.max(b-n,0),
   masImp:Math.max(n-p,0),menosImp:Math.max(p-n,0)}
 })
 m.por=por
 m.suma=Object.fromEntries(Object.keys(por[0]).slice(1).map(k=>[k,por.reduce((s,t)=>s+t[k],0)]))
 assert.equal(m.suma.b,96);assert.equal(m.suma.p,98)
 m.control=Object.entries(ref).flatMap(([id,a])=>a.map(x=>({id:'I'+id,x,
  candidatos:m.filas[+id-1].filter(t=>Math.abs(t.x-x)<=3).map(t=>t.x)})))
}
console.log(JSON.stringify({centros,muestras},null,2))
