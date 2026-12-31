'use strict'
// B858. Vecinos inmediatos legibles, misma línea. Nunca saltar 0, 128 o una barra.
const {tabla,assert}=require('./base.cjs')
const {series,ed,ok,config,etiqueta}=require('./tercera003.cjs')
const {m}=require('./basesAccion.cjs')
const familia=id=>'HPQ'.includes(id[0])?'HPQ':'GK'.includes(id[0])?'GK':id[0]
const objetivo=[31,32,34,35]
const marcos=[],resumen=[],baston=[],arcos=[],pares=[]
for(const c of ed){
 const L=series(c),todo=[],ejes=[]
 let n=0
 for(const [id,a] of L){
  if('ABCE'.includes(id[0]))continue
  for(const [j,t] of a.entries()){
   if(t.x===129)ejes.push(t.ref)
   if(t.x===30)n++
   if(j===0||!ok(t.x)||!ok(a[j-1].x)||!ok(a[j+1]?.x))continue
   const w=a.slice(j-1,j+2),[u,v,z]=w
   todo.push({c,familia:familia(id),ref:v.ref,k:v.k,x:v.x,marco:u.x+'_'+z.x,simetrico:+(u.x===z.x),union:config(w),lectura:etiqueta(w)})
  }
  if(['Hv11','Hb11'].includes(id)){
   const pos=a.map((t,i)=>t.x===68?i:-1).filter(i=>i>=0)
   for(let j=1;j<pos.length;j++){
    const w=a.slice(pos[j-1],pos[j]+1)
    if(w.length<3||w.length>5||!w.every(t=>ok(t.x)))continue
    arcos.push({c,desde:w[0].ref,hasta:w.at(-1).ref,interior:w.slice(1,-1).map(t=>t.x).join('.'),union:config(w),grupos:etiqueta(w)})
   }
  }
 }
 const a=todo.filter(r=>r.x===30),K=new Set(a.map(r=>r.marco))
 const otros=todo.filter(r=>K.has(r.marco)&&r.x!==30)
 for(const r of a){
  const b=otros.filter(t=>t.marco===r.marco),d=b.filter(t=>objetivo.includes(t.x))
  marcos.push({...r,otros:b.length,distintos:[...new Set(b.map(t=>t.x))].sort((x,y)=>x-y).join('.')||'-',objetivos:d.length})
  for(const t of d)pares.push({c,marco:r.marco,simetrico:r.simetrico,ref30:r.ref,k:r.k,union:r.union,lectura:r.lectura,ref:t.ref,k2:t.k,otro:t.x,union2:t.union,lectura2:t.lectura,distintaFamilia:+(r.familia!==t.familia)})
 }
 for(const clase of ['todos','asimetricos','simetricos','sin_HPQ']){
  const f=t=>clase==='todos'||(clase==='asimetricos'&&!t.simetrico)||(clase==='simetricos'&&t.simetrico)||(clase==='sin_HPQ'&&t.familia!=='HPQ')
  const casos=a.filter(f),b=otros.filter(f),d=b.filter(t=>objetivo.includes(t.x))
  const tiene=(l,extra=()=>true)=>casos.filter(r=>l.some(t=>t.marco===r.marco&&extra(r,t))).length
  resumen.push({c,clase,total30_sin_filtro:n,validos:casos.length,marcos:new Set(casos.map(t=>t.marco)).size,algun_otro:tiene(b),objetivo:tiene(d),otra_familia:tiene(d,(r,t)=>t.familia!==r.familia),misma_union:tiene(d,(r,t)=>r.union===t.union)})
 }
 const mapa=[
 ['Ia6-072','Ia06',[75,76],'Ia6',72],
 ['Ia8-032','Ia04',[31,32],'Ia8',31],
 ['Ia8-097','Ia04',[101],'Ia8',96],
 ['Ia9-048','Ia03',[48],'Ia9',47]]
 const vistos=[]
 for(const [ref,id,gs,id2,g2] of mapa){
  const [linea,p]=ref.split('-')
  const w=c==='RRC'?L.get(linea).filter(t=>t.g===+p):c==='D2'?L.get(id2).filter(t=>t.g===g2):L.get(id).filter(t=>gs.includes(t.g))
  const a=w.filter(t=>t.x===129)
  vistos.push(...a.map(t=>t.ref))
  baston.push({ref,RRC:m[ref].transliteration,confianza:m[ref].confidence,c,grupos:[...new Set(w.map(t=>t.ref))].join(' '),lectura:etiqueta(w),ejes129:a.length,tiene76:+w.some(t=>t.x===76)})
 }
 assert.deepEqual(ejes.sort(),vistos.sort())
}
tabla('marcosTreinta',marcos)
tabla('resumenTreinta',resumen)
tabla('paresTreinta',pares)
tabla('serieSesentaOcho',arcos)
tabla('ejesBaston',baston)
