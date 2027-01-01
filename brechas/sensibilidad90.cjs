'use strict'
const {datos,ed,unicos,familias,unir,agrupar,num,tabla,assert}=require('./marcas85.cjs')
const {continuo,sec,clase,pos}=require('./intervalos85.cjs')
const {keys,val,key,m,familia}=require('./basesAccion.cjs')
const {todos,campos,lineas}=require('../variantes/literal.cjs')
const {capas}=require('../signo028/base.cjs')
const ext=k=>!'ABCE'.includes(k[0])

// B1073. Exploración posterior a transferencia90. Se vuelve a estimar el modelo
// izquierdo en cada subconjunto, con sus propias proporciones y permutaciones.
const diagnostico=[],pruebas=[],muestras=[],nsim=999
const red=x=>+x.toFixed(6)
const objetivo=f=>['1','5'].includes(f)
function preparar(c){
 const a=[]
 for(const L of datos[c]){
  const s=continuo(L)
  for(let i=1;i<s.length-1;i++){
   const t=s[i],u=s[i-1]
   if(!objetivo(t.f))continue
   const v=L.find(q=>q.ref===t.ref)
   a.push({c,p:pos(t),fam:familia(t.id),loc:clase(t),obj:t.id[0],grupo:v.raw,anterior:u.f,iz:objetivo(u.f)?'X':u.f,unido:+(t.ref===u.ref),f:t.f})
  }
 }
 return a
}
function contraste(c,recorte,a,seed){
 const N=a.length,indices=a.map((_,i)=>i),ini=a.map(t=>+(t.f==='5'))
 let state=seed
 const azar=n=>{
  state=(state+0x6D2B79F5)>>>0
  let t=Math.imul(state^(state>>>15),1|state)
  t^=t+Math.imul(t^(t>>>7),61|t)
  return Math.floor(n*((t^(t>>>14))>>>0)/4294967296)
 }
 const estratos=Array.from(agrupar(indices,i=>a[i].obj+'/'+a[i].loc).values())
 const moviles=estratos.filter(I=>new Set(I.map(i=>ini[i])).size===2).flat().length
 const n5=ini.reduce((r,v)=>r+v,0),n1=N-n5
 const reglas=indices.map(i=>{
  const z=a[i],otros=indices.filter(j=>a[j].fam!==z.fam)
  const train=otros.filter(j=>a[j].iz===z.iz)
  const total5=otros.reduce((r,j)=>r+ini[j],0)
  return {total5,total1:otros.length-total5,train,ok:new Set(train.map(j=>a[j].fam)).size>=2}
 })
 function medir(y,detalle=false){
  let ac1=0,ac5=0,d1=0,d5=0
  for(let i=0;i<N;i++){
   const {train,ok,total1,total5}=reglas[i]
   if(!ok||!total1||!total5)continue
   const v=train.reduce((r,j)=>r+y[j],0),q=Math.sign(v*total1-(train.length-v)*total5)
   if(!q)continue
   if(y[i]){ac5+=+(q===1);d5++}else{ac1+=+(q===-1);d1++}
  }
  const ba=.5+.25*((2*ac1-d1)/n1+(2*ac5-d5)/n5)
  return detalle?{n1,d1,ac1,n5,d5,ac5,cobertura:red((d1+d5)/N),BA:red(ba)}:ba
 }
 const b=medir(ini)
 let mejor=0,suma=0
 for(let t=0;t<nsim;t++){
  const y=ini.slice()
  for(const I of estratos)for(let j=I.length-1;j>0;j--){
   const k=I[azar(j+1)],h=I[j]
   ;[y[h],y[k]]=[y[k],y[h]]
  }
  const r=medir(y)
  suma+=r;mejor+=+(r>=b-1e-12)
 }
 pruebas.push({c,recorte,...medir(ini,true),moviles,mediaNula:red(suma/nsim),pDescriptiva:(mejor+1)/(1+nsim),seed})
}
for(const [i,c] of ['RRC','T','D2'].entries()){
 const a=preparar(c),palo=c==='RRC'?'381':'380'
 for(const [k,w] of agrupar(a,t=>t.iz+' '+t.unido)){
  const [iz,unido]=k.split(' '),U=w.filter(t=>t.f==='1'),C=w.filter(t=>t.f==='5')
  const F=g=>[...new Set(g.map(t=>t.fam))].sort().join(' ')||'-'
  diagnostico.push({c,iz,unido,n1:U.length,n5:C.length,fam1:F(U),fam5:F(C)})
 }
 muestras.push(...a.filter(t=>t.iz===palo))
 const recortes={
  todos:()=>true,
  sinFigura:t=>t.iz!==palo,
  sinX:t=>t.iz!=='X',
  dentro:t=>t.unido,
  frontera:t=>!t.unido,
  suelto:t=>t.loc==='suelto',
  sinFiguraNiX:t=>t.iz!==palo&&t.iz!=='X',
  fronteraSinX:t=>!t.unido&&t.iz!=='X',
  sinGK:t=>t.fam!=='GK',
  sinGKniHPQ:t=>!['GK','HPQ'].includes(t.fam),
  fronteraSinHPQ:t=>t.fam!=='HPQ'&&!t.unido,
  dentroSinHPQ:t=>t.fam!=='HPQ'&&t.unido
 }
 let j=0
 for(const [r,f] of Object.entries(recortes))contraste(c,r,a.filter(f),90101+10*[0,2,4][i]+100*j++)
}
tabla('sensibilidad90',pruebas)
tabla('vecinos90',diagnostico)
tabla('muestras90',muestras)
