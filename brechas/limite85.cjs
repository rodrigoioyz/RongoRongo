'use strict'
// B1029 · Control exploratorio. Mantener separado del protocolo B1020.
// node brechas/limite85.cjs cotejo [--verificar]
const {datos,unicos,agrupar,unir,tabla,assert}=require('./marcas85.cjs')
const {continuo,sec,es3,pos}=require('./intervalos85.cjs')
const {keys}=require('./basesAccion.cjs')
const ultimo=new Map()
for(const k of keys)ultimo.set(k.split('-')[0],k)
const siguiente=id=>id.slice(0,2)+String(+id.slice(2)+1)
const L=datos.RRC.filter(v=>'HPQ'.includes(v[0].id[0]))
const inicio=new Map(L.filter(v=>v[0].g===1).map(v=>[v[0].id,v]))
const estad=[],marcos=[],continuacion=[]
function buscar(cruzar){
 const a=[]
 let bordes=0
 for(const tramo of L){
  const fin=tramo.at(-1),otro=cruzar&&fin.ref===ultimo.get(fin.id)&&inicio.get(siguiente(fin.id))
  const s=continuo(tramo),corte=s.length
  if(otro){bordes++;s.push(...continuo(otro))}
  const v=s.map((t,i)=>({...t,i})).filter(t=>!es3(t))
  for(let j=4;j+4<=v.length;j++){
   const b=v.slice(j-4,j+4)
   if(b[0].i>=corte||new Set(b.map(t=>t.f)).size<3)continue
   const x=b[3],y=b[4],r=s.slice(x.i+1,y.i)
   assert(r.every(es3))
   a.push({id:x.id,k:sec(b.slice(0,4))+' _ '+sec(b.slice(4)),ref:pos(x)+'>'+pos(y),
    n:r.length,desde:pos(b[0]),hasta:pos(b[7]),cruza:+(b[7].i>=corte)})
  }
 }
 const z={cruzar,bordes,comunes:0,informativos:0,difieren:0,conCruce:0,diferenciasConCruce:0}
 for(const [k,g] of agrupar(a,t=>t.k)){
  const w=unicos(g)
  if(w.length<2)continue
  z.comunes++
  if(!w.some(t=>t.n))continue
  z.informativos++
  const cr=+w.some(t=>t.cruza),dif=+(new Set(w.map(t=>t.n)).size>1)
  z.difieren+=dif;z.conCruce+=cr;z.diferenciasConCruce+=cr*dif
  marcos.push({cruzar,k,intervalos:unir(w,t=>t.ref),numero:unir(w,t=>t.n),
   extremos:unir(w,t=>t.desde+'..'+t.hasta),cr,dif})
 }
 estad.push(z)
}
buscar(0);buscar(1)
assert(marcos.some(t=>t.cr&&t.dif&&t.k==='600 381 10 670 _ 99 7 600 10'))
for(const c of ['RRC','T','D1','D2'])for(const o of 'HPQ'){
 const id=o+(c==='D2'?'a3':'r3'),g={H:51,Q:39,P:['T','D1'].includes(c)?44:42}[o]
 const l=datos[c].find(a=>a.some(t=>t.id===id&&t.g===g))
 const v=l.filter(t=>t.g>=g)
 if(o==='H')v.push(...datos[c].find(a=>a[0].id===siguiente(id)&&a[0].g===1))
 const w=v.slice(0,5)
 continuacion.push({c,id,referencias:w.map(t=>t.ref).join(' '),grupos:w.map(t=>t.raw).join(' '),
  despuesDe7:w.slice(2).map(t=>t.a.join('.')).join(' ')})
}
tabla('limite85',estad)
tabla('cruces85',marcos)
tabla('continuacion85',continuacion)
