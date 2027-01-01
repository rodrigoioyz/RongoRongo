'use strict'
// B937. Solo imágenes transcritas, incluidas las tablillas sin voz. No atravesar cortes.
const {ed,ok}=require('./tercera003.cjs'),{tabla,assert}=require('./base.cjs'),{S}=require('./tupu.cjs')
const m=[],v=[],casos=[],tasa=[]
const rev=a=>a.slice().reverse(),igual=(a,b)=>a.join('.')===b.join('.')
for(const c of ed){
 const datos=[],C=[]
 for(const [id,l] of S[c]){
  const tramos=[]
  let a
  for(const t of l){
   if(!t.k){a=null;continue}
   if(t.k===1){
    if(!a){a=[];tramos.push(a)}
    a.push({ref:t.ref,raw:t.raw,xs:[]})
   }
   a.at(-1).xs.push(t.x)
  }
  for(const g of tramos)for(let i=0;i<g.length;i++){
   const t=g[i],x=t.xs
   if(x.length!==2||!x.every(ok)||x[0]===x[1])continue
   if(x.includes(6)&&(x.includes(1)||x.includes(11))){
    const q={c,id,ref:t.ref,raw:t.raw,izq:g[i-1]?.raw||'-',der:g[i+1]?.raw||'-',x,vec:[g[i-1]?.xs,g[i+1]?.xs]}
    datos.push(q)
   }
   for(let j=i+1;j<g.length;j++){
    if(!g[j].xs.every(ok))break
    const u=g[j]
    if(!igual(x,rev(u.xs)))continue
    const d=j-i,mid=g.slice(i+1,j)
    const espejo=mid.every((z,k)=>igual(z.xs,rev(mid.at(-1-k).xs)))
    const h=+(x.includes(6)&&(x.includes(1)||x.includes(11)))
    const o={c,id,ini:t.ref,fin:u.ref,raw:t.raw,otro:u.raw,d,h,espejo:+espejo}
    C.push(o)
    if(h||espejo&&d>=4)casos.push({...o,interior:mid.map(z=>z.raw).join(' ')||'-'})
   }
  }
 }
 // Los modificadores no numéricos rompen el tramo de palíndromo. Para el contraste local los sufijos h y hh se comparan aparte en B928.
 for(const [j,t]of datos.entries())for(const u of datos.slice(j+1)){
  if(!igual(t.x,rev(u.x)))continue
  const f=t.vec.map((a,k)=>a&&u.vec[k]&&a.every(ok)&&igual(a,u.vec[k])?1:0)
  v.push({c,ref:t.ref,otro:u.ref,a:[t.izq,t.raw,t.der].join(' '),b:[u.izq,u.raw,u.der].join(' '),izq:f[0],der:f[1],mismaLinea:+(t.id===u.id)})
 }
 for(const d of [1,4,6]){
  const P=C.filter(t=>t.d>=d),V=v.filter(t=>t.c===c)
  tasa.push({c,d,pares:P.length,sim:P.filter(t=>t.espejo).length,conMano:P.filter(t=>t.h).length,manoSim:P.filter(t=>t.h&&t.espejo).length,duelos:V.length,unVecino:V.filter(t=>t.izq+t.der>=1).length,dosVecinos:V.filter(t=>t.izq&&t.der).length})
 }
}
tabla('ordenSinVoz',tasa)
tabla('inversionesBarra',v)
tabla('simetriasBarra',casos)
