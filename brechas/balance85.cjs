'use strict'
// B1026. Exploración posterior al recuento de intervalos de B1024.
// node brechas/balance85.cjs cotejo [--verificar]
const {datos,ed,unicos,familias,unir,agrupar,semilla,tabla,assert}=require('./marcas85.cjs')
const {continuo,sec,es3,pos}=require('./intervalos85.cjs')
const total=[],ejemplos=[],extension=[]
const visibles=s=>s.map((t,i)=>({...t,i})).filter(t=>!es3(t))
function dos(c,ss,d,fuera){
 const a=[]
 for(const s of ss){
  if(fuera&&semilla(s[0].id))continue
  const v=visibles(s)
  for(let j=d;j+d<v.length;j++){
   const b=v.slice(j-d,j+d+1)
   if(new Set(b.map(t=>t.f)).size<3)continue
   const t=v[j],x=t.i-v[j-1].i-1,y=v[j+1].i-t.i-1
   a.push({id:t.id,k:sec(b),ref:pos(t),x,y,n:x+y})
  }
 }
 const out={c,d,fuera,compartidos:0,con3:0,uniformes:0,cambiaSuma:0,mismaSumaOtraPosicion:0,entreFamiliasConBalance:0}
 for(const [k,L] of agrupar(a,t=>t.k)){
  const w=unicos(L)
  if(w.length<2)continue
  out.compartidos++
  if(!w.some(t=>t.n))continue
  out.con3++
  const variable=new Set(w.map(t=>t.n)).size>1
  const igual=new Set(w.map(t=>t.x+','+t.y)).size===1
  if(igual){out.uniformes++;continue}
  const entre=+(familias(w)>1)
  if(variable)out.cambiaSuma++
  else{out.mismaSumaOtraPosicion++;out.entreFamiliasConBalance+=entre}
  ejemplos.push({c,d,fuera,bases:k,centro:unir(w,t=>t.ref),cuentas:unir(w,t=>t.x+','+t.y),
   sumas:unir(w,t=>t.n),balance:+!variable,entre})
 }
 assert.equal(out.con3,out.uniformes+out.cambiaSuma+out.mismaSumaOtraPosicion)
 total.push(out)
}
// Extender el contexto común por ambos lados hasta el primer desacuerdo de base o corte.
function ampliar(anclas){
 const w=anclas.map(a=>{
  const s=datos.RRC.map(continuo).find(L=>L.some(t=>pos(t)===a))
  const v=visibles(s),j=v.findIndex(t=>pos(t)===a)
  assert(j>=0);return {a,s,v,j}
 })
 const coincide=i=>w.every(t=>t.v[t.j+i])&&new Set(w.map(t=>t.v[t.j+i].f)).size===1
 assert(coincide(0))
 let iz=0,de=0
 while(coincide(iz-1))iz--
 while(coincide(de+1))de++
 for(const {a,v,j,s} of w){
  const b=v.slice(j+iz,j+de+1),r=s.slice(b[0].i,b.at(-1).i+1)
  const cuentas=b.slice(1).map((t,i)=>t.i-b[i].i-1)
  const n=r.filter(es3).length
  assert.equal(n,cuentas.reduce((x,y)=>x+y,0))
  extension.push({ancla:a,desde:pos(b[0]),hasta:pos(b.at(-1)),anterior:v[j+iz-1]?.f??'-',
   bases:sec(b),posterior:v[j+de+1]?.f??'-',cuentas:cuentas.join(' '),n,total:r.length,secuencia:sec(r)})
 }
}
for(const c of ed){
 const ss=datos[c].map(continuo)
 for(const fuera of [0,1])for(const d of [2,3,4,5,6])dos(c,ss,d,fuera)
}
ampliar(['Hr3-036:1','Pr3-029:3','Qr3-024:1'])
assert.deepEqual(extension.map(t=>[t.n,t.total]),[[6,17],[6,17],[6,17]])
tabla('balance85',total)
tabla('vecinos85',ejemplos)
tabla('extension85',extension)
