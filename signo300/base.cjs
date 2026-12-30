'use strict'
const fs=require('node:fs'),path=require('node:path')
const {tramos,agrupar,tabla,tsv,assert,unicos}=require('../familiaF/base.cjs')
const {campos}=require('../variantes/literal.cjs')
const {D1,D2}=require('../segmentacion/matrices.cjs')
const loc=t=>t.id+'#'+t.g
const T=tramos.flat(),rel=(t,i)=>tramos[t.j][t.i+i]
const campo=new Map(campos.map(t=>[t.loc,t]))
const claves=new Map(T.filter(t=>t.k===1).map(t=>[loc(t),t]))
const pd=(t,d)=>t.id+'#'+(t.g+d)
const archivo=p=>fs.readFileSync(path.join(__dirname,p),'utf8').replace(/\r\n/g,'\n').trimEnd()
const leerTabla=p=>{
 const [h,...r]=archivo(p).split('\n').map(x=>x.split('\t'))
 return r.map(a=>Object.fromEntries(h.map((t,i)=>[t,a[i]])))
}
const intervalos=leerTabla('../signo073/puestos.tsv').map(t=>{
 const a=claves.get(t.inicio),b=claves.get(t.fin)
 const grupos=Array.from({length:Number(t.n)},(_,i)=>claves.get(pd(a,i)))
 assert.equal(grupos.at(-1),b)
 assert.equal(grupos.map(t=>t.raw).join('-'),t.texto)
 return {...t,grupos,sig:t.limite==='076'?claves.get(pd(b,1)):null}
})
assert.equal(intervalos.length,315)
const fuera=t=>['Ia01#94','Ia13#26'].includes(loc(t))
const escribir=(r,d)=>{
 const a=process.argv.find(t=>t.startsWith('--tabla='))
 if(a){const f=d[a.slice(8)];assert.ok(f?.length);console.log(tsv(Object.keys(f[0]),f))}
 else console.log(JSON.stringify(r,null,1))
}
module.exports={fs,path,tramos,agrupar,tabla,tsv,assert,unicos,T,loc,campo,claves,pd,rel,D1,D2,intervalos,archivo,leerTabla,fuera,escribir}
