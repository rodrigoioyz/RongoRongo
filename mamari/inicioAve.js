'use strict'
const {D1,D2,editions}=require('./retornoFormula')
const origin=new Set(['Cb10','Cb12'])
function check(d,e){
 const graphic=[],oral=[],outside=[]
 for(const t of [...e,...d.filter(x=>!'ABCE'.includes(x[0][0]))]){
  const [id]=t,voiced=t.length===3,g=voiced?t[2]:t[1]
  for(let i=1;i<g.length;i++){
   if(!['4.600','4.400'].includes(g[i].map(Math.abs).join('.')))continue
   const a=g[i-1].map(Math.abs)
   if(a.length!==2||!a.includes(3)||!a.some(v=>v>=200&&v<=399))continue
   const hit={id,G:i,groups:g.slice(i-1,i+3)}
   if(voiced)graphic.push(hit)
   else outside.push(hit)
  }
  if(!voiced)continue
  const w=t[1]
  for(let j=1;j<w.length;j++){
   const start=w[j].indexOf(40)
   if(w[j-1].includes(176)&&start>=0&&w[j].slice(start+1).includes(39)){
    oral.push({id,W:j,segments:w.slice(j-1,j+1)})
   }
  }
 }
 const G=new Set(graphic.map(t=>t.id)),O=new Set(oral.map(t=>t.id))
 const common=[...G].filter(id=>O.has(id)),onlyGraphic=[...G].filter(id=>!O.has(id)),onlyOral=[...O].filter(id=>!G.has(id))
 return {voiceLines:e.length,graphic,oral,outside,common,onlyGraphic,onlyOral,additional:common.filter(id=>!origin.has(id))}
}
console.log(JSON.stringify([D1,D2].map((d,i)=>check(d,editions[i])),null,2))
