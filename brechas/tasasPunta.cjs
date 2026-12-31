'use strict'
// B888. Diferencia interna entre familias de signos, centrando las tasas por línea.
const {tabla,assert}=require('./base.cjs')
const {ed}=require('./tercera003.cjs')
const {datos}=require('./cierresIhe.cjs')
const {marca,palabras}=require('./marcasPunta.cjs')
const ejes=[4,10,22,45,53,63,7,8]
const clase=(q,f)=>(a)=>a.some((w,i)=>w===q&&(!f||marca(a,i)===f))
const filtros={
 iheN:clase('ihe','nominal'),iheI:clase('ihe','inicio'),hokoN:clase('hokohuki','nominal'),
 hokoI:clase('hokohuki','inicio'),hokoV:clase('hokohuki','verbal'),
 hukiV:clase('huki','verbal'),hukiN:clase('huki','nominal'),veroV:clase('vero','verbal'),
 tuuV:clase('tuu','verbal'),tokiN:clase('toki','nominal'),uaN:clase('ua','nominal'),
 rei:clase('rei'),raa:clase('raa'),tao:clase('tao'),sepultura:a=>a.some(t=>['ahu','avaga','avanga','marai','marae'].includes(t))
}
const grupos={todo:()=>true,sinA:id=>id[0]!=='A',sinB:id=>id[0]!=='B',sinC:id=>id[0]!=='C',sinE:id=>id[0]!=='E',
 AB:id=>'AB'.includes(id[0]),CE:id=>'CE'.includes(id[0])}
const round=x=>+x.toFixed(4)
function focos(c,G,objetivo){
 if(objetivo==='22f'||objetivo==='22sinF'){
  const f=G.raw.split('.').some(t=>/^0*22[a-z]*f/i.test(t))
  return G.xs.includes(22)&&(objetivo==='22f'?f:!f)
 }
 return G.xs.includes(objetivo)
}
function evaluar(c,D,tests,signos,radios,zonas){
 const salida=[],pares=[]
 const lineas=D.map(({id,y,g})=>({id,V:y.map(palabras),porX:Object.fromEntries(signos.map(x=>[x,g.filter(t=>focos(c,t,x))]))}))
 for(const [k,f] of Object.entries(tests))for(const r of radios){
  const L=[]
  for(const {id,V,porX} of lineas){
   const W=V.flatMap((a,j)=>f(a)?[j+1]:[])
   if(!W.length)continue
   const ix=new Set()
   for(const w of W)for(let h=Math.max(1,w-r);h<=Math.min(V.length,w+r);h++)ix.add(h)
   const cobertura=ix.size/V.length
   const X={}
   for(const x of signos){
    const a=porX[x],n=a.length
    if(!n)continue
    const ob=a.filter(t=>ix.has(t.W)).length
    X[x]={n,ob,esperado:n*cobertura}
   }
   L.push({id,m:W.length,X})
  }
  for(const [zona,acepta] of Object.entries(zonas)){
   const R=L.filter(t=>acepta(t.id))
   const m=R.reduce((n,t)=>n+t.m,0)
   for(const x of signos){
    let G=0,ob=0,esp=0,l=0,mas=0
    for(const {X} of R)if(X[x]){
     const t=X[x];G+=t.n;ob+=t.ob;esp+=t.esperado;l++;mas+=+(t.ob>t.esperado)
    }
    if(G)salida.push({c,k,r,zona,x,m,l,G,ob,esp:round(esp),exceso_pp:round(100*(ob-esp)/G),positivas:mas})
   }
   if(zona==='todo'||zona==='AB'||zona==='CE')for(const alt of [10,22,45,53,63,'22sinF']){
    if(!signos.includes(alt))continue
    let mas=0,menos=0,igual=0,suma=0
    for(const {X} of R)if(X[4]&&X[alt]){
     const d=X[4].ob/X[4].n-X[alt].ob/X[alt].n
     suma+=d
     if(d>0)mas++;else if(d<0)menos++;else igual++
    }
    const n=mas+menos+igual
    if(n)pares.push({c,k,r,zona,alt,n,mas,menos,igual,delta_pp:round(100*suma/n)})
   }
  }
 }
 return {salida,pares}
}
module.exports={evaluar,grupos,ejes}
if(require.main===module){
 for(const c of ed){
  const {salida,pares}=evaluar(c,datos(c),filtros,c==='RRC'||c==='T'?[...ejes,'22f','22sinF']:ejes,[1,2,3],grupos)
  assert(salida.length>0&&pares.length>0)
  tabla('tasasPunta'+c,salida)
  tabla('duelosPunta'+c,pares)
 }
}
