'use strict'
// B757. node brechas/paralelosH11.cjs cotejo [--verificar]
const {tabla,assert}=require('./base.cjs')
const {campos}=require('../variantes/literal.cjs')
const {clases,sitios}=require('../signo028/base.cjs')
const cortes=new Set(campos.filter(t=>t.marca).map(t=>t.loc))
const marcos=[],pares=[]
for(const c of clases){
 const familias={406:[],624:[]}
 for(const {id,t,ref,tramo,v,a,i} of sitios(c)){
  // No abrir ventanas sobre una barra, incógnita o límite de línea.
  const bueno=(l,h)=>{
   for(let j=l;j<=h;j++){
    const u=a[i+j]
    if(!u||!u.x||u.x===128||u.x>=999||(c==='T'&&cortes.has(id+'#'+u.g)))return false
   }
   return true
  }
  if(v(-1)===7&&v(1)===1&&v(3)===1&&v(5)===7&&bueno(-1,5))
   marcos.push({capa:c,prueba:'007',ref,centro:t.f,grupo:t.raw,tramo:tramo(-1,5)})
  if(v(-2)===600&&[365,360].includes(v(-1))&&v(-1)===v(1)&&bueno(-2,1))
   marcos.push({capa:c,prueba:'simetria',ref,centro:t.f,grupo:t.raw,tramo:tramo(-2,1)})
  if(familias[t.x]&&bueno(-1,1))familias[t.x].push({ref,iz:v(-1),de:v(1),tramo:tramo(-1,1)})
 }
 for(const p of familias[406])for(const q of familias[624])if(p.iz===q.iz&&p.de===q.de)
  pares.push({capa:c,lugar406:p.ref,lugar624:q.ref,iz:p.iz,de:p.de,tramo406:p.tramo,tramo624:q.tramo})
 const valores=prueba=>marcos.filter(z=>z.capa===c&&z.prueba===prueba).map(z=>parseInt(z.centro,10)).sort()
 assert.deepEqual(valores('007'),[406,624,624])
 assert.deepEqual(valores('simetria'),c==='D2'?[406,602,718]:[406,718])
 const paresC=pares.filter(z=>z.capa===c)
 assert.equal(paresC.length,2)
 assert(paresC.every(z=>z.iz===7&&z.de===1))
}
tabla('paralelosH11',marcos)
tabla('entornosH11',pares)
console.log('OK',marcos.length,'ventanas y',pares.length,'pares entre las tres capas')
