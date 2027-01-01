'use strict'
// B944. Detección de las dos construcciones dentro de W. No usar la palabra rima como ancla.
const {datos}=require('./cierresIhe.cjs'),{tabla,assert}=require('./base.cjs')
const {glosa}=require('./tupu.cjs'),{ed}=require('./tercera003.cjs')
const con=[],pares=[],ensayos=[],mov=[]
for(const {id,y} of datos('RRC'))for(const [j,w]of y.entries()){
 const A=w.map(e=>glosa([e])||'['+e+']')
 for(let z=0;z<A.length;z++)if(A[z]==='oho'){
  const antes=A.slice(0,z),despues=A.slice(z+1)
  const vs=antes.at(-1)==='kua'&&despues[0]==='te'&&despues[1]
  const sv=antes.at(-4)==='ko'&&antes.at(-3)==='te'&&antes.at(-1)==='kua'&&antes.at(-2)
  const marco=vs?'VS':sv?'SV':'-'
  const t={id,W:j+1,pos:z+1,marco,X:vs||sv||'-',texto:A.join(' '),siguiente:y[j+1]?glosa(y[j+1]):'-'}
  mov.push(t)
  if(vs||sv)con.push(t)
 }
}
for(const X of new Set(con.map(t=>t.X))){
 const a=con.filter(t=>t.X===X),s=a.filter(t=>t.marco==='SV'),v=a.filter(t=>t.marco==='VS')
 const comun=s.filter(t=>v.some(q=>q.id===t.id)).map(t=>t.id)
 pares.push({X,SV:s.length,VS:v.length,misma:[...new Set(comun)].join('|')||'-',ref:a.map(t=>t.id+'W'+t.W).join(' ')})
}
function corte(c,g,y,L,R,a,b,W,f,min,max){
 const Q=g.filter(t=>t.g>L&&t.g<R),n=Q.length,ej={}
 let total=0,al26=0,al6=0,otro=0,receptor=0,manoYMeta=0
 function paso(i,j,r){
  if(j+(n-i)*min>b||j+(n-i)*max<b)return
  if(i===n){
   if(j!==b)return
   const u=r[W],v=W+1===b?g.find(t=>t.g===R):r[W+1],z=u.raw==='26'?'26':u.raw==='6'?'6':'otro'
   total++;al26+=+(z==='26');al6+=+(z==='6');otro+=+(z==='otro')
   const meta=v.g===Q.find(t=>t.raw==='6').g+1
   receptor+=+meta;manoYMeta+=+(z==='6'&&meta)
   const key=u.ref+'|'+v.ref
   ej[key]=(ej[key]||0)+1
   return
  }
  for(let k=min;k<=max;k++){
   for(let q=0;q<k;q++)r[j+q]=Q[i]
   paso(i+1,j+k,r)
  }
 }
 paso(0,a+1,[])
 return {c,f,L,R,a,b,W,min,max,total,al26,al6,otro,receptor,manoYMeta,casos:Object.entries(ej).map(([k,v])=>k+'='+v).join(' ')}
}
for(const c of ed){
 const {g,y}=datos(c).find(t=>t.id==='Br2'),e=c==='RRC'||c==='D2'?1:0
 assert(g.find(t=>t.g===12).x===600&&g.find(t=>t.g===15).x===430)
 assert(g.find(t=>t.g===30+e).xs.includes(2)&&g.find(t=>t.g===39+e).x===430)
 for(const [min,max]of [[1,2],[1,3],[0,2],[0,3]]){
  ensayos.push(corte(c,g,y,12,15,14,17,16,'aves',min,max))
  for(const [n,f]of [[0,'kotia'],[1,'vero'],[2,'moa']])
   ensayos.push(corte(c,g,y,30+e,37+e+n,34,42+n,38,f,min,max))
 }
}
tabla('todosOho',mov)
tabla('ordenOho',con)
tabla('mismoNombre',pares)
tabla('parBr2',ensayos)
