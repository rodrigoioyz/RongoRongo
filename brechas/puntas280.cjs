'use strict'
// B861. La tabla de puntuaciones es una entrada de dos evaluadores de IA.
const {assert,tabla}=require('./base.cjs')
const {filas,grupos,glosa}=require('./tupu.cjs')
const {createHash}=require('node:crypto'),fs=require('node:fs'),path=require('node:path')
const clave=k=>createHash('sha256').update('B860/'+k).digest('hex')
const fuente=fs.readFileSync(path.join(__dirname,'puntas280.tsv'),'utf8').trim().split(/\r?\n/).slice(1)
const png=process.argv.find(x=>x.startsWith('--png='))?.slice(6)
const a=filas.flatMap(r=>grupos(r.id,'RRC').filter(t=>t.raw==='280').map(t=>({r,k:t.ref})))
a.sort((a,b)=>clave(a.k).localeCompare(clave(b.k)))
assert(a.length===fuente.length&&a.length===31)
const casos=a.map(({r,k},i)=>{
 const [n,ref,git,A,B]=fuente[i].split('\t')
 assert(+n===i+1&&ref===k&&/^[01?]{2}$/.test(A+B))
 if(png){
  const b=fs.readFileSync(path.join(png,k[0],k+'.png'))
  assert.equal(createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex'),git)
 }
 const menc=r.y.map((w,j)=>w.includes(125)||glosa(w).split(' ').includes('honu')?'W'+(j+1)+' '+glosa(w):'').filter(Boolean)
 return {n,ref,A,B,positivo:+(A==='1'&&B==='1'),id:r.id,tupu_linea:r.tupu,menciones:menc.join(' | ')||'-'}
})
tabla('controlPuntas',casos)
