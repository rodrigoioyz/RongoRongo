'use strict'
// B769. node brechas/huecos69.cjs cotejo [--verificar]
const {extraer,loc,fmt,tabla,assert}=require('./base.cjs')
const {agrupar}=require('../variantes/literal.cjs')
const conocido=id=>/^(Aa1|[HPQ][ra][45])$/.test(id)
const capas=['T','D1','D2']
function explorar(tramos,k,amplia,fuera){
 const pares=new Map()
 for(const {o,id,a} of tramos){
  if(fuera&&conocido(id))continue
  const v=[]
  for(const [i,t] of a.entries())if(![6,9].includes(t.x)&&!(amplia&&t.x===64))v.push(i)
  for(let j=k;j<=v.length-k;j++){
   const w=v.slice(j-k,j+k).map(i=>a[i].x)
   if(new Set(w).size<3)continue
   const clave=w.slice(0,k).join('.')+'|'+w.slice(k).join('.')
   const iz=v[j-1],de=v[j],gap=a.slice(iz+1,de)
   const nums=gap.map(t=>t.x===64?6:t.x)
   if(!pares.has(clave))pares.set(clave,[])
   pares.get(clave).push({o,id,clave,iz:loc(a[iz]),de:loc(a[de]),gap,nums,
    texto:fmt(a.slice(v[j-k],v[j+k-1]+1)),cadena:nums.join('.')||'0'})
  }
 }
 const grupos=[]
 for(const [clave,l] of pares){
  const por=agrupar(l,t=>t.o)
  const unicos=l.filter(t=>por.get(t.o).length===1)
  if(unicos.length<2)continue
  const familia=unicos.every(t=>'HPQ'.includes(t.o))?'HPQ':'otras'
  grupos.push({clave,familia,unicos})
 }
 return grupos
}
function evaluar(grupo,signo){
 const v=grupo.unicos.map(t=>t.nums),n=v.filter(z=>z.includes(signo)).length
 if(!n)return
 return {con:n,total:v.length,todos:+(n===v.length),vacio:+v.some(z=>!z.length),
  otro:+v.some(z=>z.length&&!z.includes(signo)),multiple:+v.some(z=>z.length>1)}
}
function main(){
 const registro=[],detalle=[],sitios=[]
 for(const capa of capas){
  const {tramos}=extraer(capa,()=>true)
  for(const filtro of ['reserva','completo'])for(const mano of ['6','6+64'])for(const k of [2,3,4]){
   const grupos=explorar(tramos,k,mano==='6+64',filtro==='reserva')
   const meta={capa,filtro,mano,k}
   for(const signo of [6,9]){
    const datos=[]
    for(const g of grupos){
     const m=evaluar(g,signo)
     if(!m)continue
     const fila={...meta,signo,familia:g.familia,marco:g.clave,...m,
      sitios:g.unicos.map(t=>t.iz+'_'+t.de+'='+t.cadena).join(' ')}
     datos.push(fila)
     detalle.push(fila)
     if(capa==='T'&&mano==='6'&&k===2&&filtro==='reserva'){
      for(const t of g.unicos)sitios.push({signo,marco:g.clave,iz:t.iz,de:t.de,interior:t.cadena,
       componentes:t.gap.map(loc).join(',')||'-',texto:t.texto})
     }
    }
    for(const zona of ['global','HPQ','otras']){
     const ok=t=>zona==='global'||t.familia===zona
     const a=datos.filter(ok),n=k=>a.filter(t=>t[k]).length
     assert.equal(a.length,n('todos')+a.filter(t=>t.vacio||t.otro).length)
     registro.push({...meta,signo,zona,marcos:grupos.filter(ok).length,conSigno:a.length,
      todos:n('todos'),algunVacio:n('vacio'),otroSinSigno:n('otro'),multiple:n('multiple')})
    }
   }
  }
 }
 tabla('huecos69',registro)
 tabla('pares69',detalle)
 tabla('lugares69',sitios)
}
if(require.main===module)main()
module.exports={explorar,evaluar,conocido}
