'use strict'
// B895. Decodificación de los calcos PNG RGBA8 no entrelazados de la versión fijada.
const {tabla,assert}=require('./base.cjs')
const {datos}=require('./cierresIhe.cjs')
const {palabras,marca}=require('./marcasPunta.cjs')
const fs=require('node:fs'),path=require('node:path'),z=require('node:zlib'),{createHash}=require('node:crypto')
const png=process.argv.find(t=>t.startsWith('--png='))?.slice(6)||path.join(process.argv[2],'RRC-64%')
function paeth(a,b,c){
 const p=a+b-c,x=Math.abs(p-a),y=Math.abs(p-b),w=Math.abs(p-c)
 return x<=y&&x<=w?a:y<=w?b:c
}
function tinta(b,lim){
 const w=b.readUInt32BE(16),h=b.readUInt32BE(20),chunks=[]
 assert.deepEqual([...b.slice(24,29)],[8,6,0,0,0])
 for(let i=8;i<b.length;){
  const n=b.readUInt32BE(i)
  if(b.toString('ascii',i+4,i+8)==='IDAT')chunks.push(b.slice(i+8,i+8+n))
  i+=12+n
 }
 const src=z.inflateSync(Buffer.concat(chunks)),out=[]
 assert(src.length===(4*w+1)*h)
 let prev=Buffer.alloc(w*4),j=0,x0=w,x1=-1
 for(let y=0;y<h;y++){
  const f=src[j++],row=Buffer.alloc(4*w)
  assert(f<=4)
  for(let i=0;i<row.length;i++){
   const l=i>=4?row[i-4]:0,u=prev[i],c=i>=4?prev[i-4]:0
   const v=f===0?0:f===1?l:f===2?u:f===3?Math.floor((l+u)/2):paeth(l,u,c)
   row[i]=(src[j++]+v)&255
  }
  let min=w,max=-1
  for(let x=0;x<w;x++){
   const i=x*4
   const gris=(row[i]+row[i+1]+row[i+2])/3
   if(row[i+3]*(255-gris)/255>=lim){min=Math.min(min,x);max=x}
  }
  const ancho=Math.max(0,max-min+1)
  if(ancho){x0=Math.min(x0,min);x1=Math.max(x1,max)}
  out.push(ancho)
  prev=row
 }
 const a=out.slice(out.findIndex(Boolean),out.findLastIndex(Boolean)+1)
 assert(a.length>0)
 return {a,alto:a.length,ancho:x1-x0+1}
}
const med=v=>{const L=v.slice().sort((a,b)=>a-b);return L.length?(L[(L.length-1)>>1]+L[L.length>>1])/2:null}
const red=v=>v===null?'-':+v.toFixed(5)
function media(a,l,h){
 const v=a.filter((_,i)=>(i+.5)/a.length>=l&&(i+.5)/a.length<h)
 return v.reduce((s,t)=>s+t,0)/v.length
}
const por=[],res=[],pr=[],lex=[],P=datos('RRC')
for(const {id,g,y} of P)for(const t of g){
 if(!['4','10','22','45','53'].includes(t.raw))continue
 const b=fs.readFileSync(path.join(png,t.ref[0],t.ref+'.png'))
 const git=createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex')
 const L=y.slice(Math.max(0,t.W-3),t.W+2).map(palabras)
 const cerca=w=>L.some(a=>a.some((v,i)=>v===w&&marca(a,i)==='nominal'))
 const clase=cerca('ihe')?cerca('hokohuki')?'ambas':'ihe':cerca('hokohuki')?'hokohuki':'ninguna'
 const {a,alto,ancho}=tinta(b,128)
 const central=media(a,.45,.55),fila={id,G:t.g,ref:t.ref,git,x:t.x,centro:t.W,clase,alto,ancho,aspecto:red(alto/ancho)}
 for(const d of [8,12,20]){
  const l=(d-4)/100,h=(d+4)/100,arr=media(a,l,h),aba=media(a,1-h,1-l)
  // Ba1-022 tiene una interrupción de trazo en la banda superior secundaria del 20 %.
  assert(aba>0&&central>0&&(arr>0||t.ref==='Ba1-022'&&d===20&&arr===0))
  fila['c'+d]=red(arr/aba)
  if(d===12)Object.assign(fila,{arr:red(arr),centroPx:red(central),aba:red(aba),arrMed:red(arr/central),abaMed:red(aba/central)})
 }
 por.push(fila)
}
assert(por.length===158)
for(const x of [4,10,22,45,53]){
 const R=por.filter(t=>t.x===x)
 for(const obj of ['A','B','C','E','total']){
  const A=R.filter(t=>obj==='total'||t.id[0]===obj)
  if(!A.length)continue
  const f={x,obj,n:A.length,menos:A.filter(t=>t.c12<1).length}
  for(const k of ['aspecto','c8','c12','c20','arrMed','abaMed'])f[k]=red(med(A.map(t=>t[k])))
  res.push(f)
  if(x!==4)continue
  const J=A.filter(t=>t.clase==='ihe'),H=A.filter(t=>t.clase==='hokohuki')
  const par=J.flatMap(u=>H.map(v=>u.c12-v.c12))
  lex.push({obj,ihe:J.length,hokohuki:H.length,ambas:A.filter(t=>t.clase==='ambas').length,
   ninguna:A.filter(t=>t.clase==='ninguna').length,medI:red(med(J.map(t=>t.c12))),medH:red(med(H.map(t=>t.c12))),
   pares:par.length,menorI:par.filter(x=>x<0).length,mayorI:par.filter(x=>x>0).length})
 }
}
for(const obj of ['A','B','C','E'])for(const d of [8,12,20]){
 const k='c'+d,R=por.filter(t=>t.id[0]!==obj),L=por.filter(t=>t.id[0]===obj)
 const m=x=>med(R.filter(t=>t.x===x).map(t=>t[k]))
 const umbral=(m(4)+m(22))/2
 const a=L.filter(t=>t.x===4),b=L.filter(t=>t.x===22)
 const va=a.filter(t=>t[k]<umbral).length,vb=b.filter(t=>t[k]>=umbral).length
 pr.push({obj,d,umbral:red(umbral),n4:a.length,ac4:va,n22:b.length,ac22:vb,eq:red((va/a.length+vb/b.length)/2)})
}
tabla('perfilPunta',por)
tabla('medianasPunta',res)
tabla('predicePerfil',pr)
tabla('vozPerfil',lex)
