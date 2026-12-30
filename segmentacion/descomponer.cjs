'use strict'
const {grupos,clave}=require('./muestra.cjs')
const {sum,red,auc,macro}=require('./modelo.cjs')
const assert=require('node:assert/strict')
const filas=require('node:fs').readFileSync(__dirname+'/sitios.tsv','utf8').trim().split(/\r?\n/).slice(1)
let n=0
const z=grupos.map(f=>f.map(t=>{
 const [id,k,s,y,w]=filas[n++].split('\t')
 assert.deepEqual([id,+k,+y],[t.id,t.k,t.y])
 return {...t,ref:clave(id,+k),s:+s,w:+w}
}))
assert.equal(n,filas.length)
function partir(a,rasgo){
 const casos=a.filter(f=>auc(f)!==null),c={}
 for(const f of casos){
  const p=f.filter(t=>t.y),q=f.filter(t=>!t.y),w=1/(casos.length*p.length*q.length)
  for(const x of p)for(const y of q){
   const k=Number(rasgo(x))+'_'+Number(rasgo(y))
   const t=c[k]??={pares:0,ganadas:0,empates:0,peso:0,aporte:0}
   t.pares++
   t.ganadas+=+(x.s>y.s);t.empates+=+(x.s===y.s)
   t.peso+=w;t.aporte+=w*Math.sign(x.s-y.s)/2
  }
 }
 const v=Object.values(c),base=macro(a)
 assert(Math.abs(sum(v.map(t=>t.aporte))-base+.5)<1e-10)
 assert(Math.abs(sum(v.map(t=>t.peso))-1)<1e-10)
 const cruzado=sum(Object.entries(c).filter(([k])=>k[0]!==k[2]).map(([,t])=>t.aporte))
 for(const t of v){
  t.aucPonderada=red(.5+t.aporte/t.peso)
  t.peso=red(t.peso);t.aporte=red(t.aporte)
 }
 return {auc:red(base),total:sum(v.map(t=>t.pares)),comparaciones:c,
  aporteCruzado:red(cruzado),fraccionGanancia:red(cruzado/(base-.5))}
}
function comparar(a,test){
 const b=a.map(f=>f.filter(t=>!t.y).map(t=>({...t,y:+test(t)})))
 return {n:b.flat().length,con:b.flat().filter(t=>t.y).length,lineas:b.filter(f=>auc(f)!==null).length,
  auc:red(macro(b)),por:b.map(f=>[f[0]?.id,red(auc(f))])}
}
function mixta(key){
 const m=new Map()
 for(const t of z.flat()){
  const k=key(t).join(' / ')
  if(!m.has(k))m.set(k,{con:[],sin:[]})
  m.get(k)[t.y?'con':'sin'].push(t.ref)
 }
 const l=[...m].filter(([,t])=>t.con.length&&t.sin.length)
 return {tipos:m.size,repetidos:[...m.values()].filter(t=>t.con.length+t.sin.length>1).length,
  mixtos:l.length,barras:sum(l.map(([,t])=>t.con.length)),casos:Object.fromEntries(l)}
}
const con=t=>t.tras,fin=t=>/076[A-Za-z]*$/.test(t.txt[1])
if(require.main===module)console.log(JSON.stringify({
 resultado:partir(z,con),sinI6:partir(z.filter(f=>f[0].id!=='I6'),con),
 final076:partir(z,fin),sinBarra:comparar(z,con),sinBarraFinal:comparar(z,fin),
 extremos:mixta(t=>[t.l,t.r]),variantes:mixta(t=>[t.ll,t.rr]),grupos:mixta(t=>t.txt)
},null,2))
module.exports={z}
