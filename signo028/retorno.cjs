'use strict'
const {clases,sitios,seq,guardar}=require('./base.cjs')
const retornos=[],otros=[]
for(const c of clases)for(const {a,i,v,ref,tramo,t} of sitios(c)){
 if(t.x!==22)continue
 const desde=[],dist=[],sinCero=[]
 for(let d=2;d<=12;d++){
  if(!seq(a,i-d,[306,3]))continue
  dist.push(d)
  desde.push(a[i].g-a[i-d].g)
  sinCero.push(+!a.slice(i-d,i).some(t=>!t.x))
 }
 const tipo=v(1)===243||v(1)===343
 const despues=tipo?(v(2)===5?'005':v(2)==null?'fin':v(2)===0?'cero':'otro'):'sin pareja'
 const fila={c,ref,segundo:a[i+1]?.f??'FIN',despues,distancias:dist.join(','),grupos:desde.join(','),
  continuo:sinCero.join(','),antes:tramo(-12,-1),desde022:tramo(0,6)}
 if(tipo)retornos.push(fila)
 else otros.push(fila)
}
guardar('retorno',retornos)
const rec=[]
for(const c of clases)for(const m of ['243','343','sin pareja']){
 const r=[...retornos,...otros].filter(t=>t.c===c&&(m==='sin pareja'?t.despues===m:t.segundo.startsWith(m)))
 for(const despues of new Set(r.map(t=>t.despues))){
  const f=r.filter(t=>t.despues===despues)
  rec.push({c,m,despues,n:f.length,con306_003:f.filter(t=>t.distancias).length,
   continuos:f.filter(t=>t.continuo.includes('1')).length,refs:f.filter(t=>t.distancias).map(t=>t.ref).join(' ')})
 }
}
guardar('retornoResumen',rec)
