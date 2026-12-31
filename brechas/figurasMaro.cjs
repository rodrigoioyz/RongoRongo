'use strict'
// B827. Se quita el 003 final de ambas figuras antes de comparar sus apéndices.
const {keys,val,m}=require('./basesAccion.cjs')
const {tabla,assert}=require('./base.cjs')
const {corpus}=require('./anclaKokore.cjs')
const voz=new Map([...corpus()].filter(z=>z.c==='D1').map(z=>[z.id,z.y]))
const piezas=[],candidatos=[]
function forma(k){
 const v=val(k).split('.'),x=v.shift()
 const fin=/^3[a-z]*$/i.test(v.at(-1))?v.pop():'-'
 return {x,fin,mas:v.join('.')}
}
for(const [i,k] of keys.entries()){
 const z=keys[i+1]
 if(!z||z.split('-')[0]!==k.split('-')[0]||+z.split('-')[1]!==+k.split('-')[1]+1)continue
 const a=forma(k),b=forma(z)
 if(!['200 600','600 200'].includes(a.x+' '+b.x)||!a.mas||a.mas!==b.mas)continue
 const id=k.split('-')[0].replace(/^Ar/,'Aa').replace(/^Av/,'Ab').replace(/^Ba/,'Br').replace(/^Bb/,'Bv')
 const y=voz.get(id)
 piezas.push({id,k,g1:val(k),conf1:m[k].confidence,z,g2:val(z),conf2:m[z].confidence,comun:a.mas,voz:+!!y})
 if(!y)continue
 const [p,q]=a.x==='200'?[28,40]:[40,28]
 for(const paso of [1,2,3]){
  const w=y.flatMap((t,j)=>t.includes(p)&&y[j+paso]?.includes(q)?[j]:[])
  for(const j of w.length?w:[-1]){
   const u=j<0?null:y[j+1],v=j<0?null:y[j+paso+1]
   candidatos.push({id,k,z,paso,opciones:w.length,w1:j<0?'-':j+1,w2:j<0?'-':j+paso+1,
    sig1:u?.join('.')||'-',sig2:v?.join('.')||'-',maro1:u?+u.includes(76):'-',maro2:v?+v.includes(76):'-'})
  }
 }
}
assert(piezas.some(t=>t.k==='Bb12-022'))
tabla('figurasMaro',piezas)
tabla('vozFigurasMaro',candidatos)
