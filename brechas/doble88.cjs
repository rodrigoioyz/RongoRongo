'use strict'
// B1057. Exploración posterior a la inspección de Hv9 y Pv10. No se infieren límites de palabras.
const {datos,ed,agrupar,tabla,assert}=require('./marcas85.cjs')
const {keys,val,familia}=require('./basesAccion.cjs')
const extendida=[]
let actual,previo
for(const ref of keys.filter(k=>!'ABCE'.includes(k[0]))){
 const [id,num]=ref.split('-'),g=Number(num),raw=val(ref)
 const legible=raw.split('.').every(x=>/^[1-9]\d*[a-zA-Z]*$/.test(x)&&parseInt(x)<999&&parseInt(x)!==128)
 if(!legible&&!['shells','chiton','1.h.10'].includes(raw)){actual=null;continue}
 if(!actual||previo.id!==id||previo.g+1!==g){actual=[];extendida.push(actual)}
 previo={ref,id,g,a:[raw]}
 actual.push(previo)
}
const detalle=[],resumen=[],inventario=[]
const foco=id=>/^(H[vb]9|P[vb]10)$/.test(id)
for(const c of [...ed,'RRCext']){
 const largos=[],cortos=[]
 for(const L of c==='RRCext'?extendida:datos[c]){
  const v=L.map(t=>t.a.join('.'))
  for(let i=0;i<v.length;i++){
   const [X,A,Y,B]=v.slice(i,i+4)
   if(i>0&&A)cortos.push({id:L[i].id,ref:L[i].ref,par:X+' '+A,iz:v[i-1],de:v[i+2]})
   if(!B||X!==Y||new Set([X,A,B]).size!==3)continue
   largos.push({id:L[i].id,ref:L[i].ref,par:A+' '+B,X,iz:v[i-1],de:v[i+4]})
  }
 }
 for(const recorte of ['todos','sinHv9Pv10']){
  const usar=t=>recorte==='todos'||!foco(t.id)
  const corta=agrupar(cortos.filter(usar),t=>t.par)
  const larga=largos.filter(usar)
  for(const a of larga){
   const w=(corta.get(a.par)||[]).filter(b=>b.iz!==a.X&&a.id[0]!==b.id[0])
   const pares=[]
   for(const b of w){
    const izq=+(!!a.iz&&a.iz===b.iz),der=+(!!a.de&&a.de===b.de)
    const fila={c,recorte,X:a.X,par:a.par,largo:a.ref,corto:b.ref,antesL:a.iz||'-',antesC:b.iz,trasL:a.de||'-',trasC:b.de,izq,der,otraFamilia:+(familia(a.id)!==familia(b.id))}
    pares.push(fila);detalle.push(fila)
   }
   inventario.push({c,recorte,X:a.X,par:a.par,largo:a.ref,cortos:w.length,flanco:+pares.some(t=>t.izq||t.der),ambos:+pares.some(t=>t.izq&&t.der),externo:+pares.some(t=>t.otraFamilia&&(t.izq||t.der))})
  }
  for(const x of ['todos','48']){
   const M=inventario.filter(t=>t.c===c&&t.recorte===recorte&&(x==='todos'||x===t.X))
   resumen.push({c,recorte,x,largos:M.length,conPar:M.filter(t=>t.cortos).length,flanco:M.filter(t=>t.flanco).length,ambos:M.filter(t=>t.ambos).length,flancoExterno:M.filter(t=>t.externo).length})
  }
 }
}
assert(detalle.some(t=>t.c==='RRCext'&&t.largo==='Hv9-035'&&t.corto==='Pv10-044'&&t.der))
tabla('doble88',resumen)
tabla('largos88',inventario)
tabla('cortos88',detalle)
