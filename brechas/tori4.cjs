'use strict'
// B738. Perfiles de igualdad de la fig. 3 de la p. 40. Ningún código R se convierte en B.
// node brechas/tori4.cjs DATOS [--verificar]
const {capas,assert}=require('../signo028/base.cjs')
const {campos}=require('../variantes/literal.cjs')
const {tabla}=require('./base.cjs')
const cmp=(a,b)=>a===b
const familia=new Set([430,431,630,631])
const ampliada=new Set([...familia,445])
const normal=x=>x>0 && x!==128 && x<999
const sitio=t=>t.id+'#'+t.g+'.'+t.k
// Se usa el orden del dibujo (no una dirección supuesta de lectura).
function rasgos(nums) {
  const [a,b,c,d,e,f]=nums
  const inicio=cmp(a,b),final=cmp(d,f),perfil=inicio&&final&&new Set(nums).size===4
  const familia19=familia.has(d)&&familia.has(f)
  const mas445=ampliada.has(d)&&ampliada.has(f)
  return {inicio,final,ambos:inicio&&final,perfil,familia19,par_familia:inicio&&familia19,mas445,par_mas445:inicio&&mas445}
}
// Con guiones internos tratados como ligaduras exclusivamente para esta sensibilidad.
const uniones=a=>a.slice(1).map((t,i)=>+(a[i].g===t.g)).join('')
assert(rasgos([1,1,2,3,4,3]).perfil)
assert(!rasgos([1,1,1,3,4,3]).perfil)
assert(rasgos([1,1,2,430,4,631]).par_familia)
assert(!rasgos([1,1,2,430,4,631]).perfil)
assert.equal(uniones([1,1,2,2,3,4].map(g=>({g}))),'10100')
const stats=[],hits=[],bars=[],coverage=[]
function vecinos(a,i,paso){
  let n=0
  while(n<4 && valid(a[i+(n+1)*paso])) n++
  return n
}
const Tfields=new Map(campos.map(c=>[c.loc,c]))
const valid=t=>t&&normal(t.x)
function count(matrix,scope,direction,mode) {
  const row={registro:matrix,ambito:scope,sentido:direction,unidad:mode,n:0,inicio:0,final:0,ambos:0,perfil:0,perfil_con_uniones:0,familia19:0,par_familia:0,mas445:0,par_mas445:0}
  stats.push(row)
  return row
}
function test(w,row,extra={}) {
  assert(w.length===6&&w.every(valid))
  const ids=w.map(t=>row.unidad==='forma'?t.f:t.x),f=rasgos(ids)
  const bind=uniones(w)
  row.n++
  for (const [k,on] of Object.entries(f)) if (on && row[k]!=='NA') row[k]++
  if (f.perfil && bind==='10100') row.perfil_con_uniones++
  const rec={registro:row.registro,ambito:row.ambito,sentido:row.sentido,unidad:row.unidad,
    desde:sitio(w[0]),hasta:sitio(w[5]),serie:w.map(t=>t.f).join(' '),uniones:bind,
    inicio:+f.inicio,final:+f.final,perfil:+f.perfil,familia19:row.unidad==='forma'?'NA':+f.familia19,
    mas445:row.unidad==='forma'?'NA':+f.mas445,...extra}
  if (f.ambos||f.par_mas445) hits.push(rec)
  if (row.ambito==='barra' && row.unidad==='base') bars.push(rec)
}
// En T las marcas adjuntas a un campo cuentan antes de su primer componente.
// Una marca aislada no consume un componente. Una laguna siempre corta la serie.
function splitT(line) {
  const u=[]
  for (const t of line) {
    const field=Tfields.get(t.id+'#'+t.g)
    assert(field)
    if (t.k===1 && field.marca) u.push({bar:field.loc})
    if (field.motivo!=='barra') u.push(t)
  }
  return u
}
for(const [name,m] of Object.entries(capas)){
  for(const dir of ['directo','inverso']){
    for(const mode of name==='T'?['base','forma']:['base']){
      const plain=count(name,name==='T'?'sin_cruzar_barras':'continuo',dir,mode)
      const marked=name==='T'?count(name,'barra',dir,mode):null
      if(mode==='forma')for(const r of [plain,marked])r.familia19=r.par_familia=r.mas445=r.par_mas445='NA'
      let nbar=0
      for(const [,orig] of m){
        const a=name==='T'?splitT(orig):orig.slice()
        if(dir==='inverso')a.reverse()
        for(let i=0;i<a.length;i++){
          if(a[i].bar){
            nbar++
            if(dir==='directo' && mode==='base'){
              const izq=vecinos(a,i,-1),der=vecinos(a,i,1)
              coverage.push({marca:a[i].bar,original:Tfields.get(a[i].bar).txt,izq_hasta4:izq,der_hasta4:der,
                directo:+(izq>=4&&der>=2),inverso:+(der>=4&&izq>=2)})
            }
            if(i>=4 && i+2<a.length){
              const w=[...a.slice(i-4,i),...a.slice(i+1,i+3)]
              if(w.every(valid))test(w,marked,{marca:a[i].bar})
            }
          }
          if(i+6<=a.length){
            const w=a.slice(i,i+6)
            if(w.every(valid))test(w,plain)
          }
        }
      }
      if(name==='T')assert.equal(nbar,campos.filter(c=>c.marca).length)
    }
  }
}
assert.equal(coverage.length,97)
assert(coverage.every(r=>r.marca.startsWith('Ia')))
assert.equal(new Set(coverage.map(r=>r.marca)).size,97)
for(const dir of ['directo','inverso']){
  assert.deepEqual(coverage.filter(r=>r[dir]).map(r=>r.marca).sort(),
    bars.filter(r=>r.sentido===dir).map(r=>r.marca).sort())
}
assert.equal(bars.find(r=>r.marca==='Ia06#117'&&r.sentido==='directo').serie,'090 090 090 090 009 076')
assert(hits.some(r=>r.registro==='T'&&r.desde==='Ca7#5.1'&&r.perfil&&r.sentido==='directo'))
// Control de procedencia separado: tres barras consecutivas en una línea de T.
// El dibujo de la p. 45 no queda asignado a ninguna de las cinco filas de E.
const triples=[]
for(const [,orig] of capas.T){
  const a=splitT(orig)
  const ix=a.map((t,i)=>t.bar?i:-1).filter(i=>i>=0)
  for(let j=2;j<ix.length;j++){
    const [p,q,r]=ix.slice(j-2,j+1)
    const u=a.slice(p+1,q),v=a.slice(q+1,r)
    const ok=[...u,...v].every(valid)
    const nG=w=>new Set(w.map(t=>t.g)).size
    const orientation=(n,m)=>!ok?'NA':n===2&&m===4?'directo':n===4&&m===2?'inverso':'-'
    // Cota inferior. A los campos dudosos se les da longitud cero. Los válidos
    // aportan al menos una unidad cada uno, incluso si sus partes se fusionan.
    const min1=nG(u.filter(valid)),min2=nG(v.filter(valid))
    const cabe24=+(min1<=2 && min2<=4),cabe42=+(min1<=4 && min2<=2)
    // Supuesto adicional: todo campo con al menos un numeral de signo
    // 001..998 distinto de 128 ocupa un lugar, incluso con duda o paréntesis.
    const ocupados=w=>nG(w.filter(t=>{
      const raw=Tfields.get(t.id+'#'+t.g).txt.replace(/^999[ht]?\.?/,'')
      return (raw.match(/\d+/g)||[]).some(n=>normal(+n))
    }))
    const oc1=ocupados(u),oc2=ocupados(v)
    assert(oc1>=min1&&oc2>=min2)
    const ocupa24=+(oc1<=2&&oc2<=4),ocupa42=+(oc1<=4&&oc2<=2)
    triples.push({primera:a[p].bar,central:a[q].bar,tercera:a[r].bar,valido:+ok,min1,min2,cabe24,cabe42,oc1,oc2,ocupa24,ocupa42,
      componentes1:ok?u.length:'NA',componentes2:ok?v.length:'NA',
      campos1:ok?nG(u):'NA',campos2:ok?nG(v):'NA',
      por_componentes:orientation(u.length,v.length),por_campos:orientation(nG(u),nG(v))})
  }
}
tabla('tori4TresBarras',triples)
console.log('Tríos que admiten las cotas:',triples.filter(t=>t.cabe24||t.cabe42).length,
  'y asignando lugar a los numerales dudosos:',triples.filter(t=>t.ocupa24||t.ocupa42).length)
console.log('Tríos con ambos intervalos legibles:',triples.filter(t=>t.valido).length,'de',triples.length)
console.table(stats)
console.log('Barras utilizables en los dos sentidos:',coverage.filter(r=>r.directo&&r.inverso).length)
console.log('En al menos un sentido:',coverage.filter(r=>r.directo||r.inverso).length)
tabla('tori4Cobertura',coverage)
console.log('Barras de T:',campos.filter(c=>c.marca).length,'Ventanas registradas:',hits.length)
tabla('tori4Resumen',stats)
tabla('tori4Coincidencias',hits)
tabla('tori4Barras',bars)
