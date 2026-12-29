'use strict'
const {matrices}=require('./tramo450'),{salida}=require('./base')
const assert=require('node:assert/strict')
function anclar(m,id){
 const g=m.find(a=>a[0]===id)[1],i=g.findIndex(t=>t.join()==='99')
 assert.equal(g.filter(t=>t.join()==='99').length,1)
 const j=g.findIndex((t,k)=>k>i&&t.join()==='752')
 assert.ok(j>i)
 const b=g.slice(i+1,j)
 assert.equal(b.filter(t=>t.join()==='7').length,1)
 return {id,G:i+1,fin:j+1,b}
}
// Fijar 007 y elegir cada elemento restante por turno como candidato a 605 en P.
// Dejarlo como único compañero de 007 exige n-2 supresiones. La etiqueta cuenta
// una sustitución y el orden una inversión, cada una con coste unitario.
function comparar(g){
 const s=g.map(a=>a.join('.')),i=s.indexOf('7')
 const opciones=s.flatMap((x,j)=>{
  if(j===i)return []
  const quitar=s.length-2,cambiar=Number(x!=='605'),invertir=Number(j<i)
  return [{x,j:j+1,lado:j<i?'antes':'después',quitar,cambiar,invertir,coste:quitar+cambiar+invertir}]
 })
 const mejor=tipo=>opciones.filter(tipo).reduce((a,b)=>Math.min(a,b.coste),Infinity)
 const ancla600=opciones.find(t=>t.x==='600'&&t.lado==='después')
 const previas=opciones.filter(t=>t.lado==='antes'&&t.x.split('.').includes('605'))
 const esPermuta=s.slice().sort().join('|')===['7','605'].sort().join('|')
 return {s,esPermuta,opciones,conservarDerecha:ancla600?.coste,traer605:Math.min(...previas.map(t=>t.coste)),
  minimo:mejor(()=>true),ganadores:opciones.filter(t=>t.coste===mejor(()=>true)).map(t=>t.j)}
}
function contraste(a){
 return {...a,porGrupo:comparar(a.b),porComponente:comparar(a.b.flat().map(x=>[x])),
  sin003:comparar(a.b.flat().filter(t=>t!==3).map(x=>[x]))}
}
const datos=matrices.map((m,k)=>{
 const p=anclar(m,k===2?'Pa3':'Pr3')
 assert.deepEqual(p.b,[[7],[605]])
 return {p,A:['Ab3','Ab5'].map(t=>contraste(anclar(m,t)))}
})
// El impreso de Barthel, p. 45, separa el segundo 003 de Ab3.
const impreso=contraste({id:'Ab3',b:[[605,3],[605],[3],[7],[600],[445]]})
salida('permuta605',{datos,impreso})
