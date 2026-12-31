'use strict'
// B843. Buscar por separado dos secuencias sin usar 3, 62, maro ni el verbo.
const {tabla,assert}=require('./base.cjs')
const {D}=require('./voz062.cjs')
const {ed}=require('./tercera003.cjs')
const {grupos,lista,partir,intervalo}=require('./personasMaro.cjs')
const trios=[],filas=[],largos=[]
for(const c of ed)for(const {id,y} of D){
 const a=grupos(c,id).filter(t=>t.k===1)
 const p=a.flatMap((t,i)=>t.x===8&&[600,605].includes(a[i+1]?.x)&&a[i+2]?.x===40&&a[i+2].g===t.g+2?[i]:[])
 const v=y.flatMap((w,i)=>w.some(x=>[184,427].includes(x))&&y[i+2]?.includes(40)&&y[i+4]?.includes(77)?[i]:[])
 if(p.length||v.length)trios.push({c,id,grupos:p.map(i=>a[i].g).join(',')||'-',
  formas:p.map(i=>a.slice(i,i+3).map(t=>t.raw).join('/')).join(',')||'-',
  palabras:v.map(i=>i+1).join(',')||'-',voz:v.map(i=>y.slice(i,i+5).map(w=>w.join('.')).join('/')).join(',')||'-'})
 if(p.length!==1||v.length!==1)continue
 const g=a[p[0]].g,w=v[0],b=intervalo(c,id,g,g+1)
 for(const libre of [0,1]){
  // La luna empieza el tramo siguiente. Se ensaya además el tramo completo hasta 007.
  const S=Array.from(partir(b,4,libre)).filter(s=>s[2].some(t=>t.g===g+1&&t.k===1))
  for(const [i,s] of S.entries())filas.push({c,id,g,W:w+1,libre,sol:i+1,cortes:s.map(lista).join('/'),
   voz:y.slice(w,w+4).map(x=>x.join('.')).join('/'),pares:[1,3].filter(j=>s[j].some(t=>t.x===3)&&y[w+j].includes(76)).length})
  const h=a.find(t=>t.g>g+2&&t.x===7).g,u=y.findIndex((t,i)=>i>w+4&&t.includes(194))
  assert(u>w+4)
  const f=intervalo(c,id,g,h)
  let n=0,uno=0,dos=0,luna=0,mas=0
  for(const s of partir(f,u-w+1,libre)){
   if(![[2,g+1],[4,g+2],[u-w,h]].every(([j,G])=>s[j].some(t=>t.g===G&&t.k===1)))continue
   n++
   const ac=(j,G)=>+s[j].some(t=>t.g===G&&t.x===3)
   uno+=ac(1,g);dos+=ac(3,g+1);luna+=ac(5,g+2);mas+=ac(6,g+2)
  }
  largos.push({c,id,libre,g,h,desde:w+1,hasta:u+1,componentes:f.length,segmentos:u-w+1,soluciones:n,
   estrellaW2:uno,aveW4:dos,lunaW6:luna,lunaW7:mas,maroW6:+y[w+5].includes(76),maroW7:+y[w+6].includes(76)})
 }
}
assert.equal(trios.length,12)
assert.deepEqual([...new Set(filas.map(t=>t.id))],['Ab3','Ab5'])
tabla('triosEstrella',trios)
tabla('estrellasMaro',filas)
tabla('hastaRei',largos)
