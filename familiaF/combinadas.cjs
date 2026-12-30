'use strict'
const fs=require('node:fs'),path=require('node:path')
const {bases,tramos,comparar,conteos,tabla,unicos,assert}=require('./base.cjs')
const {red,media,macro}=require('./transferencia.cjs')
const {cargar}=require('../variantes/trazos.cjs')
const {perfiles,picos}=require('./perfiles.cjs')
const raiz=process.argv[3]
function preparar(a){
 return a.filter(t=>bases.includes(t.base)&&t.suf.replace('f','')!=='').map(t=>{
  assert(!t.suf.match(/f.*f/))
  return {...t,familia:t.familia||t.o,y:+t.suf.includes('f'),resto:t.suf.replace('f',''),
   clave:t.base+'/'+t.o+'/'+t.suf.replace('f','')}
 })
}
const texto=preparar(tramos.flat())
const xml=preparar(cargar(raiz).todos)
assert.equal(texto.filter(t=>t.y).length,154)
const ab=['005','006','073','074','087','088'].map(t=>'Ab01-'+t)
const ids=new Set([...comparar(xml).flat().map(t=>t.ref),...ab])
const med=new Map()
for(const o of 'ABCDEF'){
 const xml=fs.readFileSync(path.join(raiz,o+'.xml'),'utf8')
 for(const [,ref,g] of xml.matchAll(/<glyph id="([^"]+)">([\s\S]*?)<\/glyph>/g)){
  if(!ids.has(ref))continue
  const v={ref,code:g.match(/<code>(.*?)<\/code>/)[1]}
  for(const [,k,d] of g.matchAll(/<image [^>]*type="([bf])">\s*<path [^>]* d="([^"]+)"/g)){
   v[k]=perfiles(d).map(p=>picos(p).filter(y=>y>=.035).length)
  }
  med.set(ref,v)
 }
}
function examen(a,graf=false,cond=false){
 const estratos=comparar(a,t=>t.clave+(cond?'/'+t.simple:''))
 const usados=new Set(estratos.flat().map(t=>t.ref))
 const filas=estratos.map(g=>{
  const {base,o,resto,familia,simple}=g[0],p=g.filter(t=>t.y),q=g.filter(t=>!t.y)
  const delta=media(q.map(t=>t.simple))-media(p.map(t=>t.simple))
  const max=(t,k)=>Math.max(...med.get(t.ref)[k])
  const auc=k=>media(p.map(t=>media(q.map(v=>(1+Math.sign(max(t,k)-max(v,k)))/2))))
  return {base,o,familia,resto,...cond?{simple}:{},marcados:p.map(t=>t.ref),controles:q.map(t=>t.ref),delta:red(delta),
   ...graf?{b:red(auc('b')),f:red(auc('f'))}:{}}
 })
 if(!filas.length)return {estratos:0}
 function resumir(k){
  const r=macro(filas.map(t=>({...t,valor:t[k]})))
  return {media:red(r.valor),bases:r.base.map(t=>[t.base,red(t.valor)])}
 }
 return {total_f:a.filter(t=>t.y).length,comparables:conteos(estratos.flat()),estratos:filas.length,
  fuera:tabla(a.filter(t=>t.y&&!usados.has(t.ref)),t=>t.forma),
  ...!cond?{union:resumir('delta')}:{},...graf?{b:resumir('b'),f:resumir('f')}:{},filas}
}
const informe={texto:examen(texto),dibujos:examen(xml,true),misma_union:examen(xml,true,true),ab1:ab.map(t=>med.get(t))}
console.log(JSON.stringify(informe,null,1))
