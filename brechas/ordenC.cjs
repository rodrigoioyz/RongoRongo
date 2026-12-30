// B735. Compara rótulos de la fig. 34, sin reconocer trazos ni atribuir valores de lectura.
// node brechas/ordenC.cjs                 (sin dependencias externas)
// node brechas/ordenC.cjs salida.jpg      (con sharp y el ejemplar del CSIC del repositorio)
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const {createHash} = require('node:crypto')
const lines = fs.readFileSync(path.join(__dirname,'ordenC.tsv'),'utf8').trim().split(/\r?\n/)
assert.equal(lines.shift(),'puesto_C_visible\trotulo_fig34\testado\tfila_J20')
const rows = lines.map((s,i) => {
  const [pos,label,status,row] = s.split('\t')
  assert.equal(+pos,i+1)
  assert.match(label,/^\d+(?:\/\d+|\?)?$/)
  assert.equal(status,label.includes('/')?'multiple':label.endsWith('?')?'dudoso':'simple')
  const numbers = label.replace('?','').split('/').map(Number)
  for (const n of numbers) {
    assert(n>=1 && n<=37)
    assert.equal(+row,n<=11?1:n<=24?2:3)
  }
  return {pos:+pos,label,row:+row,n:status==='simple'?numbers[0]:null}
})
// Todos los intervalos de C, sin atravesar lecturas múltiples o dudosas.
// Los números del impreso deben formar un intervalo completo dentro de una sola fila.
function longest(rows) {
  const options = []
  for (let i=0;i<rows.length;i++) {
    const a=[]
    for (let j=i;j<rows.length;j++) {
      if (rows[j].n===null || rows[j].row!==rows[i].row) break
      a.push(rows[j].n)
      if (new Set(a).size===a.length && Math.max(...a)-Math.min(...a)+1===a.length)
        options.push({from:i+1,to:j+1,order:[...a]})
    }
  }
  const max = Math.max(...options.map(x=>x.order.length))
  return options.filter(x=>x.order.length===max)
}
function inversions(a) {
  return a.flatMap((u,i)=>a.slice(i+1).filter(v=>u>v).map(v=>[u,v]))
}
function removeOne(a) {
  return a.map((removed,i)=>({removed,remaining:inversions(a.filter((_,j)=>i!==j)).length}))
}
const simple=rows.filter(r=>r.n!==null)
const pairSwaps=rows.slice(1).flatMap(({n},i)=>n!==null && rows[i].n===n+1?[[n+1,n]]:[])
const blocks=longest(rows)
assert.equal(rows.length,24)
assert.equal(simple.length,20)
assert.deepEqual(pairSwaps,[[7,6],[17,16],[21,20]])
assert.equal(blocks.length,1)
const block=blocks[0], a=block.order
assert.deepEqual(block,{from:11,to:18,order:[17,16,18,19,21,20,22,23]})
const inv=inversions(a), loo=removeOne(a)
assert.deepEqual(inv,[[17,16],[21,20]])
assert.deepEqual(loo.map(x=>x.remaining),[1,1,2,2,1,1,2,2])
// Verifica que el algoritmo admite empates y conserva barreras y filas.
const test=ns=>longest(ns.map(n=>({n,row:n<=11?1:2}))).map(b=>b.order)
assert.deepEqual(test([2,1,null,3,4]),[[2,1],[3,4]])
assert.deepEqual(test([10,11,12,13]),[[10,11],[12,13]])
assert.deepEqual(test([1,1,3]),[[1],[1],[3]])
console.log(JSON.stringify({visible:rows.length,simple:simple.length,pairSwaps,block,inversions:inv,
  pairs:a.length*(a.length-1)/2,removeOne:loo},null,2))

async function draw(out) {
  const sharp=require('sharp')
  const {getImage,panels}=require('./lamina.cjs')
  const pdf=fs.readFileSync(path.join(__dirname,'../articulos/metoro/Jaussen_1893_CSIC.pdf'))
  assert.equal(createHash('sha256').update(pdf).digest('hex'),'836089d34a1eba7d9c4131d55386ec9e26cc5b9742e710fd74680c9c732a3426')
  const [id,page,sha,[x0,y0]]=panels[0]
  assert.equal(page,20)
  const jpeg=getImage(pdf,id,sha)
  // Caja en píxeles del JPEG. Centros aproximados de 16–23 en la fila 2.
  const left=x0+476,top=y0+423,width=717,height=296
  const centers=[530,624,716,827,909,992,1079,1153].map(x=>x0+x-left)
  const ordered=[...a].sort((x,y)=>x-y)
  assert.deepEqual(ordered,[16,17,18,19,20,21,22,23])
  const ocean='#143649',copper='#a83e20',green='#00655f'
  const txt=(x,y,size,s,color=ocean,bold=false,anchor='start')=>
    '<text x="'+x+'" y="'+y+'" font-family="Arial, sans-serif" text-anchor="'+anchor+'" font-weight="'+(bold?'bold':'normal')+'" font-size="'+size+'" fill="'+color+'">'+s+'</text>'
  const swapped=new Set(inv.flat())
  const color=n=>swapped.has(n)?copper:ocean
  const fx=i=>63+2*centers[i]
  const svg=['<svg xmlns="http://www.w3.org/2000/svg" width="1560" height="1440">',
    '<rect width="1560" height="1440" fill="#f9f8f3"/>',
    txt(63,64,23,'RONGO RONGO     /     CUADERNOS DE RAPA NUI                                      B735     •     CONTROL DE COPIA',green,true),
    txt(63,144,57,'Dos pares cambian de orden en C',ocean,true),
    txt(63,203,32,'Jaussen, 1893   ·   Página 20, segunda hilera, detalle central',green,true)]
  const low=1165
  ordered.forEach((n,i)=>{
    const j=a.indexOf(n),c=color(n)
    svg.push(txt(fx(i),902,44,n,c,true,'middle'))
    svg.push('<path d="M'+fx(i)+' 926 L'+fx(j)+' 1050" stroke="'+(swapped.has(n)?c:'#9caeaf')+'" stroke-width="'+(swapped.has(n)?6:3)+'" fill="none"/>')
    svg.push(txt(fx(i),1107,44,a[i],color(a[i]),true,'middle'))
  })
  svg.push(txt(63,low+15,32,'Manuscrito C   ·   Posiciones visibles 11 a 18 de la figura 34',green,true),
    txt(63,1236,28,'Arriba se ve el impreso. Abajo se indica el orden atribuido a C en la figura de Horley,'),
    txt(63,1276,28,'Davletshin y Wieczorek. Los números son referencias de esa figura.'),
    '<path d="M63 1312 H1497" stroke="#8ba4a4" stroke-width="2"/>',
    txt(63,1356,23,'Recorte ampliado de T. Jaussen, edición de I. Alazard. Biblioteca Tomás Navarro Tomás, CSIC. Simurg 2116694.'),
    txt(63,1397,23,'RongoRongo   •   B735   •   CC BY-NC-SA 4.0   •   El manuscrito E queda pendiente de cotejo.',green,true),'</svg>')
  const source=await sharp(jpeg).extract({left,top,width,height}).resize({width:width*2}).png().toBuffer()
  await sharp(Buffer.from(svg.join(''))).composite([{input:source,left:63,top:242}])
    .jpeg({quality:91,chromaSubsampling:'4:4:4'}).toFile(out)
}
if (process.argv[2]) draw(process.argv[2]).catch(err=>{console.error(err);process.exitCode=1})
