'use strict'
// B741. Conservar el ensayo exploratorio de B739, con sus fallos.
// node brechas/filasE.cjs i-5.jpg [directorio_de_paginas] --verificar
// Busca máximos visuales, no calcula probabilidades ni valida lecturas.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const {read,hash,bands}=require('./fotoTori4.cjs')
const sharp=require('sharp')
const refs=[
 // clave, página, x, y, ancho, alto de la caja del dibujo en una página de 724 × 1024
 ['R36',36,321,307,84,42],['R40',40,302,247,121,37],
 ['R45a',45,160,277,113,33],['R45b',45,438,277,129,33],
 ['R47a',47,160,700,90,36],['R47b',47,256,700,82,36],
 ['R47c',47,430,700,89,36]]
function integral(raw,w,h){
 const stride=w+1,v=new Float64Array((w+1)*(h+1))
 for(let y=0;y<h;y++){
   let sum=0
   for(let x=0;x<w;x++){
     sum+=255-raw[y*w+x]
     v[(y+1)*stride+x+1]=v[y*stride+x+1]+sum
   }
 }
 return {v,stride,w,h}
}
function grid(src,x,y,w,h,nx,ny,out){
 const {v,stride}=src
 let m=0,ss=0,i=0
 for(let j=0;j<ny;j++){
  const a=y+Math.round(j*h/ny),b=y+Math.round((j+1)*h/ny)
  for(let k=0;k<nx;k++){
   const l=x+Math.round(k*w/nx),r=x+Math.round((k+1)*w/nx)
   const z=(v[b*stride+r]-v[a*stride+r]-v[b*stride+l]+v[a*stride+l])/((r-l)*(b-a))
   out[i++]=z;m+=z;ss+=z*z
  }
 }
 m/=i
 const len=Math.sqrt(Math.max(0,ss-i*m*m))||1
 for(let k=0;k<i;k++)out[k]=(out[k]-m)/len
}
async function matrix(img){
 const {data,info}=await sharp(img).removeAlpha().greyscale().raw().toBuffer({resolveWithObject:true})
 return integral(data,info.width,info.height)
}
async function generate(dir){
 const list=[]
 for(const [key,p,x,y,w,h] of refs){
  const data=fs.readFileSync(path.join(dir,'p'+p+'.jpg')),src=await matrix(data)
  assert.equal(src.w,724);assert.equal(src.h,1024)
  const ny=5,nx=Math.round(5*w/h),a=new Float64Array(nx*ny)
  grid(src,x,y,w,h,nx,ny,a)
  list.push({key,p,x,y,w,h,nx,ny,hash:hash(data),cells:Array.from(a,z=>Math.round(z*1000))})
 }
 return list
}
function scan(src,ref,areas,config){
 const {nx,ny,w,h,cells}=ref,len=Math.hypot(...cells)
 const a=cells.map(k=>k/len),b=new Float64Array(a.length),n=b.length
 const scores=[]
 for(const [zone,x0,y0,x1,y1] of areas){
  let top=[{r:-1},{r:-1}]
  for(const H of config.heights)for(const factor of config.widths){
   const W=Math.round(w/h*H*factor)
   if(W<nx||H<ny)continue
   for(let y=y0;y+H<=y1;y+=config.dy)for(let x=x0;x+W<=x1;x+=config.dx){
    grid(src,x,y,W,H,nx,ny,b)
    let f=0,r=0
    for(let i=0;i<n;i++){f+=b[i]*a[i];r+=b[n-1-i]*a[i]}
    if(f>top[0].r)top[0]={r:f,x,y,W,H}
    if(r>top[1].r)top[1]={r,x,y,W,H}
   }
  }
  for(const [i,t] of top.entries())if(t.W)scores.push({plantilla:ref.key,zona:zone,giro:i*180,x:t.x,y:t.y,ancho:t.W,alto:t.H,r:t.r.toFixed(5)})
 }
 return scores
}
const areas=bands.map(([y0,y1],i)=>['F'+(i+1),324,y0,602,y1])
const config={heights:[16,18,20,22],widths:[0.75,0.875,1,1.125,1.25],dx:1,dy:1}
async function main(){
 const image=await matrix(read(process.argv[2]))
 const list=process.argv[3]&&!process.argv[3].startsWith('--')?await generate(process.argv[3]):JSON.parse(fs.readFileSync(path.join(__dirname,'perfilesE.json'),'utf8'))
 let all=[]
 for(const ref of list){
  const s=scan(image,ref,areas,config).sort((t,u)=>u.r-t.r)
  all.push(...s)
  console.log(ref.key,s.slice(0,3).map(t=>[t.zona,t.giro,t.x,t.y,t.ancho,t.alto,t.r].join(' ')).join(' / '))
 }
 function check(file,data){
  const p=path.join(__dirname,file)
  if(process.argv.includes('--verificar'))assert.equal(fs.readFileSync(p,'utf8').replace(/\r\n/g,'\n'),data)
  else fs.writeFileSync(p,data)
 }
 check('perfilesE.json',JSON.stringify(list,null,1)+'\n')
 check('filasE.tsv',[Object.keys(all[0]),...all.map(t=>Object.values(t))].map(a=>a.join('\t')).join('\n')+'\n')
}
if(require.main===module)main().catch(e=>{console.error(e);process.exitCode=1})
module.exports={matrix,refs,scan,config,areas,grid}
