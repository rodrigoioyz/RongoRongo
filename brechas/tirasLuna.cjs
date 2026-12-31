'use strict'
// B845. Una tira a cada lado o dos juntas. Contraste con la etiqueta 030.
// Tres mediciones diferentes: orden local, recuentos de línea y posición por vecinos.
const {tabla,assert}=require('./base.cjs')
const {D}=require('./voz062.cjs')
const {ed}=require('./tercera003.cjs')
const {grupos}=require('./personasMaro.cjs')
const {corpus}=require('./anclaKokore.cjs')
const graf=[],oral=[],cuentas=[],totales=[]
for(const {id,y} of D){
 const u=y.flatMap((w,i)=>w.filter(x=>[40,123,77,76,6].includes(x)).map(x=>({x,w:i+1})))
 for(const [i,t] of u.entries()){
  const q=u.slice(i,i+5)
  if(t.x!==40||q[4]?.x!==6||q[4].w-t.w>4)continue
  if(q.slice(1,4).map(t=>t.x).sort((a,b)=>a-b).join('.')!=='76.77.123'&&
     q.slice(1,4).map(t=>t.x).sort((a,b)=>a-b).join('.')!=='77.123.123')continue
  oral.push({id,desde:t.w,hasta:q[4].w,filtrado:q.map(t=>t.x).join('.'),completo:y.slice(t.w-1,q[4].w).map(v=>v.join('.')).join('/')})
 }
 for(const c of ed){
  const a=grupos(c,id)
  for(let i=0;i+3<a.length;i++){
   const q=a.slice(i,i+4),s=q.map(t=>t.x).join('.')
   if(['3.40.3.50','40.3.3.50','3.3.40.50'].includes(s))
    graf.push({c,id,inicio:q[0].ref,fin:q.at(-1).ref,s,anterior:a[i-1]?.x||'-',
     formas:q.filter((t,j)=>!j||q[j-1].g!==t.g).map(t=>t.raw).join('/')})
  }
  const G=a.filter(t=>t.x===3||t.x===30),V=y.flat().filter(t=>t===76||t===123)
  if(!G.length&&!V.length)continue
  const n3=G.filter(t=>t.x===3).length,n30=G.length-n3,n76=V.filter(t=>t===76).length,n123=V.length-n76
  cuentas.push({c,id,n3,n30,n76,n123,totalG:G.length,totalV:V.length,
   ajusteSeparado:+(n3===n76&&n30===n123),ajusteSuma:+(G.length===V.length)})
 }
}
for(const c of ed)for(const o of ['ABCE','ABE','E','C','B','A']){
 const R=cuentas.filter(t=>t.c===c&&o.includes(t.id[0])&&t.n123)
 const S=R.filter(t=>t.id!=='Cb10'&&t.id!=='Cb12')
 for(const [sinPar,L] of [[0,R],[1,S]])totales.push({c,o,sinPar,n:L.length,
  con3:L.filter(t=>t.n3).length,con30:L.filter(t=>t.n30).length,
  alguna:L.filter(t=>t.totalG).length,separado:L.filter(t=>t.ajusteSeparado).length,suma:L.filter(t=>t.ajusteSuma).length})
}
tabla('ordenTiras',graf)
tabla('ordenOral',oral)
tabla('cuentasTiras',cuentas)
tabla('controlTiras',totales)
// Aplicar el criterio de B830 al índice 123. Se conservan los demás W al medir unicidad.
// B224–225, baston/interioresMetoro.js. Es el diccionario hipotético, no un silabario.
const ref={1:6,2:47,5:[66,189],6:70,7:194,8:174,9:4,22:[77,176],53:227,60:209,63:87,70:111,80:184,280:200,600:40,670:109,700:169,739:168,755:108,770:180}
function test(g,w){
 if(g===5)return w.some((x,i)=>x===66&&w[i+1]===189)
 if(g===22)return ref[g].some(x=>w.includes(x))
 return w.includes(ref[g])
}
const filas=[]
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
const K=filas.filter(t=>t.voz.split('.').includes('123'))
assert.equal(K.length,66)
tabla('vecinosKihikihi',K)
