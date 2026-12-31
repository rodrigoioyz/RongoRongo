'use strict'
// B892-893. La lista de calcos contiene la anotación visual y sus identificadores Git.
const {tabla,assert}=require('./base.cjs')
const {ed}=require('./tercera003.cjs')
const {datos,emparejar}=require('./cierresIhe.cjs')
const {palabras}=require('./marcasPunta.cjs')
const {glosa}=require('./tupu.cjs')
const fs=require('node:fs'),{createHash}=require('node:crypto')
const lista=fs.readFileSync(__dirname+'/rasgosPunta.tsv','utf8').trim().split(/\r?\n/).slice(1).map(s=>s.split('\t'))
const hash=k=>createHash('sha256').update('B893/'+k).digest('hex')
const anot=lista.filter(t=>t[0]==='b4')
const D=datos('RRC')
const ref=D.flatMap(t=>t.g).filter(t=>t.n===2&&t.xs[1]===6&&![4,45].includes(t.xs[0])).map(t=>t.ref).sort((a,b)=>hash(a).localeCompare(hash(b)))
assert.deepEqual(ref,anot.map(t=>t[2]))
const forma=Object.fromEntries(lista.filter(t=>['b3','b4'].includes(t[0])).map(t=>[t[2],t[4]]))
const fichas=[],cotejo=[],res=[]
const elegir=t=>[4,73].includes(t.x)&&[6,64].includes(t.xs[1])&&t.n===2
for(const c of ed.filter(c=>c!=='RRC')){
 for(const {id,g} of datos(c)){
  const G=g.filter(elegir),R=D.find(t=>t.id===id).g.filter(elegir)
  if(!G.length&&!R.length)continue
  const igual=G.length===R.length
  for(let i=0;i<Math.max(G.length,R.length);i++)cotejo.push({c,id,igual:+igual,orden:i+1,ref:R[i]?.ref||'-',RRC:R[i]?.raw||'-',G:G[i]?.g||'-',otro:G[i]?.raw||'-',x:G[i]?.x||'-'})
 }
}
const d=[]
for(const {id,y,g} of D){
 const W={}
 for(const w of ['rima','toga','totoga'])W[w]=y.flatMap((a,i)=>palabras(a).includes(w)?[i+1]:[])
 const G=g.filter(t=>forma[t.ref])
 for(const t of G){
  const r={id,G:t.g,ref:t.ref,grupo:t.raw,forma:forma[t.ref],centro:t.W}
  for(const w in W)r[w]=W[w].length?Math.min(...W[w].map(z=>Math.abs(z-t.W))):'-'
  r.ventana=y.slice(Math.max(0,t.W-3),t.W+2).map(glosa).join(' / ')
  fichas.push(r)
 }
 d.push({id,W,G,n:y.length})
}
assert(fichas.length===98)
const pruebas={simple:t=>t.raw==='4.6',a:t=>t.raw==='4a.6',dos:t=>t.raw==='4.6b',
 otroD:t=>![4,45].includes(t.x)&&forma[t.ref]==='D',otroB:t=>![4,45].includes(t.x)&&forma[t.ref]==='B',
 otroV:t=>![4,45].includes(t.x)&&forma[t.ref]==='V',otroX:t=>![4,45].includes(t.x)&&forma[t.ref]==='X'}
for(const [zona,acepta] of Object.entries({todo:id=>true,sinA:id=>id[0]!=='A',sinB:id=>id[0]!=='B',sinE:id=>id[0]!=='E',sinBv10:id=>id!=='Bv10'})){
 for(const [k,f] of Object.entries(pruebas))for(const w of ['rima','toga'])for(const r of [0,1,2,3]){
  let l=0,nG=0,obs=0,esp=0,cerca=0
  for(const {id,W,G,n} of d){
   if(!acepta(id))continue
   const A=G.filter(f).map(t=>t.W),B=W[w]
   if(!A.length)continue
   l++;nG+=A.length
   cerca+=A.filter(j=>B.some(i=>Math.abs(i-j)<=r)).length
   obs+=emparejar(A,B,r)
   for(let i=0;i<n;i++)esp+=emparejar(A,B.map(b=>1+(b-1+i)%n).sort((a,b)=>a-b),r)/n
  }
  res.push({zona,k,w,r,l,nG,cerca,obs,esp:+esp.toFixed(4)})
 }
}
tabla('cotejoDedos',cotejo)
tabla('casosDedos',fichas)
tabla('tasasDedos',res)
