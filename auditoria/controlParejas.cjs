'use strict'
// B472. Se deja fuera un tipo de signo en las dos copias, sin eliminar la fila.
// Se ensayan todos los tipos, incluso los que solo aparecen una vez.
const assert=require('node:assert/strict')
const {datos}=require('../cotejo/ordenSerieHP.json')
function* ordenar(a){
 if(!a.length)yield []
 for(const i of a)for(const otros of ordenar(a.filter(t=>t!==i)))yield [i,...otros]
}
const identidad=[0,1,2,3,4,5,6],ordenes=[...ordenar(identidad)]
function longitud(a,b,ignorar){
 const limpia=s=>s.filter(v=>v>0&&v!==999&&v!==ignorar)
 const x=limpia(a),y=limpia(b)
 const q=Array.from({length:x.length+1},()=>Array(y.length+1).fill(0))
 for(let i=1;i<=x.length;i++)for(let j=1;j<=y.length;j++)
  q[i][j]=x[i-1]===y[j-1]?1+q[i-1][j-1]:Math.max(q[i-1][j],q[i][j-1])
 return q[x.length][y.length]
}
function ensayo({H,P,matriz,total}){
 const tipos=[...new Set([...H,...P].flat().filter(x=>x>0&&x!==999))].sort((a,b)=>a-b)
 function medir(quitar){
  const s=H.map(x=>P.map(y=>longitud(x,y,quitar)))
  const puntos=ordenes.map(p=>p.reduce((r,j,i)=>r+s[i][j],0))
  const mejor=Math.max(...puntos)
  const maximos=ordenes.filter((_,i)=>puntos[i]===mejor).map(a=>a.map(x=>x+1).join(''))
  if(quitar===null){
   assert.deepEqual(s,matriz)
   assert.deepEqual([puntos[0],mejor,maximos.length],[total.actual,total.max,total.empates])
  }
  return {quitar,recibido:puntos[0],mejor,maximos}
 }
 const pruebas=tipos.map(medir)
 return {base:medir(null),tipos,empatesOCambios:pruebas.filter(t=>t.maximos.length>1||t.mejor!==t.recibido)}
}
console.log(JSON.stringify(datos.map(ensayo),null,2))
