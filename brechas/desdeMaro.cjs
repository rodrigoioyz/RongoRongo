'use strict'
// B830. Inversión de B829. Se oculta el segmento y se predice el componente.
const {tabla,assert}=require('./base.cjs')
const {corpus}=require('./anclaKokore.cjs')
// B224–225, baston/interioresMetoro.js. Es el diccionario hipotético, no un silabario.
const ref={1:6,2:47,5:[66,189],6:70,7:194,8:174,9:4,22:[77,176],53:227,60:209,63:87,70:111,80:184,280:200,600:40,670:109,700:169,739:168,755:108,770:180}
function test(g,w){
 if(g===5)return w.some((x,i)=>x===66&&w[i+1]===189)
 if(g===22)return ref[g].some(x=>w.includes(x))
 return w.includes(ref[g])
}
const filas=[],res=[]
for(const {id,c,x,y} of corpus()){
 const q=x.map((v,j)=>v.map((t,k)=>({t,g:j+1,k:k+1})))
 if(id.startsWith('Ev'))q.reverse()
 const f=q.flat()
 const lugar=new Map(),inicio=filas.length
 for(const [i,w] of y.entries()){
  const opciones=[]
  for(const [j,t] of f.entries()){
   if(!t.t)continue
   function lado(z){
    const a=[]
    for(let d=1;d<=8;d++){
     const u=f[j+d*z]?.t,s=y[i+d*z]
     if(!u||!s)break
     if(ref[u]&&test(u,s))a.push(u+'@'+(i+1+d*z))
    }
    return a
   }
   const l=lado(-1),r=lado(1)
   if(l.length&&r.length){
    opciones.push({...t,j,l,r})
    lugar.set(j,(lugar.get(j)||0)+1)
   }
  }
  const s=opciones.map(t=>t.g+'.'+t.k+'='+t.t)
  const n=opciones.length,unica=n===1?opciones[0].t:0
  filas.push({c,id,w:i+1,voz:w.join('.'),maro:+w.includes(76),solo:+(w.join('.')==='76'),n,
   pos:n===1?opciones[0].j:'-',opciones:s.join(',')||'-',anclas:opciones.map(t=>t.l.join('/')+'..'+t.r.join('/')).join(',')||'-',
   unica,hay3:+opciones.some(t=>t.t===3),antes:n===1?+(f[opciones[0].j-1].t===3):'-',
   despues:n===1?+(f[opciones[0].j+1].t===3):'-'})
 }
 for(const t of filas.slice(inicio)){
  t.mutua=+(t.n===1&&lugar.get(t.pos)===1)
  if(t.pos!=='-')t.pos++
 }
}
for(const c of ['D1','D2'])for(const o of ['A','B','C','E','ACE','ABCE']){
 for(const tipo of ['solo','maro','otros']){
  const a=filas.filter(t=>t.c===c&&o.includes(t.id[0])&&(tipo==='otros'?!t.maro:t[tipo]))
  const b=a.filter(t=>t.n===1)
  res.push({c,o,tipo,n:a.length,sin:a.filter(t=>!t.n).length,ambiguos:a.filter(t=>t.n>1).length,
   unico:b.length,aciertos:b.filter(t=>t.unica===3).length,mutuas:b.filter(t=>t.mutua).length,mutuas3:b.filter(t=>t.mutua&&t.unica===3).length,antes:b.filter(t=>t.antes).length,despues:b.filter(t=>t.despues).length})
 }
}
assert(filas.filter(t=>t.c==='D1'&&t.solo).length===5)
tabla('desdeMaro',res)
tabla('lugaresDesdeMaro',filas.filter(t=>t.maro||t.unica===3))
