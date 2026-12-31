// B736. Las direcciones de los renglones corresponden a Scheuermann V8-1.4.
// Nunca se usan para asignar automáticamente una página del cuaderno de papel.
'use strict'
const assert=require('node:assert/strict')
const fs=require('node:fs')
const path=require('node:path')
const read=p=>fs.readFileSync(p,'utf8').replace(/^\uFEFF/,'')
const norms=new Map([['vaka a tea hiva','H'],['vaka a teatea','T']])
const expected=read(path.join(__dirname,'vakaE.tsv')).trim().split(/\r?\n/).slice(1).map((s,i)=>{
  const [n,p,r,f]=s.split('\t')
  assert.equal(+n,i+1)
  assert(['H','T'].includes(f))
  assert(+p>=58 && +p<=74 && +r>0 && +r<=(+p===58?3:+p===74?64:102))
  return {page:+p,row:+r,form:f}
})
const absolute=x=>x.page===58?x.row:3+(x.page-59)*102+x.row
function counts(list) {
  const gaps=list.slice(1).map((x,i)=>absolute(x)-absolute(list[i]))
  assert(gaps.every(x=>x>0))
  const result={n:list.length,H:list.filter(x=>x.form==='H').length,T:list.filter(x=>x.form==='T').length,
    adjacent:gaps.flatMap((x,i)=>x===1?[[i+1,i+2]]:[]),runs:1+gaps.filter(d=>d>1).length}
  assert.deepEqual(result,{n:11,H:10,T:1,adjacent:[[9,10]],runs:10})
  return result
}
function extract(raw) {
  // Admite el texto extraído de las pp. 58–74 con saltos de página, o las 17 páginas
  // ya recortadas al bloque de Barthel. Respeta los renglones y descarta los folios.
  const pages=raw.replace(/\r/g,'').trim().split('\f')
  assert.equal(pages.length,17,'Se requieren las páginas 58–74, separadas por U+000C')
  const rows=[]
  for (let j=0;j<pages.length;j++) {
    const page=j+58
    let ls=pages[j].split('\n').map(s=>s.trim().toLowerCase().replace(/\s+/g,' ')).filter(s=>s && s!==String(page))
    if(page===58) {
      const start=ls.indexOf('evaru kainga')
      assert(start>=0,'Verificar comienzo del bloque de Barthel')
      ls=ls.slice(start)
    }
    if(page===74) {
      const next=ls.findIndex(s=>s.includes('text2thomson'))
      if(next>=0) ls=ls.slice(0,next)
    }
    assert.equal(ls.length,page===58?3:page===74?64:102,'Revisar saltos de línea en p. '+page)
    ls.forEach((text,i)=>rows.push({page,row:i+1,text}))
  }
  assert.equal(rows.length,1597)
  const marks=rows.flatMap(({page,row,text})=>norms.has(text)?[{page,row,form:norms.get(text)}]:[])
  assert.deepEqual(marks,expected,'Los rótulos difieren del registro')
  // Una segunda pasada, sin cortes de línea, busca combinaciones partidas o dentro de texto.
  const joined=rows.map(x=>x.text).join(' ')
  assert.equal((joined.match(/\bvaka a tea hiva\b/g)||[]).length,10)
  assert.equal((joined.match(/\bvaka a teatea\b/g)||[]).length,1)
  const find=re=>rows.filter(x=>re.test(x.text)).map(x=>[x.page,x.row])
  const repeated=find(/^he tuki hokoou\b.*\bpoki$/)
  assert.deepEqual(repeated,[[73,33],[74,49]])
  assert.equal(rows.find(r=>r.page===73 && r.row===33).text,rows.find(r=>r.page===74 && r.row===49).text)
  const contexts=marks.flatMap((m,j)=>{
    const k=absolute(m)-1
    if(!rows[k+1] || !repeated.some(([p,r])=>rows[k+1].page===p && rows[k+1].row===r))return []
    const prev=rows[k-1].text, house=rows[k+2].text, person=rows[k+3].text
    return [{n:j+1,precededByH:norms.get(prev)==='H',rovi:/\bko rovi$/.test(prev),
      puRangi:/\bhare pu rangi\b/.test(house),moaViviri:/\bhare moa viviri\b/.test(house),
      miru:/\bko miru\b/.test(person),hotuIti:/\bko hotu iti\b/.test(person)}]
  })
  assert.deepEqual(contexts,[
    {n:6,precededByH:false,rovi:true,puRangi:true,moaViviri:false,miru:true,hotuIti:false},
    {n:10,precededByH:true,rovi:false,puRangi:false,moaViviri:true,miru:false,hotuIti:true}
  ])
  assert.deepEqual(find(/^i po remo\b.*\btuu maheke\b/),[[72,88]])
  assert.deepEqual(find(/^hare he noho$/),[[72,102]])
  assert.deepEqual(find(/\btokoa ko rovi$/),[[73,31]])
  assert.deepEqual(find(/^ngumi penei/),[[74,34]])
  const t=absolute(marks[7])-1
  assert(rows[t-1].text.includes('kioe') && rows[t+1].text.includes('kioe'))
  return {lines:rows.length,counts:counts(marks),repeated,contexts}
}
if(require.main===module) {
  assert(process.argv.length<=3,'Uso: node brechas/vakaE.cjs [paginas58-74.txt]')
  if(process.argv[2]) console.log('Comprobación del texto y del TSV',extract(read(process.argv[2])))
  else console.log('Solo consistencia del TSV. No se ha verificado el texto fuente.',counts(expected))
}
module.exports={extract}
