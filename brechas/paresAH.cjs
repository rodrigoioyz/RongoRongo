'use strict'
// B747. Posiciones de formas que coinciden entre A y H en al menos dos filas.
// Cotejo manual de Horley y López Labbé (2015), tabla 1. No se reconstruyen lagunas.
const assert=require('node:assert/strict'), fs=require('node:fs'),path=require('node:path')
const common={
 he:[1,2,4,10,11,17,18,20],tangata:[1,2,4,7,17],haka:[1,10],
 i:[1,10,17,19,20],te:[1,3,17,18,19,20],e:[2,19],ruku:[2,4],
 ki:[3,5],roto:[3,10],o:[10,11,19],koro:[10,20],ka:[13,21],
 ea:[13,17],tau:[13,21],rua:[19,20,21],kahui:[19,20]
}
const missing=new Set([9,14,16,19,20])
function compare(index) {
  const pairs=[]
  for(let a=1;a<=20;a++)for(let b=a+1;b<=21;b++){
    const types=Object.keys(index).filter(w=>index[w].includes(a)&&index[w].includes(b))
    const rare=types.filter(w=>index[w].length<=3)
    pairs.push({a,b,types,rare})
  }
  return pairs
}
const pairs=compare(common)
const pair=(a,b)=>pairs.find(x=>x.a===a&&x.b===b)
assert.equal(pairs.length,210)
assert.deepEqual(pair(8,18).types,[])
assert.deepEqual(pair(19,20).types,['i','te','rua','kahui'])
for (const [key,v] of Object.entries(common)){
  assert(v.length>=2 && v.every((x,j)=>x>=1&&x<=21&&(!j||x>v[j-1])),key)
}
const head=['p','q','posible_laguna_H','n_comunes','n_hasta_3','tipos','tipos_hasta_3']
const table=[head,...pairs.map(({a,b,types,rare})=>[a,b,Number(missing.has(a)||missing.has(b)),types.length,rare.length,types.join(',')||'-',rare.join(',')||'-'])]
function summarize(xs){
 for (const label of ['types','rare']){
  const max=Math.max(...xs.map(x=>x[label].length))
  const win=xs.filter(x=>x[label].length===max).map(x=>[x.a,x.b].join('-'))
  console.log(label,max,win.join(','),'sin coincidencia',xs.filter(x=>!x[label].length).length)
 }
}
summarize(pairs)
// Sensibilidad a la segmentación de H19 y a una posible restitución en H16.
summarize(compare({...common,i:common.i.filter(j=>j!==19)}))
summarize(compare({...common,tangata:[...common.tangata,16]}))
// Búsqueda de vocabulario en E. Misma convención de páginas que B744.
const pp=fs.readFileSync(process.argv[2],'utf8').replace(/^\uFEFF/,'').replace(/\r/g,'').trim().split('\f')
assert.equal(pp.length,17)
const tokens=[]
pp.forEach((p,i)=>{
 const page=i+58
 let lines=p.toLowerCase().split('\n').map(s=>s.trim().replace(/\s+/g,' ')).filter(s=>s&&s!==String(page))
 if(!i) lines=lines.slice(lines.indexOf('evaru kainga'))
 if(i===16){const k=lines.findIndex(s=>s.includes('text2thomson'));if(k>=0)lines=lines.slice(0,k)}
 assert.equal(lines.length,!i?3:i===16?64:102)
 lines.forEach((s,j)=>s.split(' ').forEach((w,k)=>tokens.push({w,at:[page,j+1,k+1].join('.')})))
})
assert.equal(tokens.length,16200)
const counts=[['consulta','n','inicios_E']]
for (const q of ['rua','kahui','maika','korotea','kumi','kuni','i kumi','i kuni','huri maika','maika keo','te kumi te kumi','kahui maika','rua maika','rua kahui']){
 const words=q.split(' ')
 const at=tokens.filter((_,i)=>words.every((w,k)=>tokens[i+k]?.w===w)).map(x=>x.at)
 counts.push([q,at.length,at.join(',')||'-'])
}
for(const [name,rows] of [['paresAH',table],['vocabularioE',counts]]){
 const file=path.join(__dirname,name+'.tsv')
 const tsv=rows.map(row=>row.join('\t')).join('\n')+'\n'
 if(process.argv.includes('--verificar'))assert.equal(fs.readFileSync(file,'utf8').replace(/\r/g,''),tsv)
 else fs.writeFileSync(file,tsv)
}
