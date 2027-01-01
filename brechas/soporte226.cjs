'use strict'
// B965. Probar la interacción observada en B964 sin mezclar aislados y compuestos.
const {leer}=require('./calcosMoko.cjs'),{tabla,assert}=require('./base.cjs')
const todas=leer('eleccionesPaso').filter(t=>t[0]==='RRC'&&t[5]==='P'&&'EB'.includes(t[6]))
const C=[],R=[]
const choose=(n,k)=>{if(k<0||k>n)return 0;let v=1;for(let i=1;i<=k;i++)v=v*(n+1-i)/i;return Math.round(v)}
for(const r of [2,1,0])for(const mas of [0,1])for(const solo of [0,1])for(const criterio of ['pieza','piezaTipo','piezaLiteral','linea','lineaTipo','lineaLiteral'])for(const zona of ['todo','sinAa3','sinAa3Bv11','sinB','sinA']){
 const t=todas.filter(([,id,,,,,,m,k])=>+m===mas&&+k===r&&(zona==='todo'||zona==='sinAa3'&&id!=='Aa3'||zona==='sinAa3Bv11'&&!['Aa3','Bv11'].includes(id)||zona==='sinB'&&id[0]!=='B'||zona==='sinA'&&id[0]!=='A'))
 const S=new Map()
 for(const [,id,ref,raw,,h,p,,,z,W]of t){
  if(solo&&!['M','R'].includes(z))continue
  const clave=(criterio.startsWith('pieza')?id[0]:id)+(criterio.endsWith('Tipo')?(raw==='226'?'/solo':'/compuesto'):criterio.endsWith('Literal')?'/'+raw:'')
  if(!S.has(clave))S.set(clave,[])
  S.get(clave).push({ref,p,z})
 }
 let hist=[1],n=0,inform=0,obs=0,esp=0,casos=0
 for(const [k,z]of S){
  n+=z.length
  const l=z.length,e=z.filter(t=>t.p==='E').length,a=z.filter(t=>t.z==='M').length,b=z.filter(t=>t.z==='M'&&t.p==='E').length
  if(!a||l===a||!e||l===e)continue
  if(r===2&&!mas&&zona==='todo')C.push({solo,criterio,k,l,e,a,b,refs:z.map(t=>t.ref+'='+t.p+t.z).join('|')})
  inform++;obs+=b;esp+=e*a/l;casos+=l
  const H=Array(hist.length+e).fill(0)
  for(let i=0;i<=e;i++){const p=choose(a,i)*choose(l-a,e-i)/choose(l,e);hist.forEach((u,j)=>H[i+j]+=p*u)}
  hist=H
 }
 assert(Math.abs(hist.reduce((a,b)=>a+b,0)-1)<1e-6)
 R.push({r,mas,solo,criterio,zona,n,inform,casos,obs,esp:+esp.toFixed(4),cola:inform?+hist.slice(obs).reduce((s,u)=>s+u,0).toFixed(5):'-'})
}
tabla('soporte226',R);tabla('comparables226',C)
