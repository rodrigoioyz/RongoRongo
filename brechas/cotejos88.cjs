'use strict'
const {datos,ed,unicos,familias,unir,agrupar,num,tabla,assert}=require('./marcas85.cjs')
const {continuo,sec,clase,pos}=require('./intervalos85.cjs')
const {keys,val,key,m,familia}=require('./basesAccion.cjs')
const {todos,campos}=require('../variantes/literal.cjs')
const {capas}=require('../signo028/base.cjs')
const ext=k=>!'ABCE'.includes(k[0])
// B1054–1056. Alineaciones manuales por ventanas continuas, visibles sin reconciliar los códigos.
const ejemplos=[
 ['barra48','Hv7',43,46,43,46],['barra48','Pv9',12,15,13,16],
 ['barra47','Qv3',16,21,15,20],['barra47','Gr5',17,21,17,21],
 ['duda','Qr5',1,7,1,7],
 ['doble66','Hr5',40,43,41,44],['doble66','Pr5',24,26,23,26],['doble66','Qr5',30,33,34,37],
 ['mano62','Hv3',19,22,19,22],['mano62','Pv5',24,28,24,27],['mano62','Qv6',9,13,8,12],
 ['entre200y10','Hv5',16,19,16,20],['entre200y10','Pv7',7,9,8,10],
 ['lista1','Hv9',26,30,26,30],['lista1','Pv10',36,39,36,39],
 ['lista2','Hv9',33,39,33,39],['lista2','Pv10',42,46,42,46],
 ['lista3','Hv9',48,51,48,51],['lista3','Pv10',52,55,52,55],
 ['barra522','Pr8',22,32,21,31],['region522','Qr8',42,49,42,50],
 ['espejo','Na3',12,18,13,19,'Nr3'],
 ['herramienta','Hr7',17,21,18,22],['herramienta','Pr6',52,56,50,54],['herramienta','Qr7',1,5,5,10],
 ['codo','Hr6',56,61,59,64],['codo','Pr6',23,28,23,28],['codo','Qr6',24,29,24,29],
 ['otraMano','Gr2',1,7,1,7],['otraMano','Kr2',11,17,11,17]
]
const rango=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i)
const filas=[]
for(const [tipo,id,a,b,i,j,l=id] of ejemplos){
 assert(ext(l)&&ext(id))
 const w=capas.T.find(([u])=>u===id)[1]
 const r=rango(i,j).map(n=>l+'-'+String(n).padStart(3,'0'))
 const t=rango(a,b).map(n=>w.find(z=>z.g===n)?.raw??'-')
 filas.push({tipo,t:id+'#'+a+'-'+b,lecturaT:t.join(' '),rrc:r[0]+'..'+j,lecturaRRC:r.map(k=>val(k)).join(' '),confianza:r.map(k=>m[k]?.confidence??'-').join(' ')})
}
tabla('cotejos88',filas)
const datosS=todos.filter(t=>ext(t.o)&&t.num>=200&&t.num<380&&t.num%100<80)
const esS=t=>t.suf.includes('s')
const resumen=[]
for(const [unidad,w] of [...agrupar(datosS,t=>t.num%10)].sort((a,b)=>a[0]-b[0])){
 const con=w.filter(esS)
 resumen.push({unidad,n:w.length,s:con.length,soportes:new Set(con.map(t=>t.o)).size,formas:[...new Set(con.map(t=>t.forma))].sort().join(' ')||'-'})
}
tabla('unidades88',resumen)
tabla('codos88',datosS.filter(t=>esS(t)||t.num%10===3).map(t=>({ref:t.ref,forma:t.forma,unidad:t.num%10,s:+esS(t),grupo:t.raw})))
const lineas=datos.T.map(continuo)
const literales=new Map(todos.filter(t=>ext(t.o)).map(t=>[t.ref,t]))
const flexion=[]
for(const s of lineas)for(const [i,t] of s.entries()){
 if(!['47','48','49','522','532','520','530'].includes(t.f))continue
 const v=literales.get(t.ref+'.'+t.k)
 assert(v&&v.num===+t.f)
 flexion.push({ref:v.ref,forma:v.forma,grupo:v.raw,antes:s[i-1]?.f??'-',despues:s[i+1]?.f??'-'})
}
tabla('literales88',flexion)
console.log(datosS.length,datosS.filter(esS).length,flexion.length)
