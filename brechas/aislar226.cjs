'use strict'
// B951. Pruebas posteriores al barrido. Una figura no se puede asignar dos veces.
const {tabla,assert}=require('./base.cjs'),{datos,emparejar}=require('./cierresIhe.cjs'),{glosa}=require('./tupu.cjs')
const out=[],comp=[],casos=[]
for(const [c,x]of [['RRC',226],['RRC',200],['D2',326],['T',300]]){
 const D=datos(c)
 for(const filtro of ['base','sinTagata','sinEntorno','sinHumanos','soloTagata'])for(const zona of ['todo','sinB','sinBv6','sinCa2','sinDobles'])for(const unidad of ['G','linea']){
  const d=D.filter(t=>zona==='todo'||zona==='sinDobles'||!t.id.startsWith(zona.slice(3)))
  let n=0,disp=0,obs=0,dist=[1],nl=0
  for(const {g,y,id}of d){
   const G=g.filter((t,j)=>t.xs.includes(x)&&(zona!=='sinDobles'||![g[j-1],g[j+1]].some(u=>u?.xs.includes(x)))).map(t=>t.W)
   const v=y.map(glosa)
   const U=v.flatMap((s,i)=>{
    if(/\b(rima|vae)\b/.test(s))return []
    if(filtro==='sinTagata'&&/\btagata\b/.test(s)||filtro==='soloTagata'&&!/\btagata\b/.test(s))return []
    if(filtro==='sinEntorno'&&v.slice(Math.max(i-2,0),i+3).some(q=>/\btagata\b/.test(q)))return []
    if(filtro==='sinHumanos'&&/\b(tagata|ariki|ahine|tamaiti|poki|tamari[k]?i|tahina|ag[a]?agata)\b/.test(s))return []
    return [{W:i+1,V:y[i].includes(27)}]
   })
   const W=U.flatMap((q,j)=>q.V?[j]:[])
   n+=W.length;disp+=G.length
   if(!G.length||!W.length)continue
   nl++
   const h=Array((unidad==='G'?Math.min(G.length,W.length):1)+1).fill(0)
   for(let s=0;s<U.length;s++){
    const a=W.map(j=>U[(s+j)%U.length].W).sort((l,r)=>l-r)
    let hit=emparejar(G,a,2)
    if(unidad==='linea')hit=+!!hit
    if(!s){
     obs+=hit
     if(unidad==='G'&&zona==='todo'&&['base','sinEntorno'].includes(filtro))casos.push({c,x,id,filtro,centros:G.join('|'),W:a.join('|'),ac:hit})
    }
    h[hit]++
   }
   const b=Array(dist.length+h.length-1).fill(0)
   dist.forEach((p,i)=>h.forEach((q,j)=>b[i+j]+=p*q/U.length))
   dist=b
  }
  assert(Math.abs(dist.reduce((s,p)=>s+p,0)-1)<1e-7)
  out.push({c,x,filtro,zona,unidad,n,disp,nl,obs,esp:+dist.reduce((s,p,i)=>s+i*p,0).toFixed(4),cola:+dist.slice(obs).reduce((s,p)=>s+p,0).toPrecision(6)})
 }
}
const A=datos('RRC'),B=datos('D2')
for(const {id,g,y} of B)for(const t of g.filter(t=>t.xs.includes(326))){
 const q=A.find(s=>s.id===id).g.find(u=>u.g===t.g)
 const W=y.flatMap((w,j)=>w.includes(27)&&!/\b(rima|vae)\b/.test(glosa(w))&&Math.abs(j+1-t.W)<=2?[j+1]:[])
 comp.push({id,D2:t.ref,codigo:t.raw,RRC:q?.ref||'-',raw:q?.raw||'-',con226:+!!q?.xs.includes(226),centroD2:t.W,centroRRC:q?.W||'-',ohoD2:W.join('|')||'-'})
}
tabla('aislar226',out)
tabla('aporte226',casos)
tabla('comparar326',comp)
