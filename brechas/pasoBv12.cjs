'use strict'
// B954. No se impone que el verbo ni los nombres de las extremidades caigan en un G concreto.
const {tabla,assert}=require('./base.cjs'),{datos}=require('./cierresIhe.cjs'),{glosa}=require('./tupu.cjs'),{ed}=require('./tercera003.cjs')
const {m}=require('./basesAccion.cjs'),{imagen,git,leer}=require('./calcosMoko.cjs')
const ya=new Set([...leer('vista26').map(t=>t[0]),...leer('gesto226').map(t=>t[3]),...leer('calcosOho78').map(t=>t[0])])
const vis=Array.from({length:18},(_,j)=>'Bb12-0'+(19+j)).filter(k=>!ya.has(k))
tabla('calcosPaso',vis.map(ref=>({ref,raw:m[ref].transliteration,git:git(imagen(ref))})))
const A=[],F=[],C=[],R=[]
for(const c of ed)for(const {g,y,id} of datos(c)){
 for(const [j,t] of g.entries()){
  const u=g[j+1]
  if(!u)continue
  for(const [x,z]of [[60,6],[6,60]])if(t.xs.includes(x)&&u.xs.includes(z)){
   A.push({c,id,G:t.g,G2:u.g,x,z,primero:t.raw,segundo:u.raw,W:t.W,W2:u.W,voz:y.slice(Math.max(0,t.W-3),u.W+2).map(glosa).join(' / ')})
  }
 }
 if(c!=='RRC')continue
 for(const [j,w]of y.entries())if(/\brave ika\b/.test(glosa(w))){
  const zona=g.filter(t=>Math.abs(t.W-j-1)<=2)
  F.push({id,W:j+1,anterior:glosa(y[j-1]||[]),texto:glosa(w),grupos:zona.map(t=>t.ref+'='+t.raw).join('|')})
 }
 if(id!=='Bv12')continue
 const G=n=>g.find(t=>t.g===n),voz=n=>glosa(y[n-1])
 assert.deepEqual([36,37,38].map(voz),['e tagata vae oho','ki te rima','rave ika'])
 for(const [l,L]of [[24,33],[23,31],[22,30]])for(const [r,H]of [[29,39],[30,40],[32,43],[34,45]])for(const [min,max]of [[1,2],[0,2],[1,3]]){
  const v=[],w=[]
  function rec(i,j){
   if(i===r){
    if(j!==H)return
    const [a,b,d]=[w[36],w[37],w[38]],pie=+(a===27),mano=+(b===28),pez=+(d===28)
    v.push({a,b,d,pie,mano,pez,pieMano:pie*mano,piePez:pie*pez,manoPez:mano*pez,tres:pie*mano*pez})
    if(l===24&&r===29&&min===1&&max===2)C.push({n:v.length,G25:w.indexOf(25),G26:w.indexOf(26),G27:w.indexOf(27),G28:w.indexOf(28),reparto:w.slice(L+1,H).join(' '),...v.at(-1)})
    return
   }
   for(let n=min;n<=max;n++){
    const restantes=H-j-n
    if(restantes<(r-i-1)*min||restantes>(r-i-1)*max)continue
    for(let k=j;k<j+n;k++)w[k]=i
    rec(i+1,j+n)
   }
  }
  rec(l+1,L+1)
  const s=k=>v.reduce((a,b)=>a+b[k],0)
  R.push({l,L,r,H,min,max,iz:G(l).raw+'='+voz(L),de:G(r).raw+'='+voz(H),n:v.length,...Object.fromEntries(['pie','mano','pez','pieMano','piePez','manoPez','tres'].map(k=>[k,s(k)]))})
 }
}
assert.equal(C.length,4)
tabla('crucesPieMano',A)
tabla('raveIka',F)
tabla('cuatroBv12',C)
tabla('pasoBv12',R)
