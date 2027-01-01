'use strict'
// B1058. Extensión exploratoria del cotejo Qv6. Las apariciones de X deben ser consecutivas entre sí.
// Se permite que la versión más corta conserve una o dos de las tres marcas.
const {datos,ed,agrupar,tabla,assert}=require('./marcas85.cjs')
const {familia}=require('./basesAccion.cjs')
const largos=[],pares=[],ventanas=[],posiciones=[],recuento=[]
for(const c of ed){
 const segmentos=datos[c].map(L=>({L,v:L.map(t=>t.a.join('.'))}))
 const indice=new Map()
 for(const {L,v} of segmentos)for(let i=0;i<L.length;i++){
  for(let n=3;n<=9&&i+n<=v.length;n++){
   let f=v.slice(i,i+n).join(' ')
   if(!indice.has(f))indice.set(f,[])
   indice.get(f).push({ref:L[i].ref,id:L[i].id,iz:v[i-1],de:v[i+n]})
  }
  const x=v[i]
  if(!['200.1','200.63','200.63.1'].includes(x))continue
  posiciones.push({c,ref:L[i].ref,forma:x,iz:v[i-1]||'-',de:v[i+1]||'-',familia:familia(L[i].id)})
 }
 for(const {L,v} of segmentos)for(let i=0;i+5<v.length;i++){
  const X=v[i],j=v.indexOf(X,i+1),k=v.indexOf(X,j+1)
  if(j-i<2||j-i>4||k-j<2||k-j>4||k+1>=v.length)continue
  const bases=[v[i+1],v[j+1],v[k+1]]
  if(bases.includes(X))continue
  const distintas=+(new Set(bases).size===3)
  const largo=L[i].ref,extenso=v.slice(i,k+2).join(' '),iz=v[i-1],de=v[k+2]
  const item={c,largo,X,distintas,extenso,iz:iz||'-',de:de||'-'}
  largos.push(item)
  for(let n=0;n<7;n++){
   const mascara=n.toString(2).padStart(3,'0')
   const corto=[i,j,k].flatMap((p,u)=>v.slice(p+(mascara[u]==='0'?1:0),[j,k,k+2][u])).join(' ')
   for(const b of indice.get(corto)||[]){
    if(b.id[0]===largo[0])continue
    // El prefijo del primer término podría quedar fuera de la ventana. No contarlo como eliminado.
    if(mascara[0]==='0'&&b.iz===X)continue
    const izq=+(!!iz&&iz===b.iz),der=+(!!de&&de===b.de)
    pares.push({...item,mascara,ref:b.ref,corto,antes:b.iz||'-',tras:b.de||'-',izq,der,otraFamilia:+(familia(largo)!==familia(b.id))})
   }
  }
 }
 for(const restriccion of ['distintas','libre']){
  const ok=t=>t.c===c&&(restriccion==='libre'||t.distintas)
  const W=largos.filter(ok),M=pares.filter(ok),Z=M.filter(t=>t.mascara==='000'&&t.antes!=='-')
  const contar=w=>new Set(w.map(t=>t.largo)).size
  recuento.push({c,restriccion,largos:W.length,con600:W.filter(t=>t.X==='600').length,mascaraParcial:contar(M.filter(t=>t.mascara!=='000')),cero:contar(Z),unFlanco:contar(Z.filter(t=>t.izq||t.der)),dosFlancos:contar(Z.filter(t=>t.izq&&t.der)),ambosExternos:contar(Z.filter(t=>t.izq&&t.der&&t.otraFamilia))})
 }
}
for(const [id,i,j] of [['Hv3',27,35],['Pv5',31,38],['Qv6',20,31],['Nr5',16,23],['Da5',17,21]]){
 const {key,val}=require('./basesAccion.cjs')
 const r=Array.from({length:j-i+1},(_,a)=>key(id+'-000',i+a))
 ventanas.push({ref:r[0],fin:r.at(-1),texto:r.map(t=>val(t)).join(' ')})
}
assert(pares.some(t=>t.largo==='Qv6-022'&&t.ref==='Hv3-029'&&t.mascara==='000'&&t.izq&&t.der))
assert(!pares.some(t=>t.mascara[0]==='0'&&t.antes===t.X))
tabla('triple88',recuento)
tabla('trios88',largos)
tabla('mascaras88',pares)
tabla('ventanas88',ventanas)
tabla('posiciones88',posiciones)
