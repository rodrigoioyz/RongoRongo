'use strict'
// B889. La pista tuu procede del resultado B888. Se controla el vecino toga.
const {datos}=require('./cierresIhe.cjs')
const {tabla}=require('./base.cjs')
const {ed}=require('./tercera003.cjs')
const {marca,palabras}=require('./marcasPunta.cjs')
const {evaluar,grupos}=require('./tasasPunta.cjs')
const v=(a,w,m)=>a.some((t,i)=>t===w&&marca(a,i)===m)
const tests={tuu:a=>v(a,'tuu','verbal'),sinToga:a=>v(a,'tuu','verbal')&&!a.includes('toga'),
 sinDos:a=>v(a,'tuu','verbal')&&!a.some(w=>['toga','ihe','hokohuki','huki'].includes(w)),
 huki:a=>v(a,'huki','verbal'),ihe:a=>v(a,'ihe','nominal'),hoko:a=>v(a,'hokohuki','nominal')}
const salida=[],fichas=[]
for(const c of ed){
 const D=datos(c),z=c==='RRC'?6:64
 for(const {id,y,g} of D){
  for(const t of g){
   const i=t.xs.indexOf(4),unido=t.xs.some((x,j)=>x===4&&t.xs[j+1]===z)
   const base=t.xs.includes(z),tipo=i===-1?0:t.n===1?1:unido?2:3
   t.xs=tipo?[tipo]:[]
   if(tipo===0&&base)t.xs=[5]
  }
  for(const [j,w] of y.entries())if(tests.tuu(palabras(w))){
   const T=g.filter(t=>Math.abs(t.W-j-1)<=2&&[1,2,3].includes(t.xs[0]))
   fichas.push({c,id,W:j+1,voz:palabras(w).join(' '),sinToga:+tests.sinToga(palabras(w)),sinDos:+tests.sinDos(palabras(w)),
    grupos:T.map(t=>t.g+'='+t.raw).join('/')||'-',clase:T.map(t=>t.xs[0]).join('/')||'-'})
  }
 }
 salida.push(...evaluar(c,D,tests,[1,2,3,5],[1,2,3],grupos).salida)
}
tabla('formasTuu',salida)
tabla('casosTuu',fichas)
