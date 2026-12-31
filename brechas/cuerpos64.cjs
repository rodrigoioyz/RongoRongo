'use strict'
// B793. node brechas/cuerpos64.cjs cotejo [--verificar]
const {extraer,loc,tabla,assert}=require('./base.cjs')
const {agrupar,tres}=require('../variantes/literal.cjs')
const {mano,puesto}=require('./alternancias64.cjs')
function compuestos(capa){
 const v=[]
 for(const {o,id,a,f} of extraer(capa,()=>true).tramos){
  for(const [,l] of agrupar(a,t=>t.g)){
   if(l.length<2||l.length!==l[0].n||l.filter(t=>mano(t.x)).length!==1)continue
   const t=l.find(z=>mano(z.x)),base=l.map(z=>z===t?'_':tres(z.x)).join('.')
   let i=0
   const literal=capa==='T'?t.raw.replace(/\d+[A-Za-z]*/g,()=>{const z=l[i++];return z===t?'_':z.f}):base
   if(capa==='T')assert.equal(i,l.length)
   v.push({capa,pos:loc(t),o,id,f,grupo:t.raw,base,literal,puesto:puesto(t),mano:t.x,
    etiqueta:t.f,x:+t.f.includes('x'),objetivos:l.filter(z=>[600,230,27].includes(z.x)).map(z=>z.f).join('+')||'-'})
  }
 }
 assert.equal(v.length,new Set(v.map(x=>x.pos)).size)
 return v
}
const mixto=a=>new Set(a.map(x=>x.mano)).size===2
function agrupa(v,clave){
 const out=[]
 for(const [base,a] of agrupar(v,x=>x[clave])){
  const mezcla=k=>[...agrupar(a,x=>x[k])].filter(([,l])=>mixto(l)).map(([id])=>id)
  const p=mezcla('o'),r=mezcla('id')
  out.push({base,puesto:a[0].puesto,n:a.length,n006:a.filter(x=>x.mano===6).length,
   n064:a.filter(x=>x.mano===64).length,mixto:+mixto(a),piezas:agrupar(a,x=>x.o).size,
   familias:agrupar(a,x=>x.f).size,mismaPieza:p.length,mismaLinea:r.length,
   piezasMixtas:p.join('+')||'-',lineasMixtas:r.join('+')||'-'})
 }
 return out
}
function main(){
 const datos=[],tipos=[],balance=[]
 for(const capa of ['T','D1','D2']){
  const v=compuestos(capa)
  datos.push(...v)
  for(const clave of capa==='T'?['base','literal']:['base']){
   for(const filtro of capa==='T'?['todo','sinX','sinXni073']:['todo']){
    const a=v.filter(x=>filtro==='todo'||!x.x&&(filtro==='sinX'||!x.base.split('.').includes('073')))
    const b=agrupa(a,clave)
    if(filtro==='todo')tipos.push(...b.map(t=>({capa,clave,...t})))
    balance.push({capa,clave,filtro,n:a.length,n006:a.filter(x=>x.mano===6).length,n064:a.filter(x=>x.mano===64).length,
     tipos:b.length,repetidos:b.filter(t=>t.n>1).length,mixtos:b.filter(t=>t.mixto).length,
     casosEnMixtos:b.filter(t=>t.mixto).reduce((s,t)=>s+t.n,0),
     mismaPieza:b.filter(t=>t.mismaPieza).length,mismaLinea:b.filter(t=>t.mismaLinea).length})
   }
  }
 }
 tabla('cuerpos64',datos)
 tabla('tipos64',tipos)
 tabla('mezcla64',balance)
}
if(require.main===module)main()
module.exports={compuestos,agrupa,mixto}
