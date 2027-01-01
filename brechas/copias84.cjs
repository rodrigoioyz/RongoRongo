'use strict'
// B1017, exploración interna en dos familias, separada de B1014.
const {capas,loc}=require('../signo028/base.cjs')
const {campos}=require('../variantes/literal.cjs')
const {tabla}=require('./base.cjs')
const marcas=new Set(campos.filter(t=>t.marca).map(t=>t.loc))
const limpio=t=>!!t&&t.x>0&&t.x<999&&t.x!==128
const grupos=[[5,52],[430,670],[430,600],[670,600]]
const resumen=[],variantes=[]
for(const [c,lineas] of Object.entries(capas))for(const fam of ['HPQ','GK']){
 const centros=[]
 for(const [id,a] of lineas){
  if(!fam.includes(id[0]))continue
  for(let i=1;i+1<a.length;i++){
   const t=a[i]
   if(![5,52,430,600,670].includes(t.x))continue
   const ventana=(r,bordes,literal=false)=>{
    if(i<r||i+r>=a.length)return ''
    const w=a.slice(i-r,i+r+1)
    if(w.some((p,k)=>!limpio(p)||(k&&c==='T'&&p.k===1&&marcas.has(id+'#'+p.g))))return ''
    return w.map((p,k)=>(k?(bordes&&w[k-1].g===p.g?'.':'-'):'')+(k===r?'X':literal?p.f:p.x)).join('')
   }
   if(ventana(1,false))centros.push({soporte:id[0],x:t.x,f:t.f,ref:loc(t),simple:ventana(1,false),
     uno:ventana(1,true),dos:ventana(2,true),tres:ventana(3,true),literal:ventana(2,true,true)})
  }
 }
 for(const [x,y] of grupos){
  const A=centros.filter(t=>t.x===x),B=centros.filter(t=>t.x===y)
  const contar=(a,b,k)=>new Set(a.filter(p=>p[k]&&b.some(q=>p.soporte!==q.soporte&&p[k]===q[k])).map(p=>p[k])).size
  resumen.push({c,fam,x,y,num1:contar(A,B,'simple'),bordes1:contar(A,B,'uno'),bordes2:contar(A,B,'dos'),
   bordes3:contar(A,B,'tres'),literal2T:c==='T'?contar(A,B,'literal'):'NA',
   control2X:contar(A,A,'dos'),control2Y:contar(B,B,'dos')})
  for(const a of A)for(const b of B)if(a.soporte!==b.soporte&&a.simple===b.simple){
   variantes.push({c,fam,x:a.f,y:b.f,posX:a.ref,posY:b.ref,marcoX:a.tres||a.dos||a.uno,
     marcoY:b.tres||b.dos||b.uno,bordes1:+(a.uno===b.uno),bordes2:+!!(a.dos&&a.dos===b.dos),
     bordes3:+!!(a.tres&&a.tres===b.tres),literal2T:c==='T'?+!!(a.literal&&a.literal===b.literal):'NA'})
  }
 }
}
tabla('copias84',resumen)
if(variantes.length)tabla('cambios84',variantes)
console.log(variantes.length)
// Pasajes de inspección, elegidos después de la comparación.
const {val,m}=require('./basesAccion.cjs')
const revisados=[['Hr8',30,34],['Pr7',51,55],['Hr3',48,52],['Qr3',36,40],['Pr3',39,43]]
const cuadros=[]
for(const [l,inicio,fin] of revisados)for(let j=inicio;j<=fin;j++){
 const id=l+'-'+String(j).padStart(3,'0')
 cuadros.push({id,RRC:val(id),conf:m[id]?.confidence??'NA',
  imagen:'https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/'+l[0]+'/'+id+'.png'})
}
tabla('pasajes84',cuadros)
