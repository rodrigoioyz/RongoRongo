'use strict'
const {tabla,assert}=require('./base.cjs')
const {keys,val,key,m}=require('./basesAccion.cjs')
const n=s=>s.replace(/^([0-9]+)[a-zA-Z]*$/,'$1')
const pos=[],test=[],cambios=[]
for(const k of keys){
 const v=i=>val(k,i)
 if(v(0)==='280'&&v(3)==='280'){
  const a=[0,1,2,3,4,5].map(v)
  test.push({ref:k,serie:a.join(' '),tercero280:+(a[5]==='280'),vecino:v(6)})
 }
 if(!['4','50'].includes(n(v(0)))||[v(-1),v(1)].some(x=>['-','?'].includes(x)))continue
 pos.push({ref:k,prev:v(-1),centro:v(0),der:v(1),izqDos:v(-2),derDos:v(2)})
}
for(const x of pos)for(const y of pos){
 if(n(x.centro)!=='4'||n(y.centro)!=='50')continue
 if(![x.prev,y.prev,x.der,y.der].every(z=>/^\d+[a-zA-Z]*$/.test(z)))continue
 if(n(x.prev)!==n(y.prev)||n(x.der)!==n(y.der))continue
 cambios.push({x:x.ref,grupoX:[x.prev,x.centro,x.der].join(' '),y:y.ref,grupoY:[y.prev,y.centro,y.der].join(' '),
  igualLiteral:+(x.prev===y.prev&&x.der===y.der),sinLetras:+(!/[a-zA-Z]/.test(x.centro+y.centro))})
}
const foco=[]
for(const [k,j] of [['Ar8-063',6],['Sv6-030',6],['Sr6-009',3],['Hv10-037',3],['Sr7-042',4]]){
 for(let i=0;i<j;i++)foco.push({ref:key(k,i),forma:val(k,i),conf:m[key(k,i)].confidence??'NA'})
}
assert(foco.every(t=>t.forma!=='-'))
tabla('bordes280',test)
tabla('letras450',cambios)
tabla('revisar450',foco)
