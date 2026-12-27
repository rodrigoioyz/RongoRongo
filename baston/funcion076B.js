// B36. node baston/funcion076B.js [--verificar]
'use strict'
const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict')
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8').replace(/\r\n/g,'\n')
const src=read('../experimentos/Viento_lluvia.js')
assert.equal(require('node:crypto').createHash('sha256').update(src).digest('hex'),
 '2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {pares,resumen}=JSON.parse(read('barras076.json'))
const bars=Object.entries(pares).flatMap(([line,s])=>s?s.split(' ').map((p,k)=>({
 line,id:line+'#'+(k+1),p,ab:p.split('/')
})).filter(t=>!resumen.descartadas.includes(t.id)):[])
assert.equal(bars.length,84)
// No confundir 76, 76f, 76.76t o 755.76.75 con X o X.76.
function entry(x,role,line,id){
 const base=x.replace(/\.76$/,'')
 if(/(^|[.:])[VD]?76(\D|$)/.test(base))return []
 return [{base,role,line,id,m:+(base!==x)}]
}
const literal=bars.flatMap(t=>t.ab.flatMap((x,k)=>entry(x,k?'D':'I',t.line,t.id)))
function group(v,key){
 const h=new Map()
 for(const a of v){
  const k=key(a)
  if(!h.has(k))h.set(k,[])
  h.get(k).push(a)
 }
 return h
}
const numeric=x=>x.match(/\d+/g).join('.')
const omit=t=>!['I3','I5'].includes(t.line)
// Cada posición contribuye una vez en cada comparación, sin producto cartesiano.
// Un estrato aporta un voto de dirección comparando fracciones dentro de él.
function cmp(v,roles,within=true,detail=false){
 const h=group(v,t=>(within?t.line+'/':'')+t.base)
 const included=[],dir=[0,0,0]
 const totals=Object.fromEntries(roles.map(r=>[r,[0,0]]))
 for(const [key,all] of h){
  const rows=roles.map(r=>all.filter(t=>t.role===r))
  if(rows.some(a=>!a.length))continue
  const counts=rows.map((a,j)=>{
   const n=a.filter(t=>t.m).length
   const total=totals[roles[j]]
   total[0]+=n
   total[1]+=a.length
   return n/a.length
  })
  dir[Math.sign(counts[0]-counts[1])+1]++
  included.push([key,...rows.map(a=>a.map(t=>t.id+(t.m?'*':'')))])
 }
 return {estratos:included.length,marcados_y_total:totals,menor_igual_mayor:dir,
  ...(detail?{detalle:included}:{})}
}
const both=v=>cmp(v,['D','I'],false)
const byBase={
 literal:cmp(literal,['D','I'],false,true),
 literalPorLinea:cmp(literal,['D','I'],true,true),
 literalSinI3I5:both(literal.filter(omit)),
 literalSin090:both(literal.filter(t=>t.base!=='90')),
 literalSinVDenElPar:both(literal.filter(t=>!/[VD]/.test(bars.find(x=>x.id===t.id).p))),
 numerica:both(literal.map(t=>({...t,base:numeric(t.base)})))
}
const ok=g=>!!g?.length&&g.every(x=>Number.isInteger(x)&&x>0&&x!==999)
function locate(ed,d){
 const anchors={},miss=[],rows=[],repeated=[]
 for(const line of Object.keys(pares)){
  const n=Number(line.slice(1))
  const label='Ia'+(d===0?String(n).padStart(2,'0'):n<=11?12-n:26-n)
  const G=ed.find(([l])=>l===label)[1]
  const S=G.map(g=>g.join('.'))
  const border=new Set()
  let prev=-1
  for(const t of bars.filter(t=>t.line===line)){
   const [a,b]=t.ab.map(numeric)
   const hits=S.flatMap((x,j)=>x==='0'&&S[j-1]===a&&S[j+1]===b?[j]:[])
   if(hits.length!==1){miss.push([t.id,hits.length]); continue}
   const k=hits[0]
   assert(k>prev)
   prev=k
   anchors[t.id]=[label,k+1]
   for(const i of [k-1,k+1]){
    assert(!border.has(i))
    border.add(i)
    rows.push(...entry(S[i],i>k?'D':'I',line,i+1))
   }
  }
  for(let j=1;j<G.length-1;j++){
   if(![G[j-1],G[j],G[j+1]].every(ok))continue
   assert(!border.has(j))
   rows.push(...entry(S[j],'C',line,j+1))
  }
  // Exploratorio. Dos bases consecutivas iguales, con una o ninguna .76
  // o con dos .76, en el inventario digital. Ningún grupo incierto entre ellas.
  for(let j=1;j<G.length;j++){
   if(!ok(G[j-1])||!ok(G[j]))continue
   const [a]=entry(S[j-1]),[b]=entry(S[j])
   if(a&&b&&a.base===b.base&&(a.m||b.m))repeated.push([line,label,j,S[j-1],S[j]])
  }
 }
 const v=rows.filter(t=>t.base!=='90')
 return {localizadas:Object.keys(anchors).length,ausentes_o_ambiguas:miss,anclas:anchors,
  derechaInterior:cmp(rows,['D','C'],true,true),izquierdaInterior:cmp(rows,['I','C'],true,true),
  derechaInteriorSinI3I5:cmp(rows.filter(omit),['D','C']),
  derechaInteriorSin090:cmp(v,['D','C']),izquierdaInteriorSin090:cmp(v,['I','C']),
  duplicacionesCon076:repeated}
}
const data={impreso:byBase,D1:locate(M[0],0),D2:locate(M[1],1)}
if(process.argv.includes('--verificar')){
 assert.deepEqual(data,JSON.parse(read('funcion076B.json')))
 console.log('OK funcion076B.json')
}else console.log(JSON.stringify(data))
