'use strict'
const {datos,ed,unicos,familias,unir,agrupar,num,tabla,assert}=require('./marcas85.cjs')
const {continuo,sec,clase,pos}=require('./intervalos85.cjs')
const {keys,m,val,key,familia}=require('./basesAccion.cjs')
const externos=keys.filter(k=>!'ABCE'.includes(k[0]))
// Exploración posterior a B1044. Una coincidencia cercana por ambos lados y al menos cinco en total.
// Conservar también alineaciones múltiples para inspección, sin inferencia sobre su independencia.
const hallados=[],ediciones=[]
for(const c of ed){
 const lista=[]
 for(const L of datos[c]){
  const s=continuo(L)
  for(let i=1;i<s.length-1;i++){
   if(s[i].f==='1')continue
   const uno=s[i+1].f==='1',j=i+1+Number(uno)
   if(!s[j]||s[j].f==='1')continue
   lista.push({s,i,j,uno,t:s[i],k:[s[i-1].f,s[i].f,s[j].f].join(' ')})
  }
 }
 for(const W of agrupar(lista,t=>t.k).values()){
  for(const a of W.filter(z=>z.uno))for(const b of W.filter(z=>!z.uno)){
   if(a.t.id[0]===b.t.id[0])continue
   let iz=1,de=1
   while(a.s[a.i-iz-1]&&a.s[a.i-iz-1].f===b.s[b.i-iz-1]?.f)iz++
   while(a.s[a.j+de]&&a.s[a.j+de].f===b.s[b.j+de]?.f)de++
   if(iz+de<5)continue
   const l=a.s.slice(a.i-iz,a.i),r=a.s.slice(a.j,a.j+de)
   if(new Set(l.concat(r).map(t=>t.f)).size<3)continue
   hallados.push({c,x:a.t.f,con:pos(a.t),insercion:pos(a.s[a.i+1]),sin:pos(b.t),iz,de,izquierda:sec(l),derecha:sec(r)})
  }
 }
}
tabla('extension87',hallados)
for(const [c,refs] of Object.entries({
 T:'Hv7#43 Hv7#44 Hv7#45 Hv7#46 Pv9#12 Pv9#13 Pv9#14 Pv9#15 Hv2#19 Hv2#20 Hv2#21 Pv4#31 Pv4#32 Pv4#33',
 D1:'Hv7#43 Hv7#44 Hv7#45 Hv7#46 Pv9#12 Pv9#13 Pv9#14 Pv9#15 Hv2#19 Hv2#20 Hv2#21 Pv4#31 Pv4#32 Pv4#33',
 D2:'Hb7#43 Hb7#44 Hb7#45 Hb7#46 Pb9#13 Pb9#14 Pb9#15 Pb9#16 Hb2#18 Hb2#19 Hb2#20 Pb4#29 Pb4#30 Pb4#31'})){
 for(const ref of refs.split(' ')){
  const t=datos[c].flat().find(z=>z.ref===ref)
  ediciones.push({c,ref,grupo:t.raw})
 }
}
tabla('revisiones87',ediciones)
