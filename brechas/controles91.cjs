'use strict'
// B1087–B1089. node brechas/controles91.cjs cotejo [--verificar]
const {datos,ed,tabla,assert}=require('./marcas85.cjs')
const {continuo,sec,pos}=require('./intervalos85.cjs')
const {familia}=require('./basesAccion.cjs')
const medidas=[],casos=[],grupos=[],series=[]
const patrones=['60 1 69','60 1 60 69','60 1 69 60 69','60 69','1 69','99 7','670 99 7','670 3 99 7','670 3']
const final=t=>t.a.length>1&&t.a.at(-1)==='3'
const texto=L=>L.map(t=>t.raw).join(' ')
for(const c of ed){
 const v=datos[c]
 for(const patron of patrones){
  const n=patron.split(' ').length,lista=[]
  for(const L of v){
   const s=continuo(L)
   for(let i=0;i+n<=s.length;i++){
    const a=s.slice(i,i+n)
    if(sec(a)!==patron)continue
    const t=a[0],u=a.at(-1),p=L.findIndex(z=>z.ref===t.ref),q=L.findIndex(z=>z.ref===u.ref)
    lista.push({c,patron,desde:pos(t),hasta:pos(u),familia:familia(t.id),mismoGrupo:+(p===q),
     entero:+(t.k===1&&u.k===u.n),iz:L[p-1]?.raw??'-',centro:texto(L.slice(p,q+1)),
     de:L[q+1]?.raw??'-',conf:L.slice(p,q+1).map(t=>t.conf).join('/')})
   }
  }
  casos.push(...lista)
  medidas.push({c,patron,n:lista.length,mismoGrupo:lista.filter(t=>t.mismoGrupo).length,
   fueraHPQ:lista.filter(t=>t.familia!=='HPQ').length,ubicaciones:lista.map(t=>t.desde).join(' | ')||'-'})
 }
 // No confundir componentes internos con los dos grupos autónomos 099 y 007.
 for(const L of v)for(let i=0;i<L.length;i++){
  const t=L[i],x=t.a.join('.'),s=L[i+1]?.a.join('.')
  if(x==='99'&&s==='7'){
   grupos.push({c,desde:t.ref,hasta:L[i+1].ref,previos:texto(L.slice(Math.max(0,i-4),i)),
    par:t.raw+' '+L[i+1].raw,despues:L[i+2]?.raw??'-'})
  }
  if(!final(t)||i&&final(L[i-1]))continue
  let j=i+1
  while(j<L.length&&final(L[j]))j++
  if(j-i<3)continue
  const w=L.slice(i,j),a=w.at(-1)
  series.push({c,desde:t.ref,hasta:a.ref,n:w.length,formas:texto(w),
   conf:w.map(t=>t.conf).join('/'),ultimoCon670:+a.a.includes('670'),
   despues:texto(L.slice(j,j+2))||'-',sueltaTrasOtra:+(L[j+1]?.a.join('.')==='3')})
 }
}
assert.deepEqual(grupos.filter(t=>t.c==='RRC').map(t=>t.desde),['Hr3-051','Pr3-042','Qr3-039','Xb1-004'])
for(const c of ed){
 const buscar=p=>medidas.find(t=>t.c===c&&t.patron===p)
 assert.equal(buscar('60 69').fueraHPQ,1)
 assert.equal(buscar('60 1 69').fueraHPQ,0)
 assert.equal(buscar('60 1 60 69').fueraHPQ,0)
 assert.equal(buscar('670 3 99 7').n,1)
}
tabla('secuencias91',medidas)
tabla('lugares91',casos)
tabla('cierres91',grupos)
tabla('listas91',series)
