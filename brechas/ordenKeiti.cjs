'use strict'
// B846. Dos órdenes del verso de Keiti con los mismos extremos de B830.
// La alternativa completa se aplica a todas las líneas, sin adaptarla a cada grupo.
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
for(const {id,c,x,y} of corpus())for(const giro of [0,1]){
 if(!id.startsWith('Ev'))continue
 const q=x.map((v,j)=>v.map((t,k)=>({t,g:j+1,k:k+1})))
 if(id.startsWith('Ev'))q.reverse()
 if(giro)for(const s of q)s.reverse()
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
  filas.push({c,id,giro,w:i+1,voz:w.join('.'),maro:+w.includes(76),solo:+(w.join('.')==='76'),n,
   pos:n===1?opciones[0].j:'-',opciones:s.join(',')||'-',anclas:opciones.map(t=>t.l.join('/')+'..'+t.r.join('/')).join(',')||'-',
   unica,hay3:+opciones.some(t=>t.t===3),antes:n===1?+(f[opciones[0].j-1].t===3):'-',
   despues:n===1?+(f[opciones[0].j+1].t===3):'-'})
 }
 for(const t of filas.slice(inicio)){
  t.mutua=+(t.n===1&&lugar.get(t.pos)===1)
  if(t.pos!=='-')t.pos++
 }
}
const S=[],U=[]
for(const c of ['D1','D2'])for(const giro of [0,1]){
 const all=filas.filter(t=>t.c===c&&t.giro===giro)
 const K=t=>t.voz.split('.').includes('123')
 for(const tipo of ['kihikihi','maro','otros','otros_fuera_Ev3_Ev7']){
  const a=all.filter(t=>tipo==='kihikihi'?K(t):tipo==='maro'?t.maro:
    !t.maro&&!K(t)&&(tipo==='otros'||!['Ev3','Ev7'].includes(t.id)))
  const b=a.filter(t=>t.mutua)
  const apoya=t=>!!ref[t.unica]&&test(t.unica,t.voz.split('.').map(Number))
  S.push({c,giro,tipo,n:a.length,unicas:a.filter(t=>t.n===1).length,mutuas:b.length,
   tres:b.filter(t=>t.unica===3).length,treinta:b.filter(t=>t.unica===30).length,
   evaluables:b.filter(t=>ref[t.unica]).length,coinciden:b.filter(apoya).length})
 }
 for(const t of all)if(K(t)||t.maro||t.mutua)U.push(t)
}
tabla('ordenKeiti',S)
tabla('lugaresKeiti',U)
// Comprobación independiente del orden por ventanas de longitud fija.
// Se puntúan referencias del recitado fuera del lugar buscado. No se puntúan ni 3 ni 123.
const F=[]
for(const {id,c,x,y} of corpus()){
 if(!['Ev3','Ev7'].includes(id))continue
 const [ini,fin,n,puntos]=id==='Ev3'?[c==='D1'?17:18,c==='D1'?16:17,29,
 [[0,711,169],[2,711,169],[3,670,109],[5,6,70]]]:[c==='D1'?29:30,29,16,
 [[1,244,28],[2,739,168],[3,1,6]]]
 const start=id==='Ev3'?ini+1:ini,end=id==='Ev3'?fin:27
 const b=x.slice(end-1,start).reverse()
 for(const giro of [0,1]){
  const a=b.flatMap(z=>giro?[...z].reverse():z)
  const w=y.slice(n-1,n-1+a.length)
  assert(puntos.every(([i,g,v])=>w[i].includes(v)))
  F.push({c,id,giro,start,end,n,orden:a.join('.'),voz:w.map(t=>t.join('.')).join('/'),
   referencias:puntos.map(([i,g,v])=>g+'@'+v).join(','),ajuste:puntos.filter(([i,g])=>a[i]===g).length,
   max:puntos.length,enKihikihi:a[w.findIndex(t=>t.includes(123))]})
 }
}
tabla('tramosKeiti',F)
