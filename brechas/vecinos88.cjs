'use strict'
const {datos,ed,unicos,familias,unir,agrupar,num,tabla,assert}=require('./marcas85.cjs')
const {continuo,sec,clase,pos}=require('./intervalos85.cjs')
const {keys,val,key,m,familia}=require('./basesAccion.cjs')
const {todos,campos}=require('../variantes/literal.cjs')
const {capas}=require('../signo028/base.cjs')
const ext=k=>!'ABCE'.includes(k[0])
// B1054–B1055. Códigos literales en RRC, comparación sin letras en RRCn y en las matrices.
const grupos=['47','48','49','47+48','47+48+49','520','522','530','532']
const controles=[],casos=[],total=[],cambios=[],simetria=[]
const conocido=t=>/^(H[vb]7|P[vb]9)$/.test(t.id)
const incluye=(x,t)=>x.split('+').includes(t.f)
const contar=(w,fn)=>w.filter(fn).length
for(const c of ed){
 const tramos=datos[c].map(continuo),base=[]
 for(const s of tramos)for(const [i,t] of s.entries()){
  if(!grupos.includes(t.f))continue
  const a=s[i-1],b=s[i+1]
  const fila={c,id:t.id,ref:pos(t),f:t.f,tipo:clase(t),prev:a?.f??'-',sig:b?.f??'-',
   antes:a?.f==='1'?(a.ref===t.ref?'unido':clase(a)):'-',despues:b?.f==='1'?(b.ref===t.ref?'unido':clase(b)):'-'}
  base.push(fila)
  if(a?.f==='1'||b?.f==='1')casos.push(fila)
 }
 for(const x of grupos)for(const filtro of [x.startsWith('4')?'sinHv7Pv9':'IT','todos']){
  const w=base.filter(t=>incluye(x,t)&&(filtro==='todos'||(filtro==='IT'?'IT'.includes(t.id[0]):!conocido(t))))
  controles.push({c,x,filtro,n:w.length,objetos:new Set(w.map(t=>t.id[0])).size,sueltos:contar(w,t=>t.tipo==='suelto'),mismoIT:contar(w,t=>'IT'.includes(t.id[0])),
   izq:contar(w,t=>t.prev!=='-'),antes1:contar(w,t=>t.prev==='1'),antes76:contar(w,t=>t.prev==='76'),der:contar(w,t=>t.sig!=='-'),
   despues1:contar(w,t=>t.sig==='1'),unido:contar(w,t=>t.despues==='unido'),barraSuelta:contar(w,t=>t.despues==='suelto')})
 }
 for(const x of ['47+48+49','520+522+530+532'])for(const d of [1,2]){
  const candidatos=[]
  for(const s of tramos)for(const [i,t] of s.entries()){
   if(!incluye(x,t)||i<d||i+d>=s.length)continue
   candidatos.push({...t,contexto:sec(s.slice(i-d,i))+' _ '+sec(s.slice(i+1,i+d+1))})
  }
  let comunes=0,alternan=0,distintas=0
  for(const [contexto,L] of agrupar(candidatos,t=>t.contexto)){
   const w=unicos(L)
   if(w.length<2)continue
   comunes++
   if(new Set(w.map(t=>t.f)).size===1)continue
   alternan++;distintas+=+(familias(w)>1)
   cambios.push({c,x,d,contexto,familias:familias(w),detalle:unir(w,t=>pos(t)+'='+t.f)})
  }
  total.push({c,x,d,posiciones:candidatos.length,comunes,alternan,distintas})
 }
 // Palíndromos máximos de longitud impar con centro gráfico único de un componente.
 // Contar solo los que contienen 001 y al menos un miembro de las familias de interés.
 for(const s of tramos)for(const [i,t] of s.entries()){
  let r=0
  while(s[i-r-1]&&s[i-r-1].f===s[i+r+1]?.f)r++
  if(r<2)continue
  let w=s.slice(i-r,i+r+1)
  if(!w.some(z=>z.f==='1')||!w.some(z=>grupos.includes(z.f)))continue
  simetria.push({c,inicio:pos(w[0]),centro:pos(t),fin:pos(w.at(-1)),n:w.length,secuencia:sec(w)})
 }
}
tabla('vecinos88',controles)
tabla('barras88',casos)
tabla('sustituciones88',total)
tabla('pares88',cambios)
tabla('espejos88',simetria)
