'use strict'
const {clases,capas,seq,fmt,loc,assert,guardar}=require('./base.cjs')
// Dos o tres números por ancla. Máximo un componente interno omitido en cada
// ancla de cada inscripción, siempre legible. Ningún número interno del
// pasaje enmascarado se emplea al escoger los flancos.
function indice(a,n,salto){
 const map=new Map()
 for(let i=0;i<a.length;i++)for(let j=n;j<=n+salto;j++){
  const v=a.slice(i,i+j)
  if(v.length!==j||v.some(t=>!t.x))continue
  for(let k=1;k<(j===n?2:j-1);k++){
   const clave=v.filter((t,h)=>j===n||k!==h).map(t=>t.x).join('.')
   if(!map.has(clave))map.set(clave,new Map())
   map.get(clave).set(i+':'+(i+j),{i,f:i+j})
  }
 }
 return map
}
const unico=(map,key)=>map.get(key)?.size===1?[...map.get(key).values()][0]:null
const filas=[],pasajes=[]
for(const c of clases){
 const completo=letra=>capas[c].filter(([id])=>id[0]===letra).flatMap(([,a])=>a)
 const Q=completo('Q')
 for(const [linea,remate] of [['Qr8',[607,74]],['Qv3',[607,74]],['Qv4',[380,1]]]){
  const id=c==='D2'?linea.replace('r','a').replace('v','b'):linea
  const p=Q.findIndex((t,i)=>t.id===id&&seq(Q,i,[28,95]))
  const l=Q.findIndex((t,i)=>i<p&&t.id===id&&t.g===Q[p-1].g)
  const r=Q.findIndex((t,i)=>i>p&&t.id===id&&seq(Q,i,remate))+2
  assert(l>0&&p>l&&r>p&&Q[r-1].id===id)
  const fuera=Q.map((t,j)=>j>=l&&j<r?{...t,x:0}:t)
  pasajes.push({c,id,inicio:loc(Q[l]),fin:loc(Q[r-1]),enmascarado:fmt(Q.slice(l,r))})
  for(const letra of ['P','H'])for(const n of [2,3])for(const salto of [0,1]){
   const A=completo(letra),m=indice(fuera,n,salto),d=indice(A,n,salto)
   const izq=[],der=[]
   for(const k of m.keys()){
    const q=unico(m,k),a=unico(d,k)
    if(!q||!a)continue
    if(q.f<=l&&l-q.i<=16)izq.push({q,a,k})
    if(q.i>=r&&q.f-r<=16)der.push({q,a,k})
   }
   const pares=[]
   for(const u of izq)for(const v of der){
    if(v.a.i<u.a.f||v.a.i-u.a.f>60)continue
    const q=Q.slice(u.q.f,v.q.i),a=A.slice(u.a.f,v.a.i)
    pares.push({u,v,q,a})
   }
   // Intervalo más estrecho en Q, después el más estrecho en el otro
   // texto. Los recuentos incluyen las alternativas y nunca son votos.
   pares.sort((x,y)=>x.q.length-y.q.length||x.a.length-y.a.length)
   const fila={c,id,con:letra,n,salto,izq:izq.length,der:der.length,pares:pares.length}
   let res={bordeI:'',bordeD:'',Qiz:'',Qder:'',otroIz:'',otroDer:'',enQ:'',enOtro:'',delta:''}
   if(pares.length){
    const {u,v,q,a}=pares[0]
    const margen=(s,t)=>loc(s[t.i])+' '+fmt(s.slice(t.i,t.f))
    // D2 puede suprimir las marcas de pérdida al cambiar de línea en Q.
    const saltoQ=Q[u.q.f-1].id!==Q[v.q.i].id
    const incognita=[...q,...a].some(t=>!t.x)||saltoQ
    res={bordeI:u.k,bordeD:v.k,Qiz:margen(Q,u.q),Qder:margen(Q,v.q),otroIz:margen(A,u.a),otroDer:margen(A,v.a),
     enQ:fmt(q),enOtro:fmt(a),delta:incognita?'?':q.length-a.length}
   }
   filas.push({...fila,...res})
  }
 }
}
guardar('bordes',filas)
guardar('ocultos',pasajes)
