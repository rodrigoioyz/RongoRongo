'use strict'
// B1005. En Keiti, dos ventanas de cinco lugares. Competencia de palabras fuera de C.
const {tabla,assert}=require('./base.cjs'),{L,voz}=require('./rastroHoi.cjs')
const {locales,unicos,señal}=require('./cruce256.cjs')
const A=[],B=[],F=[],Z=[]
const tg=w=>voz(w).split(' ').includes('tagata'),firma=[1,0,1,0,1]
for(const {id,g,y}of L.RRC){
 for(let j=0;j<=g.length-5;j++){
  const z=g.slice(j,j+5)
  if(z[0].xs.includes(200)&&firma.every((v,k)=>v===+z[k].xs.includes(63))){
   A.push({id,inicio:z[0].g,exacto:+(z[0].raw==='200.63'&&z[2].raw==='63'&&z[4].raw==='63'),serie:z.map(t=>t.raw).join(' / ')})
  }
 }
 for(let j=0;j<=y.length-5;j++){
  const z=y.slice(j,j+5)
  if(tg(z[0])&&firma.every((v,k)=>v===+señal.C(z[k]))){
   B.push({id,inicio:j+1,serie:z.map(voz).join(' / ')})
  }
 }
}
assert.equal(A.filter(t=>t.exacto).length,2)
const grupos=locales.filter(t=>t.t.xs.includes(63)&&!t.t.xs.includes(256))
for(const [grupo,test] of Object.entries({solo:t=>t.t.raw==='63',persona:t=>t.t.raw==='200.63',total:()=>true})){
 for(const zona of ['A','B','E','ABE']){
  const G=grupos.filter(t=>test(t)&&zona.includes(t.id[0]))
  if(!G.length)continue
  const lineas=[...new Set(G.map(t=>t.id))]
  const docs=lineas.map(id=>({id,z:G.filter(t=>t.id===id),y:G.find(t=>t.id===id).y.map(w=>new Set(voz(w).split(' ')))}))
  const vocab=new Set(docs.flatMap(d=>d.y.flatMap(x=>[...x])))
  const marcas=[...vocab].map(k=>[k,w=>w.has(k)])
  marcas.push(['tagata+toki',w=>w.has('tagata')&&w.has('toki')],['rere+toki',w=>w.has('rere')&&w.has('toki')])
  for(const q of ['q','lineal']){
   const R=[]
   for(const [k,regla] of marcas){
    let ac=0,media=0,total=0
    for(const {id,z,y} of docs){
     const p=y.flatMap((w,i)=>regla(w)?[i]:[])
     if(!p.length)continue
     total+=p.length
     for(let j=0;j<y.length;j++){
      const W={C:p.map(i=>(i+j)%y.length+1).sort((a,b)=>a-b)}
      const a=unicos(z.map(t=>({id,W,[q]:t[q]})),'C',q,1)
      media+=a/y.length;if(!j)ac+=a
     }
    }
    R.push({grupo,zona,q,k,N:G.length,total,ac,media:+media.toFixed(5),exceso:+(ac-media).toFixed(5)})
   }
   const simples=R.filter(t=>!t.k.includes('+'))
   for(const t of R){
    const fila={...t,rango:t.k.includes('+')?'-':1+simples.filter(v=>v.exceso>t.exceso).length}
    if(['toki','tagata','rere','rima','iri','mau','tagata+toki','rere+toki'].includes(t.k)||fila.rango<=5)F.push(fila)
    if(grupo==='solo'&&q==='q'&&['B','E'].includes(zona))Z.push(fila)
   }
  }
 }
}
tabla('serieG063',A);tabla('serieW063',B);tabla('palabras063',F);tabla('solo063',Z)
