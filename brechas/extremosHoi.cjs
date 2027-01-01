'use strict'
// B995. Inspección de extremos en calcos sin palabras ni números del catálogo.
const {L,voz}=require('./rastroHoi.cjs'),{tabla,assert}=require('./base.cjs')
const {imagen,git}=require('./calcosMoko.cjs'),{m}=require('./basesAccion.cjs')
const refs=["Av7-011","Av7-012","Av7-013","Av7-014","Av7-015","Av7-016","Av7-017","Av7-018","Av7-019","Av7-020","Av7-021","Ar4-072","Ar4-073","Ar4-074","Ar4-075","Ar4-076","Ar4-077","Ar4-078","Ar4-079","Ar4-080","Ar4-081","Ar4-082","Ar4-083","Cr2-014","Cr2-015","Cr2-016","Cr2-017","Cr2-018","Cr2-019","Cr2-020","Cr2-021","Cr3-016","Cr3-017","Cr3-018","Cr3-019","Cr3-020","Cr12-004","Cr12-005","Cr12-006","Cr12-007","Cr12-008","Cv13-020","Cv13-021","Cv13-022","Cv13-023","Cv13-024","Cv13-025","Cv1-012","Cv1-013","Cv1-014","Ev6-028","Ev6-029","Ev6-030","Ev6-031","Ev6-032","Bb10-013","Bb10-014","Bb10-015","Bb10-016","Bb10-017","Bb10-018","Bb10-019","Gv6-017","Gv6-018","Gv6-019","Hv11-045","Hv11-046","Hv11-047","Ev4-018","Ev4-019","Ev4-020","Av7-024","Av7-025","Av7-026","Av7-027","Av7-028","Ar6-012","Ar6-013","Bb4-030","Bb4-031","Bb4-032","Bb4-033","Bb4-034","Bb6-033","Bb6-034","Bb6-035","Bb6-036","Bb12-033","Bb12-034","Bb12-035","Bb12-036","Bb12-037","Bb5-028","Bb5-029","Bb5-030","Bb5-031","Cv3-016","Cv3-017","Cv3-018","Cv3-019","Cv3-020","Cv3-021","Cv12-003","Cv12-004","Cv12-005","Cv11-023","Cv11-024","Cv11-025","Cv11-026","Cv11-027","Cv11-028","Ev5-005","Ev5-006","Ev5-007","Ev5-008","Ev5-009","Ev5-010","Bb10-021","Bb10-022","Bb10-023","Ev4-021","Ma5-002","Ma5-003","Ma5-004","Ar8-046","Ar7-005","Ar7-006","Ar7-007","Av7-060","Av7-061","Av7-062","Bb2-043","Bb2-044","Bb2-045","Cv5-020","Cv5-021","Cv5-022","Cv8-027","Cv8-028","Cv8-029","Ba9-017","Ba9-018","Ba9-019","Cr3-001","Cr3-002","Cr3-003","Cr3-004","Cr3-005","Cr3-006","Cr3-007","Cr3-008","Cr3-009","Cr3-010","Cr3-011","Cr3-012","Cr3-013","Cr3-014","Cr3-015","Cr3-021","Cr3-022","Cr3-023","Cr3-024","Cr3-025","Cr12-009","Cr12-010","Cr12-011","Bb10-010","Bb10-011","Bb10-012","Ev6-033","Ev6-034","Ev6-035","Ev6-036","Cr2-001","Cr2-002","Cr2-003","Cr2-004","Cr2-005","Cr2-006","Cr2-007","Ar1-060","Ar1-061","Ar1-062","Bb9-043","Bb9-044","Bb9-045","Bb7-019","Bb7-020","Bb7-021","Bb2-020","Bb2-021","Bb2-022","Bb4-026","Bb4-027","Bb4-028","Bb4-029","Bb5-032","Bb5-033","Ba8-040","Ba8-041","Ba8-042","Bb3-013","Bb3-014","Bb3-015","Cv3-022","Ba3-016","Ba3-017","Ba3-018","Bb1-008","Bb1-009","Bb1-015","Cr6-003","Cr6-007","Cr6-011","Cr6-018","Ev1-025","Ev1-032","Bb4-002","Bb8-022","Bb6-007","Bb8-040","Ar4-070","Ar4-071","Ar4-068","Av7-010","Ar6-010"]
const muestra=["Ar1-061","Ar4-078","Ar4-079","Ar7-006","Av7-015","Av7-016","Av7-061","Bb1-008","Bb1-015","Bb10-016","Bb10-022","Bb6-036","Bb9-044","Cr12-006","Cr12-011","Cr2-019","Cr3-003","Cr3-007","Cr3-012","Cr3-018","Cr3-021","Cr6-003","Cr6-007","Cr6-011","Cr6-018","Cv1-013","Cv11-025","Cv12-004","Cv13-023","Cv3-017","Cv3-018","Cv3-019","Cv3-020","Ev4-019","Ev5-008","Ev6-030"]
const [p,q]=["IPSPDXPDPPCXPDPPPXPDDPSXPDDDPPPDIPPC","IPSPDPPDPPCSPDPPPDPDDPSPPDDDPPPDIPPC"]
const orden=k=>require('node:crypto').createHash('sha256').update('B995/'+k).digest('hex')
const ciego=muestra.sort((a,b)=>orden(a).localeCompare(orden(b))).map((ref,i)=>{
 const t=m[ref],j=p[i],k=q[i]
 assert(refs.includes(ref)&&/^[DPSICX]{2}$/.test(j+k))
 return {n:i+1,ref,raw:t.transliteration,conf:t.confidence??'-',j,k,acuerdo:+(j===k),tipo:j===k?j:'?'}
})
assert.equal(ciego.length,36)
assert.equal(new Set(refs).size,refs.length)
const caso=(c,id)=>L[c].find(z=>z.id===id)
const {g,y}=caso('RRC','Cb3')
const frases=y.map(voz),indices=frases.flatMap((v,i)=>v==='kiore'&&frases[i+1]==='henua'?[i+1]:[])
const A=[],B=[]
for(let i=0;i<g.length-5;i++){
 const s=g.slice(i,i+6)
 if(s[0].raw!=='381.1'||s[5].raw!=='381.1'||!s.slice(1,5).every(t=>t.raw==='1.8'))continue
 for(const w of indices){
  if(!indices.includes(w+6)||!frases.slice(w+1,w+5).every(t=>t.split(' ').includes('henua')))continue
  for(let j=1;j<=4;j++){
   const t=s[j],u=ciego.find(z=>z.ref===t.ref),W=w+1+j
   const t2=caso('T','Cb3').g.find(z=>z.g===t.g)
   A.push({ref:t.ref,RRC:t.raw,T:t2.raw,n:u.n,direccion:u.tipo,W,voz:frases[W-1]})
  }
 }
}
assert.equal(A.length,4)
for(const {id,g,y} of L.RRC){
 for(const t of g){
  if(!['1.62','62.1','1.8','1.6','6.1'].includes(t.raw))continue
  const z=ciego.find(v=>v.ref===t.ref)
  const V=y.flatMap((w,i)=>Math.abs(i+1-t.W)<=2?[i+1+'='+voz(w)]:[])
  B.push({id,ref:t.ref,raw:t.raw,n:z?.n||'-',direccion:z?.tipo||'-',centro:t.W,entorno:V.join(' / ')})
 }
}
tabla('extremosHoi',ciego)
tabla('rayosCb3',A)
tabla('barrasHoi',B)
tabla('calcosPuno',refs.map(ref=>({ref,raw:m[ref]?.transliteration||'-',git:git(imagen(ref))})))
