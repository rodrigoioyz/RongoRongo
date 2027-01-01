'use strict'
const {datos,ed,unicos,familias,unir,agrupar,num,tabla,assert}=require('./marcas85.cjs')
const {continuo,sec,clase,pos}=require('./intervalos85.cjs')
const {keys,val,key,m,familia}=require('./basesAccion.cjs')
const {todos,campos}=require('../variantes/literal.cjs')
const {capas}=require('../signo028/base.cjs')
const ext=k=>!'ABCE'.includes(k[0])

const {lineas}=require('../variantes/literal.cjs')
// B1063. Datos literales de T. Una barra 999 corta la secuencia antes del campo.
const cortes=new Set(campos.filter(t=>t.marca).map(t=>t.loc))
const lado=(s,i)=>{
 const a=s[i],b=s[i+1]
 return a&&b&&!(a.g!==b.g&&cortes.has(b.id+'#'+b.g))?b:null
}
const tipo=x=>x===63?'063':x>=200&&x<380&&x%100<80&&x%10===3?'mano3':[460,470].includes(x)?'460/470':'otros'
const D=[],sitios=[],barras=[]
for(const {id,seq:s} of lineas.filter(t=>ext(t.o))){
 for(const [i,a] of s.entries()){
  if(!a)continue
  const b=lado(s,i),ant=lado(s,i-1)?s[i-1]:null
  const t=tipo(a.num),baja=+(!!b&&b.suf.includes('t'))
  const fila={id,ref:a.ref,forma:a.forma,raw:a.raw,clase:t,ant:ant?.forma||'-',siguiente:b?.forma||'-',
   grupoSig:b?.raw||'-',baja,uno:+(b?.num===1),misma:b?+(a.g===b.g):'-',fuera:+(!'HPQ'.includes(id[0]))}
  D.push(fila)
  if(t!=='otros')sitios.push(fila)
  if(a.num===1&&a.suf.includes('t'))barras.push({id,ref:a.ref,forma:a.forma,raw:a.raw,anterior:ant?.forma||'-',
   grupoAnt:ant?.raw||'-',claseAnt:ant?tipo(ant.num):'-',posterior:b?.forma||'-',familia:familia(id)})
 }
}
const res=[]
for(const filtro of ['todos','sinHPQ'])for(const clase of ['063','mano3','460/470','otros','203+303','243+343','mano3resto']){
 const w=D.filter(t=>(filtro==='todos'||t.fuera)&&
  (clase==='mano3resto'?t.clase==='mano3'&&![203,303,243,343].includes(parseInt(t.forma)):
  clase.includes('+')?clase.split('+').includes(t.forma.slice(0,3)):t.clase===clase))
 const d=w.filter(t=>t.siguiente!=='-'),b=d.filter(t=>t.baja)
 res.push({filtro,clase,n:w.length,derecha:d.length,bajo:b.length,unoBajo:b.filter(t=>t.uno).length,unoSinT:d.filter(t=>t.uno&&!t.baja).length,
  bajoUnido:b.filter(t=>t.misma).length,bajoEnOtro:b.filter(t=>!t.misma).length,
  formas:[...agrupar(b,t=>t.siguiente)].map(([k,v])=>k+'('+v.length+')').sort().join(' ')||'-'})
}
tabla('altura89',res)
tabla('mano89',sitios)
tabla('barras89',barras)
// B1064. Extensión manual para ver los dos pasajes y la dirección de las discrepancias.
// Incluir las dudas con un signo ? en el cotejo, sin introducirlas en los conteos literales.
const cruces=[
 ['A','Hr7',35,38,37,40],['A','Pr7',5,8,5,9],['A','Qr7',20,23,24,27],
 ['B','Hr8',7,10,7,10],['B','Pr7',26,29,27,30],['B','Qr7',42,45,46,49],
 ['C','Sa2',14,17,17,20,'Sv3'],
 ['mano6','Hr8',11,13,11,13],['mano6','Pr7',30,32,31,33],
 ['inicio','Hr1',8,14,7,13],['inicio','Pr1',6,12,6,12],['inicio','Ra6',3,12,3,11,'Rv7'],
 ['aves','Qv6',22,30,21,29],['aves','Hv3',29,34,28,33],['aves','Pv5',33,37,32,36]
]
const cotejar=[]
for(const [grupo,id,a,b,i,j,l=id] of cruces){
 assert(ext(id)&&ext(l))
 const v=capas.T.find(([u])=>u===id)[1]
 const r=Array.from({length:j-i+1},(_,z)=>key(l+'-000',i+z))
 const g=Array.from({length:b-a+1},(_,z)=>v.find(t=>t.g===a+z)?.raw||'-')
 cotejar.push({grupo,lineaT:id+'#'+a+'-'+b,T:g.join(' '),RRCinicio:r[0],RRCfin:r.at(-1),RRC:r.map(t=>val(t)).join(' '),niveles:r.map(t=>m[t]?.confidence??'-').join(' ')})
}
tabla('cotejos89',cotejar)
const figuras=[]
for(const k of keys.filter(ext)){
 if(val(k).startsWith('22f.256')||val(k)==='256.63'&&val(k,-1)==='22f'){
  figuras.push({ref:k,antes:val(k,-1),grupo:val(k),despues:val(k,1),confianza:m[k]?.confidence??'-',con63:+val(k).split('.').includes('63')})
 }
}
tabla('figuras89',figuras)
