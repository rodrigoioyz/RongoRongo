'use strict'
// B938. Comprobar el único vecino de B937 mediante otros dos signos, sin usar el centro para elegir bordes.
const {datos}=require('./cierresIhe.cjs'),{tabla,assert}=require('./base.cjs'),{S,glosa}=require('./tupu.cjs')
const {ed}=require('./tercera003.cjs'),{imagen,git}=require('./calcosMoko.cjs')
const vis=["Ar7-075","Ar7-076","Ar7-077","Ar7-080","Ar7-081","Ar7-082","Av7-055","Av7-056","Av7-057","Gr7-017","Sr1-009","Bb5-029"]
const doble=[],oho=[],cortes=[],res=[]
for(const c of ed){
 for(const [id,l]of S[c])for(let [j,t]of l.entries()){
  if(t.k!==1)continue
  const x=l.slice(j,j+t.n).filter(q=>q.x).map(q=>q.x)
  if(x.join('.')==='6.1.6')doble.push({c,id,ref:t.ref,raw:t.raw,sig:l[j+t.n]?.raw||'-'})
 }
 const A=datos(c)
 for(const {id,g,y}of A)for(const [j,w]of y.entries())if(/\bkua oho te rima\b/.test(glosa(w))){
  oho.push({c,id,W:j+1,antes:j?glosa(y[j-1]):'-',centro:glosa(w),despues:y[j+1]?glosa(y[j+1]):'-',doble:g.filter(t=>t.xs.filter(Boolean).join('.')==='6.1.6').map(t=>t.ref).join('|')||'-'})
 }
 const {g,y}=A.find(t=>t.id==='Aa7')
 const cuatro=g.filter(t=>t.W>=80&&t.xs.join('.')==='4'),ihe=y.flatMap((w,j)=>j+1>=80&&w.includes(95)?[j+1]:[])
 assert.equal(cuatro.length,4);assert.deepEqual(ihe,[85,92,98,107])
 const B=g.slice(g.indexOf(cuatro[1])+1,g.indexOf(cuatro[2]))
 assert.equal(B.at(-2).xs.filter(Boolean).join('.'),'6.1.6')
 assert.equal(B.at(-1).xs.filter(Boolean).join('.'),'1.6')
 for(const [min,max]of [[1,2],[0,2],[0,3]]){
  const L=[]
  function paso(i,w,asig,largo){
   if(w>98)return
   if(i===B.length){
    if(w!==98)return
    const d=B.length-2,s=d+1
    const t={c,min,max,bordes:cuatro.map(t=>t.ref).join('|'),raw:B.map(t=>t.raw).join(' '),largo:largo.join('.'),
     W95:B[asig[2]].ref,W96:B[asig[3]].ref,W97:B[asig[4]].ref,
     bloque:+(asig[3]>=d&&asig[4]===s),ambos:+(asig[3]===s),repartidos:+(asig[3]===d&&asig[4]===s),
     unoCada:+(asig[2]===d&&asig[4]===s)}
    L.push(t);cortes.push(t);return
   }
   for(let n=min;n<=max;n++)paso(i+1,w+n,asig.concat(Array(n).fill(i)),[...largo,n])
  }
  paso(0,93,[],[])
  const count=k=>L.filter(t=>t[k]).length
  res.push({c,min,max,n:L.length,bloque:count('bloque'),ambos:count('ambos'),repartidos:count('repartidos'),unoCada:count('unoCada')})
 }
}
tabla('calcosOho',vis.map(ref=>({ref,raw:S.RRC.get(ref.split('-')[0]).find(t=>t.ref===ref).raw,git:git(imagen(ref))})))
tabla('dobleBarra',doble)
tabla('vozOho',oho)
tabla('cortesOho',cortes)
tabla('repartosOho',res)
