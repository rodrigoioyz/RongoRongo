'use strict'
// B962. Solo uno de los controles se mantiene constante. Contar sujetos léxicos probables y marcos.
const {D,voz}=require('./marcos226.cjs'),{tabla,assert}=require('./base.cjs')
const V=['oho','rere','moe','noho'],E=[],R=[],M=[]
for(const {id,g,y}of D)for(const [j,w] of y.entries()){
 const texto=voz(w),z=texto.split(' '),v=z.filter(x=>V.includes(x))
 if(v.length!==1)continue
 const x=v[0],i=z.indexOf(x),siguiente=voz(y[j+1]||[]),W=j+1
 const meta=z.indexOf('ki',i+1),ki=meta>=0?z.slice(meta).join(' '):siguiente.startsWith('ki ')?siguiente:'-'
 const marco=z.map((u,h)=>i===h?'_':u).join(' ')
 const patron=/^(?:(?:e )?(?:kua |ku |ka |mai tae )?_ (?:ko )?te tagata|(?:(?:e|ko te|eko te|te) )?tagata (?:kua |mai tae )?_)(?: (?:i|ki|era|ra|mai|atu|ana|e)\b.*)?$/.test(marco)
 const C=g.filter(t=>t.xs.includes(226)),d=C.length?Math.min(...C.map(t=>Math.abs(t.W-W))):999
 E.push({id,W,v:x,texto,marco,ki,anexo:+(meta<0&&ki!=='-'),siguiente:siguiente||'-',tagata:+patron,d,refs:C.filter(t=>Math.abs(t.W-W)<=2).map(t=>t.ref).join('|')||'-'})
}
const comb=(n,k)=>{if(k<0||k>n)return 0;let u=1;for(let i=1;i<=k;i++)u*= (n-i+1)/i;return Math.round(u)}
for(const corte of ['tagata','mismoMarco','mismoMarcoLinea','mismoKi','mismoKiInterno'])for(const tipo of ['reposo','rere','conjunto'])for(const radio of [2,0,1])for(const sinCa2 of [0,1]){
 const L=new Map()
 for(const t of E){
  if(sinCa2&&t.id==='Ca2')continue
  if(t.v!=='oho'&&(tipo==='reposo'&&t.v==='rere'||tipo==='rere'&&t.v!=='rere'))continue
  if(corte.startsWith('mismoKi')?(t.ki==='-'||corte==='mismoKiInterno'&&t.anexo):!t.tagata)continue
  const k=corte.startsWith('mismoKi')?t.ki:corte==='tagata'?t.id[0]:corte==='mismoMarco'?t.marco:t.id+' '+t.marco
  if(!L.has(k))L.set(k,[]);L.get(k).push(t)
 }
 let hist=[1],a=0,b=0,u=0,h=0,k=0,ninf=0,esp=0
 for(const [clave,ts]of L){
  const n=ts.length,q=ts.filter(t=>t.v==='oho'),m=q.length
  if(!m||m===n)continue
  const r=ts.filter(t=>t.d<=radio).length,f=q.filter(t=>t.d<=radio).length
  if(!sinCa2&&radio===2)M.push({corte,tipo,clave,n,m,si:f,otros:r-f,casos:ts.map(t=>t.id+'#'+t.W+'='+t.v+(t.d<=radio?'*':'')).join('|')})
  k++;a+=m;b+=n-m;u+=f;h+=r-f;esp+=r*m/n
  if(!r||r===n)continue
  ninf++
  let H=Array(hist.length+m).fill(0)
  for(let j=0;j<=m;j++){
   const p=comb(r,j)*comb(n-r,m-j)/comb(n,m)
   hist.forEach((v,i)=>H[i+j]+=v*p)
  }
  hist=H
 }
 assert(Math.abs(hist.reduce((a,b)=>a+b,0)-1)<1e-6)
 R.push({corte,tipo,radio,sinCa2,estratos:k,informativos:ninf,oho:a,con226:u,otros:b,otros226:h,esperado:+esp.toFixed(4),cola:ninf?+hist.slice(u).reduce((a,b)=>a+b,0).toFixed(5):'-'})
}
tabla('verbos226',E);tabla('condicion226',R);tabla('estratos226',M)
