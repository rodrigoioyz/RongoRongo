'use strict'
const {T,rel,D1,D2,tabla,unicos,escribir}=require('./base.cjs')
const blancos=[200,220,300,320]
const filas=[]
function marca(c){return c==null?'fin':c===0||c===999||c===128?'?':String(c).padStart(3,'0')}
for(const t of T.filter(t=>blancos.includes(t.num)))filas.push({capa:'T',ref:t.ref,grupo:t.raw,
 base:t.num,sigue:marca(t.k===t.tam?null:rel(t,1).num),solo:t.simple})
for(const [capa,m] of Object.entries({D1,D2}))for(const [id,gr] of m)for(const [g,h] of gr.entries()){
 const a=h.map(Math.abs)
 for(const [k,base] of a.entries())if(blancos.includes(base))
 filas.push({capa,ref:id+'#'+(g+1)+'.'+(k+1),grupo:h.join('.'),base,sigue:marca(a[k+1]),solo:+(a.length===1)})
}
const serie=[]
for(const capa of ['T','D1','D2'])for(const base of blancos){
 const a=filas.filter(t=>t.capa===capa&&t.base===base)
 const n=s=>a.filter(t=>t.sigue===s).length
 serie.push({capa,base,n:a.length,solo:a.filter(t=>t.solo).length,fin:n('fin'),dudoso:n('?'),
  legible:a.length-n('fin')-n('?'),n070:n('070'),n071:n('071'),n072:n('072'),
  piezas071:unicos(a.filter(t=>t.sigue==='071').map(t=>t.ref[0])).join(''),
  I:a.filter(t=>t.ref[0]==='I').length,con071I:a.filter(t=>t.ref[0]==='I'&&t.sigue==='071').length})
}
const potencia=filas.filter(t=>['070','071','072'].includes(t.sigue)||[220,320].includes(t.base)&&['fin','?'].includes(t.sigue))
const combinaciones=[220,320].map(base=>({base,companeros:tabla(filas.filter(t=>t.capa==='T'&&t.base===base),t=>t.sigue)}))
escribir({serie,combinaciones,excepciones:potencia.filter(t=>['fin','?'].includes(t.sigue))},{postura:serie,figuras:filas})
