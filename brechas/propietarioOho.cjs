'use strict'
// B942. Resumir los conteos archivados por el propietario del W que contiene oho.
const {tabla,assert}=require('./base.cjs'),{leer}=require('./calcosMoko.cjs')
const {datos}=require('./cierresIhe.cjs'),{glosa}=require('./tupu.cjs')
const registro=datos('RRC'),D=new Map()
for(const [id,n] of [['Aa7',97],['Bv8',35],['Bv8',36]])assert(glosa(registro.find(t=>t.id===id).y[n-1]).split(' ').includes('oho'))
function add(id,c,bordes,min,max,cond,n,d,s,o){
 const k=[id,c,bordes,min,max,cond].join(' ')
 const t=D.get(k)||{id,c,bordes,min,max,cond,n:0,doble:0,simple:0,otros:0,segundoDoble:0,segundoSimple:0}
 t.n+=n
 if(o[0]===d)t.doble+=n
 else if(o[0]===s)t.simple+=n
 else t.otros+=n
 if(o[1]===d)t.segundoDoble+=n
 if(o[1]===s)t.segundoSimple+=n
 D.set(k,t)
}
for(const [c,min,max,b,,largo,,,W97] of leer('cortesOho')){
 const g=datosPor(c),i=g.findIndex(t=>t.ref===W97)
 const d=g.findIndex(t=>t.xs.filter(Boolean).join('.')==='6.1.6')
 assert(i>=0&&d>=0)
 add('Aa7',c,b,min,max,'ihe',1,d,d+1,[i])
}
function datosPor(c){
 if(!datosPor[c])datosPor[c]=datos(c).find(t=>t.id==='Aa7').g
 return datosPor[c]
}
for(const [a,w,min,max,cond,,gg,n]of leer('repartosBv8'))
 add('Bv8','comun','G'+a+'W'+w+'-G26W41',min,max,cond,+n,21,22,gg.split('-').map(Number))
const L=[...D.values()]
for(const z of L){
 assert.equal(z.doble+z.simple+z.otros,z.n)
 if(z.id==='Aa7'){z.segundoDoble='-';z.segundoSimple='-'}
}
tabla('propietarioOho',L)
