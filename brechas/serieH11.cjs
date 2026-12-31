'use strict'
// B759. node brechas/serieH11.cjs cotejo [--verificar]
const {tabla,assert}=require('./base.cjs')
const {campos}=require('../variantes/literal.cjs')
const {clases,sitios}=require('../signo028/base.cjs')
const barras=new Set(campos.filter(t=>t.marca).map(t=>t.loc))
const series=[],candidatos=[]
for(const c of clases){
 for(const {id,ref,t,a,i,v} of sitios(c)){
  const limpio=u=>u&&u.x>0&&u.x!==128&&u.x<999&&!(c==='T'&&barras.has(id+'#'+u.g))
  if(!limpio(t))continue
  // Control por componentes. Se mantienen las bases 591, 594 y 598
  // que Barthel descompone expresamente, separadas del 009 literal.
  const s=a[i+1]
  if([65,66].includes(t.x)&&limpio(s)&&[9,591,594,598].includes(s.x)){
   const previo=a[i-t.k],sig=a[i+1+s.n-s.k+1]
   candidatos.push({capa:c,ref,base:t.x,segundo:s.x,unidad:t.g===s.g?'mismo':'separados',
    antes:limpio(previo)?previo.raw:'?',primero:t.raw,otro:t.g===s.g?'-':s.raw,despues:limpio(sig)?sig.raw:'?'})
  }
  // Recorrer todos los pares de grupos contiguos de dos o más componentes.
  // La primera base X queda libre. Se permiten elementos posteriores al segundo.
  if(t.k!==1||t.n<2||![9,6].includes(v(1)))continue
  const q=a[i+t.n]
  if(!q||q.g!==t.g+1||q.k!==1||q.n<2||q.x!==t.x)continue
  if(!a.slice(i,i+t.n+q.n).every(limpio))continue
  const b=v(t.n+1)
  if(v(1)===6&&b!==9)continue
  series.push({capa:c,ref,base:t.x,primero:t.raw,segundo:q.raw,de:v(1),a:b,
   coincideResto:+(t.n===q.n&&a.slice(i+2,i+t.n).every((u,j)=>u.x===v(t.n+2+j)))})
 }
 const pares=series.filter(z=>z.capa===c&&z.de===9)
 const seis=pares.filter(z=>z.a===6)
 assert.equal(pares.length,12)
 assert.deepEqual(seis.map(z=>z.base).sort(),[65,66,66,66])
 assert(seis.every(z=>z.coincideResto))
 const centros=candidatos.filter(z=>z.capa===c&&z.segundo===9)
 assert.equal(centros.length,c==='D2'?6:5)
 console.log(c,'009 a 006',seis.length,'inverso',series.filter(z=>z.capa===c&&z.de===6).length)
}
tabla('serieH11',series)
tabla('enlacesH11',candidatos)
