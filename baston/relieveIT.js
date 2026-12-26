// B26. MNHNcl, 5499, 2021. https://doi.org/10.5281/zenodo.10291413
// Derivado bajo CC BY-NC-SA 4.0. node baston/relieveIT.js archivo.glb carpeta_nueva
// Proyección de la malla como en B04, ahora con distancia al plano tangente local.
// Los píxeles sin muestra válida son grises. No hay inferencia de signos.
'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const [p,dir]=process.argv.slice(2),buf=fs.readFileSync(p)
assert.equal(require('node:crypto').createHash('sha256').update(buf).digest('hex'),'5727ff086537e2a5e484ce21a167c7f939945d83670a61c21742d75d26b1de05')
const ofs=20+buf.readUInt32LE(12),g=JSON.parse(buf.toString('utf8',20,ofs)),binary=buf.subarray(ofs+8)
fs.mkdirSync(dir)
const W=4900,H=800,d=Buffer.alloc(W*H,128)
const co=Array.from({length:6},()=>new Float32Array(W*H))
function attr(i){
 let a=g.accessors[i],v=g.bufferViews[a.bufferView],C=a.componentType===5126?Float32Array:Uint32Array
 return new C(binary.buffer,binary.byteOffset+(v.byteOffset||0)+(a.byteOffset||0),a.count*({SCALAR:1,VEC2:2,VEC3:3}[a.type]))
}
for(const {primitives:[t]} of g.meshes){
 let f=attr(t.indices),u=attr(t.attributes.TEXCOORD_0),p=attr(t.attributes.POSITION),n=attr(t.attributes.NORMAL)
 let x=[],y=[]
 for(let i=0;i<u.length/2;i++){x.push(W*(u[i*2+1]-.02)/.966);y.push(H*(.583-u[i*2])/.16)}
 for(let j=0;j<f.length;j+=3){
  let a=f[j],b=f[j+1],c=f[j+2],xa=x[a],ya=y[a],xb=x[b],yb=y[b],xc=x[c],yc=y[c]
  if(Math.min(ya,yb,yc)<-10||Math.max(xa,xb,xc)-Math.min(xa,xb,xc)>100)continue
  let det=(xb-xa)*(yc-ya)-(xc-xa)*(yb-ya)
  if(!det)continue
  for(let v=Math.max(0,Math.ceil(Math.min(ya,yb,yc)));v<=Math.min(H-1,Math.max(ya,yb,yc));v++)
   for(let h=Math.max(0,Math.ceil(Math.min(xa,xb,xc)));h<=Math.min(W-1,Math.max(xa,xb,xc));h++){
    let l=((h-xa)*(yc-ya)-(v-ya)*(xc-xa))/det,m=((v-ya)*(xb-xa)-(h-xa)*(yb-ya))/det
    if(l>=0&&m>=0&&l+m<=1)for(let k=0;k<6;k++){
      const r=k%3,z=k<3?p:n
      co[k][v*W+h]=l*z[3*b+r]+m*z[3*c+r]+(1-l-m)*z[3*a+r]
    }
   }
 }
}

const [X,Y,Z,A,B,C]=co
function valido(i) {return A[i]*A[i]+B[i]*B[i]+C[i]*C[i]>.5}
// PNG de gris, sin dependencias. Ampliación bilineal solo para mostrar las muestras.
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
function recorte(name,x0,y0,w,h,z){
 const iw=w*z,ih=h*z,dat=Buffer.alloc((iw+1)*ih)
 for(let y=0;y<ih;y++)for(let x=0;x<iw;x++){
  // Invertir el eje horizontal de las coordenadas UV para la lectura de I3.
  const rx=x0+w-.5-(x+.5)/z,ry=y0-.5+(y+.5)/z
  let a=Math.floor(rx),b=Math.floor(ry),i=b*W+a,u=rx-a,v=ry-b
  dat[y*(iw+1)+x+1]=Math.round((1-v)*((1-u)*d[i]+u*d[i+1])+v*((1-u)*d[i+W]+u*d[i+W+1]))
 }
 fs.writeFileSync(path.join(dir,name+'.png'),Buffer.concat([
  Buffer.from('89504e470d0a1a0a','hex'),
  chunk('IHDR',Buffer.concat([be(iw),be(ih),Buffer.from([8,0,0,0,0])])),
  chunk('IDAT',require('node:zlib').deflateSync(dat)),chunk('IEND',Buffer.alloc(0))
 ]))
}
for(const r of [4,8]){
 const offsets = Array.from({length:8},(_,i)=>Math.round(r*Math.cos(Math.PI*i/8))+W*Math.round(r*Math.sin(Math.PI*i/8)))
 d.fill(128)
 for(let y=r;y<H-r;y++)for(let x=r;x<W-r;x++){
  let i=y*W+x
  if(!valido(i))continue
  let s=0,n=0
  for(const t of offsets){
   let a=i+t,b=i-t
   if(!valido(a)||!valido(b))continue
   let dx=X[a]+X[b]-2*X[i],dy=Y[a]+Y[b]-2*Y[i],dz=Z[a]+Z[b]-2*Z[i]
   if(dx*dx+dy*dy+dz*dz>16)continue
   s-=(dx*A[i]+dy*B[i]+dz*C[i])/2
   n++
  }
  if(n>=6)d[i]=Math.max(0,Math.min(255,Math.round(128+s/n*(r===4?1500:740))))
 }
 fs.writeFileSync(path.join(dir,'relieve'+r+'.pgm'),Buffer.concat([Buffer.from('P5\n'+W+' '+H+'\n255\n'),d]))
 recorte('I3-final-r'+r,1408,678,168,68,4)
 if(r===4){
  recorte('I3-serie',1400,678,620,76,2)
  recorte('I3-control',2110,684,870,86,1)
  recorte('I5-sector',3900,560,820,104,1)
 }
}
