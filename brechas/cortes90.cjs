'use strict'
const {datos,ed,unicos,familias,unir,agrupar,num,tabla,assert}=require('./marcas85.cjs')
const {continuo,sec,clase,pos}=require('./intervalos85.cjs')
const {keys,val,key,m,familia}=require('./basesAccion.cjs')
const {todos,campos,lineas}=require('../variantes/literal.cjs')
const {capas}=require('../signo028/base.cjs')
const ext=k=>!'ABCE'.includes(k[0])

// B1078. No saltar una barra para completar una ventana.
// Z se clasifica como barra explícita, 076 consecutivo, otro grupo claro o límite.
const todosCortes=[],detalle=[],totales=[]
for(const k of keys.filter(ext)){
 if(val(k)!=='76')continue
 todosCortes.push({k,antes2:val(k,-2),antes:val(k,-1),despues:val(k,1),despues2:val(k,2),barra:+(val(k,1)==='999')})
}
for(const L of datos.RRC)for(const [i,t] of L.entries()){
 const y=L[i+1]
 if(!y||t.a.at(-1)!=='76'||t.a.length<2||y.a.includes('76'))continue
 const q=L[i+2],d=+(q?.raw==='76'),z=L[i+2+d],v=val(y.ref,1+d)
 const tipo=v==='999'?'barra':!z?'limite':v==='76'?'repite76':'grupo'
 const estado=(!d&&tipo==='limite')?'?':String(d)
 detalle.push({obj:t.id[0],k:t.ref,x:t.raw,y:y.raw,con:estado,ref76:d?q.ref:'-',tipo,v,trasBarra:tipo==='barra'?val(y.ref,2+d):'-'})
}
for(const obj of ['I','T','otros'])for(const con of ['1','0','?']){
 const a=detalle.filter(t=>(obj==='otros'?!'IT'.includes(t.obj):obj===t.obj)&&con===t.con)
 const n=k=>a.filter(t=>t.tipo===k).length
 totales.push({obj,con,n:a.length,grupo:n('grupo'),barra:n('barra'),repite76:n('repite76'),limite:n('limite')})
}
tabla('cortes90',todosCortes)
tabla('detalle90',detalle)
tabla('limites90',totales)
