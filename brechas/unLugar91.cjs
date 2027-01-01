'use strict'
// B1082–B1084. node brechas/unLugar91.cjs cotejo [--verificar]
const {datos,ed,unicos,familias,unir,agrupar,semilla,tabla,assert}=require('./marcas85.cjs')
const {continuo,sec,clase,pos}=require('./intervalos85.cjs')
const {familia,m}=require('./basesAccion.cjs')
const modo=(t,x)=>x===0||(x===1?!semilla(t.id):familia(t.id)!=='HPQ')
const totales=[],detalle=[],cambios=[],series=[]
const cuantos=(a,f)=>a.filter(f).length
function compone(iz,x){
 const i=iz.lastIndexOf(x)
 if(i<2||iz.length-1-i<1||iz.length-1-i>3)return '-'
 const j=iz.lastIndexOf(x,i-1)
 return j>=0&&i-j>=2&&i-j<=4?(i-j-1)+'+'+(iz.length-1-i):'-'
}
function construir(listas,l,r,inv){
 const mapa=new Map()
 for(const tramo of listas){
  const a=inv?tramo.slice().reverse():tramo
  for(let i=l;i+r<=a.length;i++)for(let n=0;n<=1&&i+r+n<=a.length;n++){
   const iz=a.slice(i-l,i),de=a.slice(i+n,i+n+r)
   if(new Set(iz.concat(de).map(z=>z.f)).size<3)continue
   const x=n?a[i].f:''
   if(x===iz.at(-1).f||x===de[0].f)continue
   const k=sec(iz)+' _ '+sec(de)
   if(!mapa.has(k))mapa.set(k,[])
   mapa.get(k).push({id:a[i].id,x,iz,de,t:n?a[i]:null})
  }
 }
 const marcos=[]
 for(const [k,w] of mapa){
  if(w.length<2)continue
  const grupos=agrupar(w,t=>t.x)
  for(const [x,con] of grupos){
   if(!x)continue
   const todos=con.concat(grupos.get('')||[])
   if(todos.length<2)continue
   const dist=compone(con[0].iz.map(z=>z.f),x)
   marcos.push({k,x,dist,todos})
  }
 }
 return marcos
}
function evaluar(marcos,fuera){
 const rows=[]
 for(const {k,x,dist,todos} of marcos){
  const w=unicos(todos.filter(t=>modo(t,fuera)))
  if(w.length<2||!w.some(t=>t.x))continue
  const dif=+w.some(t=>!t.x),entre=+(familias(w)>1)
  const conf=t=>m[t.ref]?.confidence??'-'
  rows.push({x,marco:k,separacion:dist,serie:+(dist!=='-'),dif,entre,
   soportes:w.map(t=>t.id[0]).sort().join(''),
   lugares:unir(w,t=>t.t?pos(t.t):pos(t.iz.at(-1))+'>'+pos(t.de[0])),
   papel:unir(w,t=>t.t?clase(t.t):'vacio'),
   confianzaRRC:unir(w,t=>t.t?conf(t.t):conf(t.iz.at(-1))+'>'+conf(t.de[0]))})
 }
 return rows
}
function resumen(u){
 const s=u.filter(t=>t.serie),a=s.filter(t=>t.x==='3'),b=u.filter(t=>!t.serie)
 return {marcos:u.length,discrepan:cuantos(u,t=>t.dif),series:s.length,seriesDif:cuantos(s,t=>t.dif),
  seriesEntre:cuantos(s,t=>t.entre),seriesEntreDif:cuantos(s,t=>t.entre&&t.dif),
  series3:a.length,series3Dif:cuantos(a,t=>t.dif),resto:b.length,restoDif:cuantos(b,t=>t.dif)}
}
function probar(){
 const mk=(id,s)=>s.split(' ').map((f,i)=>({id,ref:id+'#'+(i+1),f,k:1,n:1}))
 const base='600 3 381 10 3 670 ',cola='99 7'
 const a=mk('Hr3',base+cola),b=mk('Qr3',base+'3 '+cola),d=mk('Db2',base+'3 '+cola)
 const prueba=(L,f=0)=>evaluar(construir(L,6,2,0),f).filter(v=>v.x==='3'&&v.serie)
 assert.equal(prueba([a,b])[0].dif,1)
 assert.equal(prueba([a,b])[0].separacion,'2+1')
 assert.equal(prueba([b,d])[0].dif,0)
 assert.equal(prueba([a,b],1).length,0)
 assert.equal(prueba([a,a,b]).length,0)
 assert.equal(prueba([a,b,mk('Sr1',base+'4 '+cola)])[0].soportes,'HQ')
 assert.equal(prueba([a,b.slice(0,-1),b.slice(-1)]).length,0)
 assert.equal(prueba([a,mk('Pr3',base+'3 3 '+cola)]).length,0)
 assert.equal(compone('3 3 5 7 8'.split(' '),'3'),'-')
 assert.equal(compone('3 6 3 5 7 8 1'.split(' '),'3'),'-')
}
if(require.main===module){
 probar()
 for(const c of ed){
  const listas=datos[c].map(continuo)
  for(const [l,r,inv] of [[6,2,0],[4,2,0],[8,2,0],[6,3,0],[6,2,1]]){
   const M=construir(listas,l,r,inv)
   for(const fuera of [0,1,2]){
    const u=evaluar(M,fuera),d={c,l,r,inv,fuera}
    totales.push({...d,...resumen(u)})
    if(fuera)continue
    for(const row of u){
     if(c==='RRC'&&l===6&&r===2&&!inv)detalle.push(row)
     if(row.serie)series.push({...d,...row})
     if(row.dif&&l===6&&r===2&&!inv)cambios.push({c,...row})
    }
   }
  }
 }
 assert(detalle.some(t=>t.serie&&t.dif&&t.lugares.includes('Hr3-050')&&t.lugares.includes('Qr3-038')))
 tabla('recuento91',totales)
 tabla('principal91',detalle)
 tabla('series91',series)
 tabla('cambios91',cambios)
}
module.exports={construir,evaluar,compone}
