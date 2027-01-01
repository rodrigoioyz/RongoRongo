'use strict'
// B1004. Eliminación literal dentro de cada línea, sin posiciones estimadas.
const {tabla,assert}=require('./base.cjs'),{L,voz}=require('./rastroHoi.cjs')
const {imagen,git}=require('./calcosMoko.cjs')
const refs=["Bb9-030","Bb9-031","Bb9-032","Bb9-033","Bb9-034","Bb9-035","Bb9-036","Bb9-037","Er3-014","Er3-015","Er3-016","Er3-017","Er3-018","Er3-021","Er3-022","Er3-023","Er3-024","Er3-025","Er3-032","Er3-033","Er3-034","Er3-035","Er3-036","Er3-037","Er2-027","Er2-028","Er2-029","Er2-030","Er2-031","Er2-032","Er2-033","Er2-034","Er2-035","Ba3-001","Ba3-002","Ba3-003","Ba3-004","Ba3-011","Ba3-012","Ba3-013"]
const oral=[],graf=[],sol=[],Z=[]
for(const {id,y,g}of L.RRC){
 for(const [j,w]of y.entries())for(const k of ['toki','iri','hoi hatu','hoi haatu']){
  const n=k.split(' ').length
  for(let i=0;i+n<=w.length;i++){
   if(voz(w.slice(i,i+n))!==k)continue
   const b=voz([...w.slice(0,i),...w.slice(i+n)])
   if(b)for(const [l,v]of y.entries())if(voz(v)===b)oral.push({id,k,con:j+1,sin:l+1,frase:voz(w),base:b,paso:l-j,medio:y.slice(Math.min(l,j)+1,Math.max(l,j)).map(voz).join(' / ')||'-'})
  }
 }
 for(const [i,t]of g.entries()){
  const a=t.raw.split('.')
  for(const [s,k]of a.entries())if(['63','62'].includes(k)){
   const b=a.filter((_,p)=>p!==s).join('.')
   if(b)for(const [j,u]of g.entries())if(b===u.raw){
    graf.push({id,k,con:t.ref,sin:u.ref,raw:t.raw,base:b,paso:j-i,medio:g.slice(Math.min(i,j)+1,Math.max(i,j)).map(x=>x.raw).join(' / ')||'-'})
   }
  }
 }
}
for(const a of oral)for(const b of graf)if(a.id===b.id&&a.paso===b.paso&&
 ((a.k==='toki'&&b.k==='63')||(a.k.startsWith('hoi ')&&b.k==='62'))){
 sol.push({id:a.id,k:a.k,x:b.k,paso:a.paso,conW:a.con,sinW:a.sin,conG:b.con,sinG:b.sin,medioW:a.medio,medioG:b.medio})
}
for(const [c,lineas]of Object.entries(L))for(const {id,g}of lineas.filter(t=>['Bv9','Cb11'].includes(t.id))){
 for(const t of g.filter(u=>id==='Bv9'?u.g>=32&&u.g<=37:u.g>=22))Z.push({c,id,G:t.g,raw:t.raw})
}
assert.equal(sol.length,1);assert.equal(sol[0].id,'Bv9')
tabla('quitaVoz063',oral);tabla('quitaGrupo063',graf);tabla('quita063',sol);tabla('versiones063',Z)
tabla('calcos063',refs.map(ref=>({ref,git:git(imagen(ref))})))
