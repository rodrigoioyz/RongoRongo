'use strict'
// B791. node brechas/alternancias64.cjs cotejo [--verificar]
const {extraer,loc,fmt,tabla,assert}=require('./base.cjs')
const {agrupar}=require('../variantes/literal.cjs')
const mano=x=>x===6||x===64
const puesto=t=>t.n===1?'solo':t.k===1?'inicio':t.k===t.n?'fin':'interior'
const suma=(a,f)=>a.reduce((s,t)=>s+f(t),0)
const red=x=>Number(x.toFixed(5))
function inventario(capa){
 const v=[]
 for(const {o,id,a,f} of extraer(capa,()=>true).tramos){
  for(const [i,t] of a.entries()){
   if(!mano(t.x))continue
   const iz=a.slice(Math.max(i-2,0),i),de=a.slice(i+1,i+3)
   const ant=iz.at(-1)?.x,sig=de[0]?.x
   v.push({capa,o,id,f,pos:loc(t),mano:t.x,etiqueta:t.f,grupo:t.raw,puesto:puesto(t),
    previo:ant??'-',siguiente:sig??'-',anterior:+(ant===73||sig===73||ant===4&&sig===132),
    iz:iz.map(z=>z.x),de:de.map(z=>z.x),texto:fmt([...iz,t,...de])})
  }
 }
 return v
}
const porPieza=x=>x.o,porSitio=x=>x.o+'_'+x.puesto
function prob(v,clave){
 const c=new Map()
 for(const [k,a] of agrupar(v,clave))c.set(k,a.filter(t=>t.mano===64).length/a.length)
 return x=>c.get(clave(x))
}
function hetero(a,p){
 const u=a.map(p)
 return 1-u.reduce((z,x)=>z*x,1)-u.reduce((z,x)=>z*(1-x),1)
}
assert.equal(hetero([0,1],x=>x),1)
assert.equal(hetero([.5,.5,.5],x=>x),.75)
function comparar(v,k){
 const centrales=v.filter(x=>x.iz.length>=k&&x.de.length>=k)
 const p=prob(v,porPieza),q=prob(v,porSitio)
 const filas=[]
 for(const [marco,l] of agrupar(centrales,x=>x.iz.slice(-k).join('.')+'|'+x.de.slice(0,k).join('.'))){
  const d=agrupar(l,porPieza),a=l.filter(t=>d.get(t.o).length===1)
  if(a.length<2)continue
  assert.equal(new Set(a.map(porPieza)).size,a.length)
  const f=[...new Set(a.map(x=>x.f))],prim=a[0]
  assert(a.every(x=>x.anterior===prim.anterior))
  filas.push({capa:prim.capa,k,marco,tradicion:f.length===1?f[0]:'distintas',anterior:prim.anterior,
   vecinoMano:+[...prim.iz.slice(-k),...prim.de.slice(0,k)].some(mano),
   n:a.length,excluidos:l.length-a.length,mixto:+(new Set(a.map(x=>x.mano)).size>1),
   mismoPuesto:+(new Set(a.map(x=>x.puesto)).size===1),
   e1:hetero(a,p),e2:hetero(a,q),lugares:a.map(x=>x.pos+'='+x.etiqueta+'_'+x.puesto).join(' '),
   tramos:a.map(x=>x.texto).join(' / ')})
 }
 return filas
}
function main(){
 const detalle=[],resumen=[],censo=[]
 for(const capa of ['T','D1','D2']){
  const v=inventario(capa)
  for(const [k,a] of agrupar(v,porSitio))censo.push({capa,pieza:a[0].o,puesto:a[0].puesto,
    n006:a.filter(x=>x.mano===6).length,n064:a.filter(x=>x.mano===64).length})
  for(const k of [2,1]){
   const filas=comparar(v,k)
   detalle.push(...filas.map(x=>({...x,e1:red(x.e1),e2:red(x.e2)})))
   for(const filtro of ['todo','sinPrevios','sinPreviosNiManos'])for(const clase of ['total','HPQ','GK','distintas']){
    const b=filas.filter(x=>(filtro==='todo'||!x.anterior&&(filtro==='sinPrevios'||!x.vecinoMano))&&
      (clase==='total'||x.tradicion===clase))
    resumen.push({capa,k,filtro,clase,marcos:b.length,mixtos:suma(b,x=>x.mixto),
     porPieza:red(suma(b,x=>x.e1)),porPiezaPuesto:red(suma(b,x=>x.e2)),
     mismoPuesto:suma(b,x=>x.mismoPuesto),mixtosMismoPuesto:suma(b,x=>x.mixto*x.mismoPuesto)})
   }
  }
 }
 tabla('puestos64',censo)
 tabla('alternancias64',detalle)
 tabla('balance64',resumen)
}
if(require.main===module)main()
module.exports={inventario,comparar,puesto,mano,prob,hetero,red,suma}
