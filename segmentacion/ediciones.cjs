'use strict'
const {D1,D2,linea}=require('./matrices.cjs')
const {z}=require('./descomponer.cjs')
const {orden,estado,clave}=require('./muestra.cjs')
const {coincidencias}=require('../baston/conciliarBarras.json')
const assert=require('node:assert/strict')
const num=g=>g.filter(x=>x!==76)
const at=(m,id,i)=>linea(m,id)[i-1]
const csv=(id,i)=>orden.find(t=>t.id===id).gs.find(g=>g.k===i)
const registros=coincidencias.map(t=>{
 const k=t.pos+Number(!t.marca.includes('.')),ref=clave(t.id,k),d=csv(t.id,k)
 const b=estado.get(ref),u=z.flat().find(a=>a.ref===ref)
 assert.equal(b.estado,'comun')
 const clase=!d.limpio?'duda derecha':!d.con76?'ausente':!d.num.length?'sin base':/076[A-Za-z]*$/.test(d.literal)?'final':'otro'
 return {ref,impreso:t.impreso,par:t.par,izquierda:csv(t.id,b.izquierda).literal,derecha:d.literal,
  clase,admitido:!!u,score:u?.s,cuota:u?.w}
})
const casos=[[30,28,2],[41,38,1],[51,48,1],[75,72,2]].map(([k,q,n])=>{
 const t=registros.find(t=>t.ref==='I6#'+k)
 const d1=linea(D1,'Ia06').slice(k-1,k-1+n),d2=at(D2,'Ia6',q)
 const izq1=at(D1,'Ia06',k-2),izq2=at(D2,'Ia6',q-2)
 assert.deepEqual([at(D1,'Ia06',k-1),at(D2,'Ia6',q-1)],[[0],[0]])
 assert.deepEqual(num(d1.flat()),num(d2))
 const par=[num(izq1).at(-1),num(d1[0])[0]]
 assert.deepEqual(par,[num(izq2).at(-1),num(d2)[0]])
 const u=z.flat().find(a=>a.ref===t.ref)
 assert.deepEqual([u.l,u.r],par)
 return {...t,D1:{linea:'Ia06',g:k,izq1,d1},D2:{linea:'Ia6',g:q,izq2,d2},parVisible:par,
  mismosGrupos:n===1,mismoOrdenSin076:true,extra076D2:d2.filter(x=>x===76).length-d1.flat().filter(x=>x===76).length}
})
const contar=m=>m.flatMap(([,g])=>g.flat()).filter(x=>x===999).length
const T4={id:'Tb8',g8:at(D2,'Tb8',8),g9:at(D2,'Tb8',9)}
assert.deepEqual([T4.g8,T4.g9],[[76],[55]])
const conteo=a=>Object.fromEntries([...new Set(a.map(t=>t.clase))].map(k=>[k,a.filter(t=>t.clase===k).length]))
console.log(JSON.stringify({total:conteo(registros),admitidos:conteo(registros.filter(t=>t.admitido)),casos,
 marcas999:{D1:contar(D1),D2:contar(D2)},T4,registros},null,2))
