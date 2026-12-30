'use strict'
const {lista,tramos,bases,comparar,agrupar,conteos,tabla,unicos,assert,tsv}=require('./base.cjs')
const {a,mostrar}=require('./paralelos.cjs')
const {pares}=require('../variantes/cruce.cjs')
const {D1,D2,linea}=require('../segmentacion/matrices.cjs')
const {macro,red}=require('./transferencia.cjs')
const {todos,campos}=require('../variantes/literal.cjs')
const grupo=t=>t&&tramos[t.j].slice(t.i-t.k+1,t.i-t.k+1+t.tam)
const patron=t=>t&&['006','064'].includes(t.base)
const tras=t=>t.k<t.tam&&patron(a(t,1))
const ante=t=>t.k>1&&patron(a(t,-1))
const z=lista.filter(t=>t.base==='073')
const sitio=t=>mostrar(grupo(t))
const x=z.filter(t=>['073.006','073.064','073.064a','073f'].includes(sitio(t)))
function marco(t){
 const l=a(t,-t.k),r=a(t,t.tam-t.k+1)
 return {ref:t.ref,centro:sitio(t),y:t.y,L:l?.forma,R:r?.forma,l:l?.base,r:r?.base,
  izq:l&&sitio(l),der:r&&sitio(r)}
}
const m=x.map(marco)
function paresMarco(p,q){
 const pares=m.flatMap((t,j)=>m.slice(0,j).filter(u=>p(t,u)).map(u=>[u,t]))
 function co(...ks){
  const a=pares.filter(([t,u])=>ks.every(k=>t[k]&&u[k]))
  const b=a.filter(([t,u])=>ks.every(k=>t[k]===u[k]))
  return {comparables:a.length,iguales:b.length,pares:b.map(([t,u])=>[t.ref,u.ref])}
 }
 return {grupos:co('izq','der'),bordes:co('L','R'),numeros:co('l','r'),izq:co('izq'),der:co('der'),L:co('L'),R:co('R'),l:co('l'),r:co('r')}
}
const marcos={tipos:tabla(m,t=>t.centro),ambos:tabla(m.filter(t=>t.l&&t.r),t=>t.centro),
 cruzados:paresMarco((t,u)=>t.y!==u.y),lisos:paresMarco((t,u)=>!t.y&&!u.y),marcados:paresMarco((t,u)=>t.y&&u.y)}
const cruce=[]
for(const t of z){
 const {d1,d2}=pares.get(t.ref)
 const mat=(p,d)=>p?linea(d,p.id)[p.g-1].map(Math.abs).join('.'):''
 cruce.push({ref:t.ref,grupo:sitio(t),tras:+tras(t),T:grupo(t).map(v=>v.num).join('.'),D1:mat(d1,D1),D2:mat(d2,D2)})
}
const c=cruce.filter(t=>t.D1&&t.D2)
const otras=todos.filter(t=>t.base==='073'&&t.suf&&!['f'].includes(t.suf))
const dudas=campos.filter(v=>v.motivo!=='valido'&&/(?:^|[^0-9])0?73(?![0-9])/.test(v.txt))
const quedan=z.filter(t=>!tras(t))
const resumen={lisas:tabla(z.filter(t=>!t.y),sitio),marcadas:tabla(z.filter(t=>t.y),sitio),
 matriz:{ambas:c.length,seguidas:c.filter(t=>t.tras).length,iguales:c.filter(t=>t.T===t.D1&&t.T===t.D2).length,
 distintas:c.filter(t=>t.T!==t.D1||t.T!==t.D2)},
 sin_006_064:conteos(quedan),mixtas:comparar(quedan,t=>t.unidad).map(g=>g.map(t=>[t.ref,sitio(t)])),
 otras:otras.map(t=>[t.ref,t.raw]),dudas:dudas.map(t=>[t.loc,t.txt])}
function direcciones(a){
 return bases.map(base=>{
  const b=a.filter(t=>t.base===base),p=b.filter(t=>t.y),n=b.filter(t=>!t.y)
  return {base,lisa:n.length,f:p.length,lisa_antes:n.filter(tras).length,f_antes:p.filter(tras).length,
   lisa_despues:n.filter(ante).length,f_despues:p.filter(ante).length}
 })
}
function global(a){
 const g=comparar(a,t=>t.unidad)
 const por=g.map(b=>{
  const {base,familia,o}=b[0]
  const prop=x=>x.filter(t=>!t.simple).length/x.length
  return {base,o,familia,valor:prop(b.filter(t=>t.y))-prop(b.filter(t=>!t.y))}
 })
 return {...conteos(g.flat()),diferencia:red(macro(por).valor)}
}
// Un voto por grupo literal en cada pieza y base/clase, aun si se repite internamente.
const tipos=a=>[...agrupar(a,t=>[t.unidad,t.y,sitio(t)].join('/')).values()].map(g=>g[0])
const fuera=lista.filter(t=>t.base!=='073'||!tras(t))
const general={original:global(lista),sin_073_con_006_064:global(fuera),tipos:global(tipos(lista)),ambas:global(tipos(fuera))}
const dir=direcciones(lista)
assert.equal(z.filter(tras).length,47)
if(process.argv.includes('--tabla'))console.log(tsv(Object.keys(dir[0]),dir))
else if(process.argv.includes('--lugares'))console.log(tsv(Object.keys(cruce[0]),cruce))
else console.log(JSON.stringify({resumen,marcos,general,dir,m},null,1))
