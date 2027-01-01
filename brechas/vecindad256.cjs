'use strict'
// B1002. Orden oral y competencia entre varios grupos posibles.
const {tabla,assert}=require('./base.cjs'),{voz}=require('./rastroHoi.cjs')
const {casos,locales,local,unicos}=require('./cruce256.cjs')
const ampliar=t=>({...t,W:{...t.W,...Object.fromEntries(Object.entries({
 T:/\btapamea\b/,M:/\btapa ?mea\b/,H:/\btagata\b/
}).map(([k,re])=>[k,t.y.flatMap((w,j)=>re.test(voz(w))?[j+1]:[])]))}})
const E=locales.filter(t=>t.t.raw==='22f').map(ampliar)
const X=casos.map(ampliar),P=X.filter(t=>t.raw==='22f.256.63'),C=X.filter(t=>t.clase==='C')
assert.equal(P.length,5);assert.equal(C.length,6)
const A=[],B=[],D=[]
for(const [tipo,F] of Object.entries({compuesto:P,gancho:C,otros256:X.filter(t=>t.unico&&!t.t.xs.includes(22)&&!t.t.xs.includes(63)),solo22f:E,solo22fA:E.filter(t=>t.id[0]==='A')})){
 for(const k of ['C','T','M','H'])for(const q of ['q','lineal'])for(const r of [1,2]){
  A.push({tipo,k,q,r,n:F.length,enLinea:F.filter(t=>t.W[k].length).length,grupos:F.filter(t=>local(t,k,q,r).length).length,sinReuso:unicos(F,k,q,r)})
 }
}
for(const t of X.filter(t=>t.clase==='C'||local(t,'C').length||t.t.xs.includes(22))){
 const z=locales.filter(u=>u.id===t.id&&u.i!==t.i&&u.t.xs.includes(63))
 const v=local(t,'M'),desp=v.map(w=>t.y[w]?voz(t.y[w]):'-')
 B.push({id:t.id,ref:t.ref,raw:t.raw,clase:t.clase,q:+t.q.toFixed(3),toki:t.W.C.join(' ')||'-',toki1:local(t,'C').join(' ')||'-',
  tapa1:v.join(' ')||'-',Wmas1:desp.join(' / ')||'-',otros63:z.map(u=>u.t.ref+'='+u.t.raw+'~'+u.q.toFixed(2)).join(' ')||'-'})
 for(let j=0;j<t.y.length;j++)if(Math.abs(j+1-t.q)<=2||t.W.C.includes(j+1)){
  const candidatos=locales.filter(u=>u.id===t.id&&(u.t.xs.includes(63)||u.t.xs.includes(256)))
  const sig=u=>u.t.ref+'~'+u.q.toFixed(2)
  D.push({ref:t.ref,W:j+1,voz:voz(t.y[j]),d:+Math.abs(j+1-t.q).toFixed(3),porDistancia:candidatos.sort((a,b)=>Math.abs(a.q-j-1)-Math.abs(b.q-j-1)).map(sig).join(' ')})
 }
}
tabla('vecindad256',B);tabla('dobles256',A);tabla('candidatos256',D)
