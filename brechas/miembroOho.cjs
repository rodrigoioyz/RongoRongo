'use strict'
// B947. No se ve el sustantivo al realizar una asignación ordenada sin reutilización.
const {tabla,assert}=require('./base.cjs'),{datos}=require('./cierresIhe.cjs')
const {glosa}=require('./tupu.cjs'),{ed}=require('./tercera003.cjs'),{optimos}=require('./juntasTrama.cjs')
const L=[],T=[],C=[]
const sust=w=>{const v=glosa(w).split(' ');return v.includes('vae')?'vae':v.includes('rima')?'rima':'-'}
function graf(t,modo){
 const a=t.xs.includes(6),b=t.xs.includes(60)
 if(modo==='aislado'&&t.xs.length!==1||a===b)return '-'
 return a?'rima':'vae'
}
for(const c of ed){
 const D=datos(c)
 for(const modo of ['todos','aislado'])for(const r of [0,1,2,3])for(const oho of [1,0]){
  const A=[]
  for(const {id,g,y} of D){
   const G=g.filter(t=>graf(t,modo)!=='-')
   const W=y.flatMap((w,j)=>sust(w)!=='-'&&+w.includes(27)===oho?[{a:j+1,b:j+1,w}]:[])
   if(!W.length)continue
   const Q=optimos(G,W,r)
   for(const w of W){
    const opciones=Q.L.map(l=>l.find(([t,v])=>w===v)?.[0])
    const rot=new Set(opciones.map(t=>t?graf(t,modo):'-'))
    const pred=rot.size===1?[...rot][0]:'?'
    const X=sust(w.w)
    const row={c,modo,oho,id,W:w.a,texto:glosa(w.w),X,pred,ok:+(pred===X),refs:[...new Set(opciones.map(t=>t?.ref||'-'))].join('|')}
    A.push(row)
    if(r===2)L.push(row)
   }
  }
  for(const zona of ['todo','sinC','sinAa7Bv8','sinCniCasos']){
   const b=A.filter(t=>!((zona==='sinC'||zona==='sinCniCasos')&&t.id.startsWith('C'))&&!((zona==='sinAa7Bv8'||zona==='sinCniCasos')&&['Aa7','Bv8'].includes(t.id)))
   const n=(p,x)=>b.filter(t=>t.pred===p&&t.X===x).length
   const v=n('vae','vae'),q=n('rima','rima'),a=n('vae','rima'),z=n('rima','vae')
   T.push({c,modo,oho,r,zona,n:b.length,R:b.filter(t=>t.X==='rima').length,V:b.filter(t=>t.X==='vae').length,
    predichos:v+q+a+z,aciertos:v+q,R6:q,R60:a,V6:z,V60:v,ambiguos:b.filter(t=>t.pred==='?').length,sin:b.filter(t=>t.pred==='-').length})
  }
 }
}
for(const {id,g,y}of datos('RRC'))for(const [j,w]of y.entries())if(w.includes(27)&&sust(w)!=='-'){
 const a=g.filter(t=>[6,60].some(z=>t.xs.includes(z))&&Math.abs(t.W-j-1)<=2)
 C.push({id,W:j+1,texto:glosa(w),cerca:a.map(t=>t.ref+'='+t.raw).join('|')||'-'})
}
assert.equal(C.length,46)
tabla('miembroOho',C)
tabla('asignarMiembro',L)
tabla('tasasMiembro',T)
