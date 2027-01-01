'use strict'
const {datos,ed,unicos,familias,unir,agrupar,num,tabla,assert}=require('./marcas85.cjs')
const {continuo,sec,clase,pos}=require('./intervalos85.cjs')
const {keys,val,key,m,familia}=require('./basesAccion.cjs')
const {todos,campos}=require('../variantes/literal.cjs')
const {capas}=require('../signo028/base.cjs')
const ext=k=>!'ABCE'.includes(k[0])

// B1061. Usar posiciones de la línea completa, incluidos los huecos del catálogo.
const max=new Map()
for(const ref of keys.filter(ext)){
 const [id,p]=ref.split('-')
 max.set(id,Math.max(max.get(id)||0,+p))
}
function ubic(id,g){
 const n=max.get(id),r=n-g
 assert(n>=g&&g>0)
 return {n,r,fin:+(g>0.8*n),cinco:+(r<5),borde:+(g>0.8*n||g<=0.2*n)}
}
// x son observaciones manuales en copias de ancho 1000, orientación de la lámina.
// En H y P se mide la franja blanca. En Q se marca el inicio del 600.
const entradas=[
 ['Hv3',12,54,77,3,947,[[29,631],[31,661],[32,686]]],
 ['Pv5',11,96,116,1,901,[[33,619],[35,643],[36,661]]],
 ['Qv6',9,175,202,3,872,[[22,537],[25,598],[27,654]]]
]
const sitios=[]
for(const [id,lineas,ymin,ymax,ini,fin,marcas] of entradas){
 for(const [i,[g,x]] of marcas.entries()){
  const ref=id+'-'+String(g).padStart(3,'0'),corto=id!=='Qv6'
  assert(val(ref)===(corto?['15','200.1',id==='Pv5'?'200.63.256.':'200.63'][i]:'600'))
  const a=ubic(id,g)
  sitios.push({id,lineas,orden:i+1,ref,tipo:corto?'antes':'inicio600',grupo:val(ref),n:a.n,posteriores:a.r,
   quinto:a.fin,ultimos5:a.cinco,ymin,ymax,ini,fin,x,porcentaje:+(100*(x-ini)/(fin-ini)).toFixed(1),cruza80con5:+(x+5>=ini+0.8*(fin-ini))})
 }
}
tabla('margen89',sitios)
// B1062. La unidad para medir ambos lados es el primer grupo común que sigue a la diferencia.
const pares=[],res=[]
for(const d of [2,1]){
 const candidatos=[]
 for(const s of datos.RRC){
  const v=s.map(t=>t.raw)
  for(let i=d;i+d<=s.length;i++)for(const k of [0,1]){
   if(i+d+k>s.length)continue
   const iz=v.slice(i-d,i),de=v.slice(i+k,i+k+d),X=k?v[i]:'-'
   if(new Set(iz.concat(de)).size<d+1)continue
   const t=s[i+k]
   candidatos.push({id:t.id,ref:t.ref,g:t.g,X,ctx:iz.join(' ')+' _ '+de.join(' '),rep:+(X===iz.at(-1)||X===de[0])})
  }
 }
 for(const [ctx,w] of agrupar(candidatos,t=>t.ctx)){
  const u=unicos(w)
  for(const b of u.filter(t=>t.X==='-'))for(const a of u.filter(t=>t.X!=='-')){
   const h=ubic(b.id,b.g),l=ubic(a.id,a.g)
   const f=familia(a.id),z=familia(b.id)
   const ambito=f==='HPQ'&&z==='HPQ'?'HPQ':f===z?'GK':'entre'
   const semilla=+/^(Hv3|Qv6|Pv5)$/.test(b.id)||+/^(Hv3|Qv6|Pv5)$/.test(a.id)
   pares.push({d,ambito,ctx,X:a.X,rep:a.rep,semilla,corta:b.ref,larga:a.ref,gruposC:h.n,gruposL:l.n,
    restanC:h.r,restanL:l.r,finC:h.fin,finL:l.fin,cincoC:h.cinco,cincoL:l.cinco,bordeC:h.borde,bordeL:l.borde})
  }
 }
 for(const grupo of ['todos','HPQ','GK','entre'])for(const filtro of ['todos','sinLineas','sinRepetidos'])for(const signo of ['todos','600','otros']){
  const w=pares.filter(t=>t.d===d&&(grupo==='todos'||t.ambito===grupo)&&(filtro==='todos'||(filtro==='sinLineas'?!t.semilla:!t.rep))&&(signo==='todos'||(signo==='600'?t.X==='600':t.X!=='600')))
  const r={d,grupo,filtro,signo,pares:w.length,contextos:new Set(w.map(t=>t.ctx)).size}
  for(const q of ['fin','cinco','borde']){
   r[q+'SoloC']=w.filter(t=>t[q+'C']&&!t[q+'L']).length
   r[q+'SoloL']=w.filter(t=>!t[q+'C']&&t[q+'L']).length
   r[q+'Ambas']=w.filter(t=>t[q+'C']&&t[q+'L']).length
  }
  res.push(r)
 }
}
tabla('pares89',pares)
tabla('control89',res)
