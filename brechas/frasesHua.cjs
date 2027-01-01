'use strict'
// B977. Usos en el mismo segmento, sin unir la última palabra de uno a la siguiente.
const {tabla,assert}=require('./base.cjs'),{filas,glosa}=require('./tupu.cjs'),{datos}=require('./cierresIhe.cjs'),{ed}=require('./tercera003.cjs')
const R=[],C=[],L=[],U=[]
const etiquetas=['hua','huaga','huaaga','haga','hipu','hipuga','ipu','hue','kahui']
const prep=/\bki (?:te|to|tona|toona|toku|tau|taku|na|mua|ruga|raro|roto|uta|tai)\b/g
const q=(w,k)=>w.filter(s=>s===k).length
for(const {id,y}of filas)for(const [j,a] of y.entries()){
 const v=glosa(a).split(' ')
 for(const [i,x] of v.entries()){
  if(!etiquetas.includes(x))continue
  let p=v[i-1]||'-',d=v[i-2]||'-'
  R.push({id,W:j+1,i:i+1,x,p,d,kiEnW:+v.includes('ki'),kiAntes:+(d==='ki'&&['te','to','tona','toona'].includes(p)),artPos:+['te','to','tona','toona'].includes(p),kaKua:+['ka','kua'].includes(p),voz:v.join(' ')})
 }
}
for(const x of etiquetas)for(const zona of ['todas','sinBr9Bv3','sinB']){
 const v=R.filter(t=>t.x===x&&(zona==='todas'||(zona==='sinB'?t.id[0]!=='B':!['Br9','Bv3'].includes(t.id))))
 C.push({x,zona,n:v.length,lineas:new Set(v.map(t=>t.id)).size,...Object.fromEntries(['kiEnW','kiAntes','artPos','kaKua'].map(k=>[k,v.filter(t=>t[k]).length]))})
}
for(const c of ed){
 for(const {id,y,g} of datos(c)){
  const a=y.flatMap(t=>glosa(t).split(' ')),w=y.map(glosa),n=x=>g.flatMap(t=>t.xs).filter(z=>z===x).length
  let seis=n(6),z=n(74),mix=g.filter(t=>t.xs.includes(6)&&t.xs.includes(74)).length
  L.push({c,id,ki:q(a,'ki'),marco:w.reduce((s,v)=>s+(v.match(prep)||[]).length,0),kite:w.reduce((s,v)=>s+(v.match(/\bki te\b/g)||[]).length,0),hua:q(a,'hua'),huaga:q(a,'huaga'),familia:q(a,'hua')+q(a,'huaga'),seis,amplia:seis+n(61)+n(62)+n(64),z,mix,alterna:z+n(37),pareja:g.filter(t=>t.xs.join('.')==='6.74').length})
 }
 for(const [a,b]of [['ki','seis'],['marco','seis'],['kite','seis'],['kite','amplia'],['hua','z'],['huaga','z'],['familia','z'],['familia','alterna'],['huaga','mix'],['huaga','pareja']]){
  const D=L.filter(t=>t.c===c&&t[a]),s=f=>D.reduce((n,t)=>n+f(t),0)
  U.push({c,palabra:a,marca:b,n:s(t=>t[a]),lineas:D.length,lineasSin:D.filter(t=>!t[b]).length,vozSin:s(t=>t[b]?0:t[a]),maxUnoAUno:s(t=>Math.min(t[a],t[b])),cubiertas:D.filter(t=>t[b]>=t[a]).length,ausencias:D.filter(t=>!t[b]).map(t=>t.id).join(' ')||'-'})
 }
}
assert.equal(filas.length,83)
tabla('usosHua',R);tabla('sintaxisHua',C);tabla('limitesKi',L);tabla('techoHua',U)
