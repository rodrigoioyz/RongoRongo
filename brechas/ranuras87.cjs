'use strict'
const {datos,ed,unicos,familias,unir,agrupar,num,tabla,assert}=require('./marcas85.cjs')
const {continuo,sec,clase,pos}=require('./intervalos85.cjs')
const {keys,m,val,key,familia}=require('./basesAccion.cjs')
const externos=keys.filter(k=>!'ABCE'.includes(k[0]))
// B1044–1046. Comparar con y sin una sola inserción entre los mismos flancos.
const resumen=[],pares=[],otras=[],controles=[]
const orden=(s,rev)=>rev?s.slice().reverse():s
const sitios=w=>unir(w,t=>pos(t)+(t.extra?'+'+pos(t.extra)+'('+t.union+')':''))
function ventanas(c,d,rev){
 const direccion=rev?'antes':'despues',sin=new Map(),con=new Map()
 const poner=(m,k,t)=>{if(!m.has(k))m.set(k,[]);m.get(k).push(t)}
 for(const L of datos[c]){
  const s=orden(continuo(L),rev)
  for(let i=d;i<s.length-d;i++){
   const t=s[i],l=s.slice(i-d,i)
   if(t.f==='1')continue
   for(const salto of [0,1]){
    const r=s.slice(i+1+salto,i+1+salto+d)
    if(r.length<d||new Set(l.concat(r).map(a=>a.f)).size<Math.min(3,2*d))continue
    const k=sec(orden(rev?r:l,rev))+' | '+t.f+' | '+sec(orden(rev?l:r,rev))
    if(!salto){poner(sin,k,{...t,borde:r[0].f});continue}
    const u=s[i+1]
    if(u.f===r[0].f||u.f===t.f)continue
    const union=u.ref===t.ref?'base':u.ref===r[0].ref?'vecino':clase(u)==='suelto'?'suelto':'otro'
    poner(con,k,{...t,extra:u,union})
   }
  }
 }
 const tot={c,d,direccion,compartidos:0,con1:0,mixtos:0,bases:0,entreFamilias:0,conUnionBase:0,conUnionVecino:0,conSuelto:0,mixtos63:0}
 const bases=new Set(),cuenta=new Map()
 for(const k of new Set([...sin.keys(),...con.keys()])){
  const a=sin.get(k)||[],b=con.get(k)||[],por=agrupar(b,t=>t.extra.f)
  const filas=y=>unicos(a.filter(t=>t.borde!==y).concat(por.get(y)||[]))
  const w=filas('1'),mas=w.filter(t=>t.extra),menos=w.filter(t=>!t.extra)
  const mixto=mas.length&&menos.length
  if(w.length>=2){
   tot.compartidos++
   if(mas.length)tot.con1++
   if(mixto){
    tot.mixtos++;bases.add(w[0].f)
    tot.entreFamilias+=+(familias(w)>1)
    for(const [n,u] of [['conUnionBase','base'],['conUnionVecino','vecino'],['conSuelto','suelto']])tot[n]+=+mas.some(t=>t.union===u)
    tot.mixtos63+=+(w[0].f==='63')
   }
   if((mixto||w[0].f==='63')&&(d>=2||c==='RRC'))pares.push({c,d,direccion,x:w[0].f,marco:k,sin:sitios(menos)||'-',con:sitios(mas)||'-',familias:familias(w)})
  }
  for(const y of por.keys()){
   const z=filas(y)
   if(!z.some(t=>t.extra)||!z.some(t=>!t.extra))continue
   if(!cuenta.has(y))cuenta.set(y,{c,d,direccion,y,mixtos:0,con63:0,entreFamilias:0})
   const r=cuenta.get(y);r.mixtos++;r.con63+=+(z[0].f==='63');r.entreFamilias+=+(familias(z)>1)
   if(y!=='1'&&(mixto||z[0].f==='63'||c==='RRC'&&d===2))otras.push({c,d,direccion,x:z[0].f,y,marco:k,coincideCon1:+!!mixto,casos:sitios(z)})
  }
 }
 tot.bases=bases.size
 resumen.push(tot)
 if(d===2)controles.push(...cuenta.values())
}
for(const c of ed)for(const d of [2,1,3])for(const rev of [false,true])ventanas(c,d,rev)
tabla('barrido87',resumen)
tabla('alternan87',pares)
tabla('inserciones87',otras)
tabla('referencia87',controles)
console.log(resumen[0],pares.length,otras.length)
