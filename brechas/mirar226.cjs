'use strict'
// B971. Retirar Br9 y Bv3, preguntar si la hipótesis local de alternancia se transporta.
const {tabla,assert}=require('./base.cjs'),{datos}=require('./cierresIhe.cjs'),{voz}=require('./marcos226.cjs')
const {optimos}=require('./juntasTrama.cjs'),{ed}=require('./tercera003.cjs')
const M=[],L=[],I=[],J=[]
for(const c of ed){
 const D=datos(c).filter(t=>!['Br9','Bv3'].includes(t.id)),a=c==='RRC'?226:301
 for(const modo of ['puro','compuestoTambien'])for(const radio of [2,1,0]){
  const R=[]
  for(const {id,g,y}of D){
   const G=g.filter(t=>t.xs.includes(a)!==t.xs.includes(381)&&(modo!=='puro'||t.xs.length===1))
   const W=y.flatMap((w,i)=>{
    const v=voz(w),X=v.split(' ').filter(x=>x==='ui'||x==='oho')
    if(X.length!==1)return []
    return [{a:i+1,b:i+1,v,x:X[0],persona:+/\btagata\b/.test(v),ki:+(/\bki\b/.test(v)||voz(y[i+1]||[]).startsWith('ki '))}]
   })
   const {L:pares}=optimos(G,W,radio)
   for(const w of W){
    const u=pares.map(l=>l.find(([t,q])=>q===w)?.[0]),z=[...new Set(u.map(t=>t?t.xs.includes(a)?a:381:'-'))]
    const r={c,id,modo,radio,W:w.a,verbo:w.x,persona:w.persona,ki:w.ki,valor:z.length===1?z[0]:'?',refs:[...new Set(u.map(t=>t?.ref||'-'))].join('|'),texto:w.v}
    if(radio===2&&modo==='puro')L.push(r)
    R.push(r)
   }
  }
  for(const filtro of ['todo','tagata','ki','ambos'])for(const x of ['ui','oho']){
   const v=R.filter(t=>t.verbo===x&&(filtro==='todo'||(filtro==='tagata'?t.persona:filtro==='ki'?t.ki:t.persona&&t.ki)))
   M.push({c,modo,radio,filtro,x,n:v.length,primero:a,conPrimero:v.filter(t=>t.valor===a).length,con381:v.filter(t=>t.valor===381).length,duda:v.filter(t=>t.valor==='?').length,sin:v.filter(t=>t.valor==='-').length})
  }
 }
}
for(const {id,g,y}of datos('T'))for(const t of g.filter(t=>t.xs.includes(74))){
 const grupo=t.raw.trim().replace(/(^|[.:])0+(?=\d)/g,'$1')
 const clase=grupo==='6.74f'?'6.74f':/(^|[.:])74f($|[.:])/.test(grupo)?'otro74f':'otrasFormas'
 const zonas=y.flatMap((w,i)=>Math.abs(i+1-t.W)<=2?[voz(w)]:[])
 const hay=re=>+zonas.some(s=>re.test(s))
 I.push({id,ref:t.ref,raw:t.raw,W:t.W,clase,huaga:hay(/\bhuaga\b/),hua:hay(/\bhua\b/),hipu:hay(/\b(hipu|ipu)\b/),voz:zonas.join(' / ')})
}
for(const zona of ['sinPar','todo'])for(const clase of ['6.74f','otro74f','otrasFormas']){
 const u=I.filter(t=>t.clase===clase&&(zona==='todo'||!['Br9','Bv3'].includes(t.id)))
 J.push({zona,clase,n:u.length,soloHuaga:u.filter(t=>t.huaga&&!t.hua).length,soloHua:u.filter(t=>!t.huaga&&t.hua).length,ambas:u.filter(t=>t.huaga&&t.hua).length,ninguna:u.filter(t=>!t.huaga&&!t.hua).length,hipu:u.filter(t=>t.hipu).length})
}
tabla('mirar226',M);tabla('casosMirar',L);tabla('forma74f',I);tabla('cruce74f',J)
