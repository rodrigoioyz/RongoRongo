'use strict'
// B1003. Contrastes posteriores. No se incluyen los grupos con 256 ni la tablilla C.
const {tabla,assert}=require('./base.cjs'),{locales,local,unicos}=require('./cruce256.cjs')
const X=locales.filter(t=>!t.t.xs.includes(256)),marca=t=>t.t.xs.includes(63)
const G=X.filter(marca),ids=[...new Set(G.map(t=>t.id))]
const series=['Br4','Br5','Br6','Er1','Er2','Er3']
const bloques={todos:ids,A:ids.filter(k=>k[0]==='A'),B:ids.filter(k=>k[0]==='B'),E:ids.filter(k=>k[0]==='E'),series,resto:ids.filter(k=>!series.includes(k))}
const f=x=>+x.toPrecision(8),sum=a=>a.reduce((u,v)=>u+v,0)
const conv=(p,q)=>{const a=Array(p.length+q.length-1).fill(0)
 p.forEach((x,i)=>q.forEach((y,j)=>a[i+j]+=x*y));return a}
function estado(lista){
 let p=[1],obs=0
 for(const {a,d} of lista){p=conv(p,d);obs+=a}
 assert(Math.abs(sum(p)-1)<1e-8)
 return {real:obs,media:f(sum(p.map((v,i)=>v*i))),cola:f(sum(p.slice(obs)))}
}
const A=[],B=[],C=[],D=[]
for(const q of ['q','lineal'])for(const r of [1,2]){
 const lineas=ids.map(id=>{
  const z=G.filter(t=>t.id===id),y=z[0].y,w=z[0].W.C
  const d=Array(z.length+1).fill(0),a=unicos(z,'C',q,r)
  for(let s=0;s<y.length;s++){
   const W={C:w.map(j=>1+(j-1+s)%y.length).sort((a,b)=>a-b)}
   d[unicos(z.map(t=>({...t,W})),'C',q,r)]+=1/y.length
  }
  const u={id,a,d,n:z.length,m:w.length}
  A.push({id,q,r,n:z.length,tokiW:w.length,...estado([u]),grupos:z.map(t=>t.t.ref+'='+t.t.raw+'~'+t[q].toFixed(2)).join(' '),W:w.join(' ')||'-'})
  return u
 })
 for(const [bloque,lista]of Object.entries(bloques)){
  const g=lineas.filter(t=>lista.includes(t.id))
  const m=locales.filter(t=>t.i===1&&(bloque==='todos'||bloque==='series'&&series.includes(t.id)||bloque==='resto'&&!series.includes(t.id)||t.id[0]===bloque))
  B.push({q,r,bloque,lineas:g.length,n:sum(g.map(t=>t.n)),tokiW:sum(g.map(t=>t.m)),todosWconToki:sum(m.map(t=>t.W.C.length)),...estado(g)})
 }
 const base=t=>t.t.raw.split('.').filter(x=>x!=='63').join('.')
 const elegir=(n,k)=>{if(k<0||k>n)return 0;let v=1;for(let i=1;i<=k;i++)v*=((n+1-i)/i);return v}
 const cerca=t=>local(t,'C',q,r).length>0,pares=[]
 for(const id of ids){
  const fila=X.filter(t=>t.id===id)
  for(const b of new Set(fila.filter(marca).map(base))){
   if(!b)continue
   const p=fila.filter(t=>marca(t)&&base(t)===b),u=fila.filter(t=>!marca(t)&&t.t.raw===b)
   if(!u.length)continue
   const h=p.filter(cerca).length,k=u.filter(cerca).length,m=h+k,n=p.length+u.length
   const d=Array.from({length:p.length+1},(_,i)=>elegir(m,i)*elegir(n-m,p.length-i)/elegir(n,p.length))
   const s=x=>x.map(t=>t.t.ref+'='+t.t.raw+'~'+t[q].toFixed(2)).join(' ')
   C.push({id,q,r,base:b,con:p.length,acCon:h,sin:u.length,acSin:k,refsCon:s(p),refsSin:s(u),W:p[0].W.C.join(' ')||'-'})
   pares.push({a:h,d,b,u:u.length,p:p.length,k,variable:+(m>0&&m<n)})
  }
 }
 for(const [tipo,g]of [['todos',pares],['200',pares.filter(t=>t.b==='200')],['demas',pares.filter(t=>t.b!=='200')]]){
  D.push({q,r,tipo,estratos:g.length,variables:sum(g.map(t=>t.variable)),con:sum(g.map(t=>t.p)),sin:sum(g.map(t=>t.u)),acSin:sum(g.map(t=>t.k)),...estado(g)})
 }
}
assert.equal(G.length,99)
tabla('giros063',A);tabla('secciones063',B);tabla('pares063',C);tabla('fijos063',D)
