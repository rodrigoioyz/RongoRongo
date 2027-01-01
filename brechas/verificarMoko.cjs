'use strict'
// B926. Cotejo local de los calcos, identificadores, galería y tablas centrales.
const {tabla,assert}=require('./base.cjs')
const {a,imagen,git,leer}=require('./calcosMoko.cjs')
const {m}=require('./basesAccion.cjs')
const fs=require('node:fs'),path=require('node:path')
const docs=["planMoko","fichaMoko","calcosMoko","bastonMoko","vecinosMoko","prediccionPv6","perfilMoko","vozMoko","intervaloEr9","ordenHenuaRima","giroMoko","mokoMoe","fuentesMoko","guia76","galeriaMoko"]
const programas=["calcosMoko","bastonMoko","vecinosMoko","perfilMoko","vozMoko","intervaloEr9","ordenHenuaRima","giroMoko","mokoMoe","galeriaMoko"]
const read=p=>fs.readFileSync(path.join(__dirname,p),'utf8')
const raiz='https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/'
const refs=new Set(),links=new Set(),tablas=new Set()
for(const doc of docs){
 const s=read(doc+'.md')
 for(const [,alt,u] of s.matchAll(/!\[([^\]]+)\]\(([^)]+)\)/g)){
  const k=doc==='galeriaMoko'?a[Number(alt.split(' ')[1])-1].ref:alt
  assert.equal(u,raiz+k[0]+'/'+k+'.png')
  if(doc!=='galeriaMoko')assert(s.includes(']('+u.replace('raw.githubusercontent.com/gpblaney/rongorongo/','github.com/gpblaney/rongorongo/blob/')+')'))
  refs.add(k)
 }
 for(const [,rel] of s.matchAll(/\]\(([^)]+)\)/g))if(!rel.startsWith('https://')){
  links.add(rel)
 }
}
const h=new Map(leer('calcosMoko').map(q=>[q[1],q.at(-1)])),extra=[]
for(const k of [...refs].sort()){
 const id=git(imagen(k))
 assert(m[k],k)
 if(h.has(k))assert.equal(h.get(k),id,k)
 else extra.push({ref:k,forma:m[k].transliteration,git:id})
}
assert.equal(extra.length,16)
assert.equal(refs.size,105)
tabla('extrasMoko',extra)
for(const rel of links)assert(fs.existsSync(path.resolve(__dirname,rel)),rel)
for(const p of programas)for(const [,t] of read(p+'.cjs').matchAll(/tabla\('([^']+)'/g)){
 assert(leer(t).length,t)
 tablas.add(t)
}
assert.equal(tablas.size,26)
assert.deepEqual(a.filter(t=>t.tipo==='760'&&t.piernas==='J').map(t=>t.ref),['Cr5-025','Cr5-031','Ia4-123'])
assert.equal(leer('vozMoko').filter(t=>t[0][0]==='C'&&t[3]==='X'&&t[6]==='moko').length,22)
assert.equal(leer('vecinosMoko').filter(t=>t[3]==='214'&&t[10]==='J'||t[3]==='760'&&t[10]==='X').length,38)
assert.equal(leer('ambasVocesMoko').length,2)
console.log('OK',docs.length,'documentos',links.size,'enlaces internos',refs.size,'calcos',tablas.size,'tablas analíticas')
