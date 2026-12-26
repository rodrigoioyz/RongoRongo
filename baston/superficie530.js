// B04. Inspección del modelo de MNHNcl (2021), https://doi.org/10.5281/zenodo.10291413
// node baston/superficie530.js archivo.glb carpeta_nueva
// Sin dependencias externas. La imagen PGM solo visualiza la componente z de las normales.
// La textura y la proyección derivan del modelo bajo CC BY-NC-SA 2.0.
// No hay reconstrucción de píxeles perdidos ni identificación automática de signos.
'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const [p,dir]=process.argv.slice(2),buf=fs.readFileSync(p)
assert.equal(require('node:crypto').createHash('sha256').update(buf).digest('hex'),'5727ff086537e2a5e484ce21a167c7f939945d83670a61c21742d75d26b1de05')
const ofs=20+buf.readUInt32LE(12),g=JSON.parse(buf.toString('utf8',20,ofs)),binary=buf.subarray(ofs+8)
fs.mkdirSync(dir)
let tex=g.bufferViews[g.images[0].bufferView]
fs.writeFileSync(path.join(dir,'color.jpg'),binary.subarray(tex.byteOffset,tex.byteOffset+tex.byteLength))
const W=4900,H=800,d=Buffer.alloc(W*H,128)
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
    if(l>=0&&m>=0&&l+m<=1)d[v*W+h]=Math.min(255,Math.max(0,128+750*(l*n[3*b+2]+m*n[3*c+2]+(1-l-m)*n[3*a+2])))
   }
 }
}
fs.writeFileSync(path.join(dir,'normales.pgm'),Buffer.concat([Buffer.from('P5\n'+W+' '+H+'\n255\n'),d]))
