'use strict'
// B976. Comparación de grupos enteros. No se igualan sufijos, ligaduras ni ediciones.
const {S}=require('./tupu.cjs'),{ed,ok}=require('./tercera003.cjs'),{datos}=require('./cierresIhe.cjs'),{tabla}=require('./base.cjs')
const sum=[],pares=[],sitios=[]
const norm=s=>s.replace(/(^|[.:])0+(?=\d)/g,'$1')
const n=s=>Number(/^(\d+)[a-z]*$/i.exec(s)?.[1]||0)
for(const c of ed){
 const V=new Map(datos(c).flatMap(({id,g})=>g.map(t=>[t.ref,id]))),L=[]
 for(const [id,a] of S[c]){
  const line=[]
  for(const t of a){
   if(!t.k){line.push(null);continue}
   if(t.k!==1)continue
   const raw=norm(t.raw),b=raw.split('.')
   const v={id,ref:t.ref,raw,b,i:line.length,line,voz:V.get(t.ref)||'-'}
   line.push(!/[!?*]/.test(raw)&&b.every(s=>ok(n(s))||c==='RRC'&&/^(w2?|u|h|amputate|dislocate)$/.test(s))?v:null)
   if(line.at(-1))L.push(v)
  }
 }
 const H=new Map()
 for(const t of L){if(!H.has(t.raw))H.set(t.raw,[]);H.get(t.raw).push(t)}
 const match=(a,b,d)=>{
  let k=0
  while(true){
   let x=a.line[a.i+(k+1)*d],y=b.line[b.i+(k+1)*d]
   if(!x||!y||x.raw!==y.raw)return k
   k++
  }
 }
 const idx=L.filter(t=>t.b.some(z=>n(z)===74))
 for(const op of ['quitar6','quitar74','variante74','74a37','74a44','74a2']){
  let total=0,casos=0
  const registrados=new Set()
  for(const a of idx)for(const [i,s]of a.b.entries()){
   if(op==='quitar6'?s!=='6':n(s)!==74)continue
   let rest=a.b.slice();rest.splice(i,1)
   if(!rest.length&&op==='quitar74')continue
   if(op==='quitar6'&&rest.includes('6'))continue
   sitios.push({c,op,ref:a.ref,A:a.raw,pos:i+1,voz:a.voz})
   casos++
   const cand=op.startsWith('quitar')?H.get(rest.join('.'))||[]:op==='variante74'?idx.filter(b=>a.raw<b.raw&&n(b.b[i])===74&&b.b.filter((v,j)=>i!==j).join('.')===rest.join('.')):H.get(a.b.map((t,j)=>j===i?op.slice(3):t).join('.'))||[]
   for(const b of cand){
    if(a.ref===b.ref||registrados.has(a.ref+'/'+b.ref))continue
    registrados.add(a.ref+'/'+b.ref)
    total++
    let iz=match(a,b,-1),de=match(a,b,1)
    if(!iz&&!de)continue
    pares.push({c,op,refA:a.ref,refB:b.ref,A:a.raw,B:b.raw,iz,de,antes:a.line.slice(a.i-iz,a.i).map(t=>t.raw).join(' ')||'-',despues:a.line.slice(a.i+1,a.i+1+de).map(t=>t.raw).join(' ')||'-',vozA:a.voz,vozB:b.voz,distintas:+(a.id[0]!==b.id[0]),separados:+(a.id!==b.id||Math.abs(a.i-b.i)>iz+de)})
   }
  }
  const p=pares.filter(t=>t.c===c&&t.op===op),l=p.filter(t=>t.iz&&t.de),v=l.filter(t=>t.vozA!=='-'&&t.vozB!=='-')
  sum.push({c,op,casos,total,unLadoOAmbos:p.length,ambos:l.length,distintas:l.filter(t=>t.distintas).length,dosVoces:v.length,dosVocesSinContacto:v.filter(t=>t.separados).length})
 }
}
tabla('sitios074',sitios);tabla('cambios074',pares);tabla('saldo074',sum)
