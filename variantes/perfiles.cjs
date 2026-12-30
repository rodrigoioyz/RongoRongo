'use strict'
const {todos,agrupar,unicos,tsv,fam,perfil}=require('./literal.cjs')
const clave=t=>t.o
function analizar(a){
 const m=agrupar(a,t=>t.forma)
 const resultados=[]
 for(const f of unicos([...m.keys()])){
  const v=m.get(f),t=v[0],b=m.get(t.base)
  if(!t.suf||!b)continue
  const l=agrupar(b,clave),r=agrupar(v,clave)
  const comunes=unicos([...l.keys()].filter(k=>r.has(k)))
  const familias=unicos(b.map(t=>t.familia).filter(k=>v.some(t=>t.familia===k)))
  const grupos=umbral=>[1,2,3].map(k=>comunes.filter(o=>perfil(o)===k&&l.get(o).length>=umbral&&r.get(o).length>=umbral))
  const trios=n=>{
   const [x,y,z]=grupos(n)
   return x.flatMap(i=>y.flatMap(j=>z.filter(k=>new Set([i,j,k].map(fam)).size===3).map(k=>i+j+k)))
  }
  const usable=![53,70].includes(t.num)
  const g=grupos(1)
  resultados.push({forma:f,base:t.base,nb:b.length,nv:v.length,distribuido:+(familias.length>=3),
   familias:familias.join(','),coexisten:comunes.join(''),porPieza:unicos([...l.keys(),...r.keys()]).map(k=>k+' '+(l.get(k)?.length||0)+'/'+(r.get(k)?.length||0)).join(' '),
   p1:g[0].join(''),p2:g[1].join(''),p3:g[2].join(''),estilos:+(usable&&g.every(z=>z.length)),
   tresDistintas:+(usable&&trios(1).length>0),estricto:+(usable&&trios(2).length>0),testigos:usable?trios(2).join(','):'-',
   HPQ:+('HPQ'.split('').every(o=>comunes.includes(o))),
   carasA:['Aa','Ab'].map(k=>b.filter(v=>v.id.startsWith(k)).length+'/'+v.filter(u=>u.id.startsWith(k)).length).join(' ')})
 }
 return resultados
}
const total=analizar(todos)
function balance(a){
 const f=k=>a.filter(t=>t[k]).map(t=>t.forma)
 return {contrastes:a.length,distribuidos:f('distribuido'),enTresPerfiles:f('estilos'),enTresFamiliasDistintasConPerfil:f('tresDistintas'),estrictos:f('estricto'),coexistenHPQ:f('HPQ')}
}
const sinCopias=t=>!['HPQ','GK'].includes(t.familia),solo=t=>t.tam===1
const tahua=Object.fromEntries(['Aa','Ab'].map(k=>[k,[53,70].map(n=>{
 const c=todos.filter(t=>t.id.startsWith(k)&&t.num===n)
 return Object.fromEntries([...agrupar(c,t=>t.forma)].map(([f,d])=>[f,d.length]))
})]))
const datos={total:balance(total),sinCopias:balance(analizar(todos.filter(sinCopias))),
 simples:balance(analizar(todos.filter(solo))),simplesSinCopias:balance(analizar(todos.filter(t=>solo(t)&&sinCopias(t)))),tahua}
if(require.main===module)console.log(process.argv.includes('--tabla')?tsv(Object.keys(total[0]),total):JSON.stringify(datos,null,2))
module.exports={analizar,datos,total}
