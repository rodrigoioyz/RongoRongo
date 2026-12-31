'use strict'
// B903. En una secuencia oral con simetría A B C B A, ocultar lo que sigue.
// En 009 - 092 - 001 - 092 - 009 no se emplea la identidad de ningún otro signo.
const {tabla}=require('./base.cjs')
const {datos}=require('./cierresIhe.cjs')
const {glosa}=require('./tupu.cjs')
const {ed}=require('./tercera003.cjs')
const {m}=require('./basesAccion.cjs')
const filas=[],res=[]
for(const c of ed){
 let simG=0,simW=0
 for(const {id,y,g} of datos(c)){
  const W=[],G=[]
  for(let j=0;j+5<y.length;j++){
   const s=y.slice(j,j+5).map(glosa)
   if(s[0]===s[4]&&s[1]===s[3]&&new Set(s).size===3&&s.every(t=>t.trim()))W.push(j)
  }
  for(let i=0;i+5<g.length;i++){
   const a=g.slice(i,i+5)
   if(a[0].corte===a[4].corte&&a.every((t,j)=>t.n===1&&t.x===[9,92,1,92,9][j]))G.push(i)
  }
  simG+=G.length;simW+=W.length
  for(const i of G)for(const j of W){
   for(let k=0;k<6;k++){
    const t=g[i+k]
    filas.push({c,id,puesto:k+1,G:t.g,ref:t.ref,forma:t.raw,confianza:c==='RRC'?m[t.ref].confidence:'-',W:j+k+1,centro:t.W,segmento:glosa(y[j+k])})
   }
  }
 }
 res.push({c,marcoG:simG,espejosW:simW,paresMismaLinea:filas.filter(t=>t.c===c&&t.puesto===1).length})
}
tabla('huecoEv7',filas)
tabla('controlEv7',res)
