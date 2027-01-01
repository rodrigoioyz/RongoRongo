'use strict'
// B918. El decodificador de los PNG y media proceden de B895.
const {tabla,assert}=require('./base.cjs')
const {a,imagen}=require('./calcosMoko.cjs')
const {casos}=require('./vecinosMoko.cjs')
const z=require('node:zlib')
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

function perfil(t){
 const {a,alto,ancho}=tinta(imagen(t.ref),128)
 const p={ref:t.ref,tipo:t.tipo,d2:casos.find(v=>v.ref===t.ref)?.x||'-',piernas:t.piernas,alto,ancho,aspecto:red(alto/ancho)}
 for(const j of [12,20,25])p['pie'+j]=red(media(a,1-j/100,1)/ancho)
 return p
}
const L=a.filter(t=>t.aislado).map(perfil)
const pieza=(t,j)=>j==='familias'&&'HPQ'.includes(t.ref[0])?'HPQ':t.ref[0]
function corte(train,k){
 const P=train.filter(t=>t.y===1),N=train.filter(t=>t.y===0)
 assert(P.length>0&&N.length>0)
 const w=[...new Set(train.map(t=>t[k]))].sort((a,b)=>a-b)
 let best=-1,list=[]
 for(let i=1;i<w.length;i++){
  const u=(w[i-1]+w[i])/2
  for(const dir of [-1,1]){
   const hit=P.filter(t=>dir*(t[k]-u)>0).length*N.length+N.filter(t=>dir*(t[k]-u)<=0).length*P.length
   if(hit>best){list=[];best=hit}
   if(hit===best)list.push({u,dir})
  }
 }
 return list[Math.floor((list.length-1)/2)]
}
const pred=[],sal=[]
const etiquetas={RRC:t=>+(t.tipo==='6.200.6'),piernas:t=>t.piernas==='U'?null:+(t.piernas==='J'),D2:t=>t.d2==='-'?null:+(t.d2===214)}
for(const [clase,f] of Object.entries(etiquetas))for(const excluir of ['pieza','familias'])for(const campo of ['pie20','pie12','pie25','aspecto']){
 const M=L.map(t=>({...t,y:f(t)})).filter(t=>t.y!==null)
 let tp=0,tn=0,pos=0
 for(const t of M){
  const train=M.filter(v=>pieza(t,excluir)!==pieza(v,excluir))
  const {u,dir}=corte(train,campo)
  const q=+(dir*(t[campo]-u)>0)
  if(q&&t.y)tp++
  if(!q&&!t.y)tn++
  pos+=t.y
  pred.push({clase,excluir,ref:t.ref,y:t.y,campo,valor:t[campo],corte:red(u),dir,q,acierto:+(t.y===q)})
 }
 sal.push({clase,excluir,campo,n:M.length,pos,neg:M.length-pos,tp,tn,ok:tp+tn,media:red((tp/pos+tn/(M.length-pos))/2)})
}
tabla('perfilMoko',L)
tabla('tasasPerfilMoko',sal)
tabla('predPerfilMoko',pred)
// Contraste visual. Aprender la clase mayoritaria por valor en las otras piezas.
const manual=[]
for(const excluir of ['pieza','familias'])for(const campo of ['cabeza','brazos','piernas','piernas2','punta','manos']){
 const V=casos.flatMap(t=>{
  const q=a.find(v=>v.ref===t.ref)
  return q&&q[campo]!=='U'?[{ref:q.ref,f:q[campo],y:+(t.x===214)}]:[]
 })
 let pos=0,neg=0,tp=0,tn=0
 for(const v of V){
  const L=V.filter(u=>pieza(v,excluir)!==pieza(u,excluir)),sub=L.filter(u=>u.f===v.f)
  const n=L.filter(u=>u.y).length,k=sub.filter(u=>u.y).length
  // Comparar frecuencias relativas de cada rasgo en 214 y 760.
  const s=k*(L.length-n)-(sub.length-k)*n
  if(!s)continue
  if(v.y){pos++;tp+=+(s>0)}else{neg++;tn+=+(s<0)}
 }
 manual.push({excluir,campo,n:pos+neg,abstenciones:casos.length-pos-neg,pos,neg,tp,tn,ok:tp+tn,media:pos&&neg?red((tp/pos+tn/neg)/2):'-'})
}
tabla('rasgosFueraMoko',manual)
