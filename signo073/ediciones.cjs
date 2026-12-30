'use strict'
const {D1,D2,linea}=require('../segmentacion/matrices.cjs')
const {campos}=require('../variantes/literal.cjs')
const {assert,tsv,tabla}=require('./alinear.cjs')
const unir=v=>v.map(Math.abs).join('.')
function buscar(m){
 return m.flatMap(([id,g])=>g.flatMap((v,j)=>v.flatMap((n,i)=>Math.abs(n)!==73?[]:[{
  ref:id+'#'+(j+1)+'.'+(i+1),o:id[0],grupo:unir(v),antes:g[j-1]&&unir(g[j-1]),despues:g[j+1]&&unir(g[j+1]),
  mano:[6,64].includes(Math.abs(v[i+1]))?Math.abs(v[i+1]):0,solo:+(v.length===1)
 }])))
}
const p=buscar(D1),q=buscar(D2)
const resumen=a=>({n:a.length,mano:tabla(a,t=>t.mano),solos:a.filter(t=>t.solo).length})
const anotaciones=[
 ['Kr2',12,'Ka2',12,'cambia el número de base'],
 ['Kr2',22,'Ka2',22,'final de renglón sin 006 en D2'],
 ['Rb8',17,'Ra8',17,'separa 006 en el siguiente grupo'],
 ['Ia04',29,'Ia8',29,'intercala 071 antes de 006'],
 ['Bv11',41,'Bb11',41,'segunda posición ilegible'],
 ['Ia08',49,'Ia4',47,'primera posición ilegible'],
 ['Hr10',38,'Ha10',38,'073 en D2 contra duda en T'],
 ['Hr4',22,'Ha4',22,'paralelo discutido de P'],
 ['Pr4',3,'Pa4',2,'añade el siguiente 109'],
 ['Ia13',27,'Ia13',26,'extremo del marco de 073f'],
 ['Ia07',101,'Ia5',101,'orden de componentes en el grupo con 490']
]
const registros=anotaciones.map(([a,j,b,k,nota])=>{
 const s=linea(D1,a),r=linea(D2,b)
 const v=s[j-1],w=r[k-1],loc=a+'#'+j
 const mano=x=>+x.some((u,i)=>Math.abs(u)===73&&Math.abs(x[i+1])===6)
 return {loc,T:campos.find(t=>t.loc===loc).txt,D1:unir(v),loc2:b+'#'+k,D2:unir(w),delta:mano(w)-mano(v),
   contexto1:s.slice(Math.max(j-3,0),j+2).map(unir).join('-'),contexto2:r.slice(Math.max(k-3,0),k+2).map(unir).join('-'),nota}
})
const totales={D1:resumen(p),D2:resumen(q)}
const objetos=[...new Set(p.concat(q).map(t=>t.o))].sort().map(o=>({o,D1:resumen(p.filter(t=>t.o===o)),D2:resumen(q.filter(t=>t.o===o))}))
for(const {o,D1:x,D2:y} of objetos){
 assert.equal((y.mano[6]||0)-(x.mano[6]||0),registros.filter(t=>t.loc[0]===o).reduce((s,t)=>s+t.delta,0))
 assert.equal(y.mano[64]||0,x.mano[64]||0)
}
const dudas=campos.filter(t=>['Ca10#6','Ca10#15','Ca10#22','Hr10#38','Qr8#37','Qv3#28','Qv4#38'].includes(t.loc))
 .map(t=>({loc:t.loc,desde:campos.filter(x=>x.loc.split('#')[0]===t.loc.split('#')[0]&&+x.loc.split('#')[1]>=+t.loc.split('#')[1]).slice(0,7).map(x=>x.txt).join('-')}))
if(process.argv.includes('--tabla'))console.log(tsv(Object.keys(registros[0]),registros))
else console.log(JSON.stringify({totales,objetos,registros,dudas,p,q},null,1))
