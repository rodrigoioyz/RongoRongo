'use strict'
// B922. Rotar posiciones dentro de la línea. No se crean parejas a través del borde.
const {tabla}=require('./base.cjs')
const {lineas,etiqueta}=require('./vozMoko.cjs')
const {emparejar}=require('./cierresIhe.cjs')
const zonas={total:id=>true,C:id=>id[0]==='C',anverso:id=>id.startsWith('Ca'),reverso:id=>id.startsWith('Cb'),fueraC:id=>id[0]!=='C',
 sinSerie:id=>id[0]==='C'&&!['Ca10','Ca11','Ca12'].includes(id),
 sinDosSeries:id=>id[0]==='C'&&!['Ca10','Ca11','Ca12','Cb6','Cb7'].includes(id)}
const perfil={X:t=>t.piernas==='X',J:t=>t.piernas==='J',codigo:t=>t.tipo==='760',XoU:t=>t.tipo==='760'&&t.piernas!=='J'}
const V={moko:w=>etiqueta(w)==='moko',inclusivo:w=>['moko','tau','tagata'].includes(etiqueta(w)),ruga:w=>etiqueta(w)==='ruga'}
const R=[],D=[]
for(const [zona,fil] of Object.entries(zonas))for(const [rasgo,forma] of Object.entries(perfil))for(const [voz,v] of Object.entries(V))for(const r of [0,1,2,3]){
 let nG=0,nW=0,n=0,obs=0,esp=0,perfecto=1
 const ratios=new Map()
 for(const {id,y,L} of lineas.filter(t=>fil(t.id))){
  const G=L.filter(forma).map(t=>t.W)
  const W=y.flatMap((w,j)=>v(w)?[j+1]:[])
  nG+=G.length;nW+=W.length
  if(!G.length||!W.length)continue
  const z=Array.from({length:y.length},(_,j)=>emparejar(G,W.map(t=>1+(t-1+j)%y.length).sort((a,b)=>a-b),r))
  const media=z.reduce((s,x)=>s+x,0)/z.length
  const todo=z.filter(x=>x===G.length).length
  obs+=z[0];esp+=media;n++
  perfecto*=todo/z.length
  for(let d=-5;d<=5;d++)ratios.set(d,(ratios.get(d)||0)+z[(d%z.length+z.length)%z.length])
  if(zona==='total'&&r===2&&rasgo==='X'&&voz==='moko')D.push({id,G:G.length,W:W.length,obs:z[0],media:+media.toFixed(4),giros:z.length,pleno:todo})
 }
 R.push({zona,rasgo,voz,r,nG,nW,conAmbos:n,obs,media:+esp.toFixed(4),pleno:obs===nG&&nG>0?+perfecto.toPrecision(5):'-',desplazamientos:[...ratios.values()].join(' ')||'-'})
}
const pares=[]
for(const {id,L,y} of lineas){
 const b=L.filter(t=>t.tipo==='760')
 if(!b.length)continue
 const cuenta=p=>b.filter(t=>t.piernas===p).length
 pares.push({id,J:cuenta('J'),X:cuenta('X'),U:cuenta('U'),moko:y.filter(V.moko).length,ruga:y.filter(V.ruga).length})
}
tabla('giroMoko',R)
tabla('giroPorLineaMoko',D)
tabla('mezclaMoko',pares)
