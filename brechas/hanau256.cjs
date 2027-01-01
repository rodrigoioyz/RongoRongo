'use strict'
// B1007. La hipótesis se genera en A y B. Contraste tras ampliar la muestra a todas las formas.
const {tabla,assert}=require('./base.cjs'),{L,voz}=require('./rastroHoi.cjs')
const {locales,casos,unicos}=require('./cruce256.cjs'),{repartir}=require('./huaga226.cjs')
const {imagen,git,leer}=require('./calcosMoko.cjs')
const refs=["Cv3-012","Cv3-013","Cv3-014","Cv3-015","Er8-014","Er8-015","Er8-016","Er8-017","Er8-019","Er8-020","Er8-021","Er8-022","Er8-023","Ar4-045","Ar4-046","Ar4-048","Ar4-049","Ar4-059","Ar4-060","Ar4-062","Ar4-063","Ar7-031","Ar7-033","Ar7-045","Ar7-047","Ar7-066","Ar7-068"]
const ref=leer('referencias074').filter(t=>t[0]==='RRC')
const grupos=[],A=[],B=[],R=[],V=[]
const f=x=>+x.toFixed(5)
for(const {id,g,y} of L.RRC){
 const W=y.flatMap((w,i)=>voz(w).split(' ').includes('hanau')?[i+1]:[])
 const r=ref.filter(t=>t[1]===id).map(t=>({i:g.findIndex(u=>u.ref===t[2])+1,j:+t[4]}))
 const puntos=[{i:0,j:0},...r,{i:g.length+1,j:y.length+1}]
 for(const [j,t]of g.entries()){
  const i=j+1,k=puntos.findIndex(p=>p.i>i),a=puntos[k-1],b=puntos[k]
  const q=a.j+(i-a.i)*(b.j-a.j)/(b.i-a.i)
  if(id[0]!=='C')assert.equal(q,locales.find(u=>u.t.ref===t.ref).q)
  const clase=casos.find(u=>u.ref===t.ref)?.clase||'fuera'
  const o={id,t,clase,q,lineal:t.W,H:W,y}
  grupos.push(o)
  if(t.xs.includes(256))A.push({id,ref:t.ref,raw:t.raw,clase,q:f(q),lineal:t.W,hanau:W.join(' ')||'-',d:W.length?f(Math.min(...W.map(x=>Math.abs(x-q)))):'-',voz:W.map(x=>voz(y[x-1])).join(' / ')||'-'})
 }
}
for(const [tipo,sel] of Object.entries({todos:t=>t.t.xs.includes(256),sinExtra:t=>t.t.raw==='256',con10:t=>t.t.xs.includes(256)&&t.t.xs.includes(10),D:t=>t.clase==='D',X:t=>t.clase==='X',otro200:t=>t.t.xs.includes(200)&&!t.t.xs.includes(256),otro226:t=>t.t.xs.includes(226)&&!t.t.xs.includes(256)})){
 for(const zona of ['A','B','C','E','AB','CE','ABCE'])for(const q of ['q','lineal'])for(const radio of [1,2]){
  if(['D','X'].includes(tipo)&&zona.includes('C'))continue
  const G=grupos.filter(t=>zona.includes(t.id[0])&&sel(t))
  let ac=0,media=0,con=0
  for(const id of new Set(G.map(t=>t.id))){
   const z=G.filter(t=>t.id===id),{H,y}=z[0]
   if(!H.length)continue
   con+=H.length
   for(let j=0;j<y.length;j++){
    const W={C:H.map(w=>(w-1+j)%y.length+1).sort((a,b)=>a-b)}
    const u=unicos(z.map(t=>({id,W,[q]:t[q]})),'C',q,radio)
    if(!j)ac+=u
    media+=u/y.length
   }
  }
  B.push({tipo,zona,q,radio,n:G.length,con,ac,media:f(media)})
 }
}
for(const [id,l,Lw,r,Rw,g0,w0,sujeto]of [['Er8',15,22,22,30,18,27,26],['Er8',17,24,22,30,18,27,26],['Cb3',14,21,16,23,15,22,22],['Cb3',13,20,16,23,15,22,22],['Cb3',14,21,21,29,15,22,22]]){
 for(const [min,max]of [[1,2],[0,2],[1,3]]){
  const u={id,l,Lw,r,Rw,g0,w0,sujeto,min,max,n:0,hanau:0,tagata:0,ambos:0,siguiente:0}
  repartir(l,Lw,r,Rw,min,max,w=>{
   u.n++;u.hanau+=+(w[w0]===g0);u.tagata+=+(w[sujeto]===g0);u.ambos+=+(w[w0]===g0&&w[sujeto]===g0);u.siguiente+=+(w[w0]===g0+1)
  })
  R.push(u)
 }
}
for(const [c,lineas]of Object.entries(L))for(const {id,g,y}of lineas){
 for(const t of g.filter(t=>t.xs.includes(255)||t.raw==='254aj'))V.push({c,id,G:t.g,raw:t.raw,lineal:t.W,hanau:y.flatMap((w,i)=>voz(w).split(' ').includes('hanau')?[i+1]:[]).join(' ')||'-'})
}
tabla('hanau256',A);tabla('cuerpos256',B);tabla('anclasHanau',R);tabla('variante255',V)
tabla('calcosHanau',refs.map(ref=>({ref,git:git(imagen(ref))})))
