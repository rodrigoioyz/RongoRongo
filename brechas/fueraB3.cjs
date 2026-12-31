'use strict'
// B829. Separaciones exactas, sin puntuar el centro. No entra Aruku Kurenga.
const {tabla,assert}=require('./base.cjs')
const {corpus}=require('./anclaKokore.cjs')
// B224–225, baston/interioresMetoro.js. Es el diccionario hipotético, no un silabario.
const ref={1:6,2:47,5:[66,189],6:70,7:194,8:174,9:4,22:[77,176],53:227,60:209,63:87,70:111,80:184,280:200,600:40,670:109,700:169,739:168,755:108,770:180}
function test(g,w){
 if(g===5)return w.some((x,i)=>x===66&&w[i+1]===189)
 if(g===22)return ref[g].some(x=>w.includes(x))
 return w.includes(ref[g])
}
const filas=[],res=[],tot=[]
for(const {id,c,x,y} of corpus()){
 if(id.startsWith('B'))continue
 const q=x.map((v,j)=>v.map((t,k)=>({t,g:j+1,k:k+1})))
 if(id.startsWith('Ev'))q.reverse()
 const f=q.flat()
 for(const [i,t] of f.entries()){
  if(!t.t)continue
  function lados(d){
   const a=[]
   for(let j=1;j<=8&&f[i+d*j]?.t;j++){
    const u=f[i+d*j].t
    if(!ref[u])continue
    for(const [p,w] of y.entries()){
     if(!test(u,w))continue
     const v=p-d*j
     if(y[v])a.push({j:d*j,u,p:p+1,v})
    }
   }
   return a
  }
  const l=lados(-1),r=lados(1)
  const opciones=new Map()
  for(const a of l)for(const b of r){
   if(a.v!==b.v)continue
   if(!opciones.has(a.v))opciones.set(a.v,[])
   opciones.get(a.v).push(a.u+'@'+a.p+'..'+b.u+'@'+b.p)
  }
  const n=opciones.size,v=n===1?[...opciones.keys()][0]:null
  const voz=d=>v!==null&&y[v+d]?+y[v+d].includes(76):'-'
  const h={c,id,ref:id+'#'+t.g+'.'+t.k,componente:i+1,x:t.t,n,
   w:v===null?'-':v+1,anclas:v===null?'-':opciones.get(v).join(','),codigos:v===null?'-':y[v].join('.'),
   antes:voz(-1),maro:voz(0),despues:voz(1)}
  tot.push(h)
  if(t.t===3||h.maro===1)filas.push(h)
 }
}
for(const c of ['D1','D2'])for(const o of ['A','C','E','ACE']){
 const r=tot.filter(t=>t.c===c&&o.includes(t.id[0]))
 for(const tipo of ['003','otros']){
  const a=r.filter(t=>(t.x===3)===(tipo==='003'))
  const b=a.filter(t=>t.n===1)
  assert(b.every(t=>t.antes!=='-'&&t.despues!=='-'))
  res.push({c,o,tipo,total:a.length,sin:a.filter(t=>t.n===0).length,multiples:a.filter(t=>t.n>1).length,
   localizados:b.length,antes:b.filter(t=>t.antes).length,maro:b.filter(t=>t.maro).length,despues:b.filter(t=>t.despues).length,
   destinos:new Set(b.map(t=>t.id+'#'+t.w)).size,lineas:new Set(b.map(t=>t.id)).size})
 }
}
tabla('fueraB3',res)
tabla('lugaresFueraB3',filas)
