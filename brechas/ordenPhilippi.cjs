'use strict'
// B746 · Sólo líneas impresas, sin suponer un orden interno en cada una.
const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict')
const choices = ['13','12','12','3','?','2','1','23','1','1','2','2','2','?','3','23','2','3','1','3','2']
// 1 = XI, 2 = XII, 3 = XIII. Las repeticiones en una misma línea cuentan una vez.
const cases = [
  ['nucleo',1,10],['tramo_F1_propuesto',1,15],['lista_AH',1,21],
  ['solo_4_7_10_11_15',4,15,[4,7,10,11,15]],
  ['sin_1_3',4,15],['sin_4',1,15,undefined,4]
]
function* expand(seq,i=0,a=[]) {
  if(i===seq.length){yield a;return}
  for (const x of seq[i]) yield* expand(seq,i+1,a.concat(Number(x)))
}
function longest(seq,order) {
  const scores = new Map(order.map(k=>[k,0]))
  for(const x of seq) {
    const usable=order.slice(0,order.indexOf(x)+1)
    scores.set(x,1+Math.max(...usable.map(k=>scores.get(k))))
  }
  return Math.max(...scores.values())
}
const orders=[[1,2,3],[3,2,1],[1,3,2],[3,1,2],[2,3,1],[2,1,3]]
const out = [['tramo','tratamiento','posiciones','rutas','min_cambios','max_cambios','min_quitar_asc','min_quitar_desc','min_quitar_cualquier_orden','ejemplo_min_cambios']]
for (const [name,lo,hi,only,skip] of cases) {
  const variants=choices.slice(lo-1,hi).includes('?') && !only?['omitir','libres']:['omitir']
  for(const mode of variants){
    const idx = choices.map((_,i)=>i+1).filter(i=>i>=lo && i<=hi && i!==skip && (!only||only.includes(i)) && (mode!=='omitir'||choices[i-1]!=='?'))
    const seq=idx.map(i=>choices[i-1]==='?'?'123':choices[i-1])
    let n=0, min=Infinity, max=-1, best=[], loss=[Infinity,Infinity,Infinity]
    for(const a of expand(seq)) {
      ++n
      const jumps=a.slice(1).filter((x,i)=>x!==a[i]).length
      if(jumps<min){min=jumps;best=a}
      max=Math.max(max,jumps)
      const cut=orders.map(order=>a.length-longest(a,order))
      loss=[cut[0],cut[1],Math.min(...cut)].map((v,i)=>Math.min(loss[i],v))
    }
    assert.equal(n,seq.reduce((p,s)=>p*s.length,1))
    assert(min>2 && loss[2]>0)
    out.push([name,mode,idx.join(','),n,min,max,...loss,best.join('')])
  }
}
assert.equal(longest([1,2,2,3],orders[0]),4)
assert.equal(longest([3,2,1,3],orders[1]),3)
assert.equal(longest([3,1,1,2,3],orders[0]),4)
const tsv = out.map(r=>r.join('\t')).join('\n')+'\n'
const target=path.join(__dirname,'ordenPhilippi.tsv')
if(process.argv.includes('--verificar')) assert.equal(fs.readFileSync(target,'utf8').replace(/\r/g,''),tsv)
else fs.writeFileSync(target,tsv)
console.log(tsv)
