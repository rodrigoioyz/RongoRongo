const assert=require('node:assert/strict')
const data=require('./visorMamari.js').pagina()
const filas=[...data.matchAll(/<article id="(C[ab]\d+)" data-turno="(\d+)">([\s\S]*?)<\/article>/g)]
const todo=filas.map(([,id,turno,a])=>{
 let series={}
 const items=[...a.matchAll(/<span class="(grupo|voz)"><small>\d+<\/small>(.*?)<\/span>/g)].map(([,clase,valor])=>({
  childNodes:[null,{textContent:valor.replace(/<\/?s>/g,'')}],classList:{contains:s=>s===clase,toggle(){}}
 }))
 return {id,dataset:{turno},querySelector:()=>series,querySelectorAll:()=>items}
})
assert.equal(todo.length,28)
assert.equal(todo.flatMap(a=>a.querySelectorAll()).length,1550+802)
const ids={},document={querySelectorAll:s=>s==='article'?todo:[],getElementById:k=>ids[k]??={value:'',addEventListener(){},append(...ls){this.ls=ls}}}
const ctx={document,window:{addEventListener(){}}}
require('node:vm').runInNewContext(data.split('<script>')[1].split('</script>')[0],ctx)
let pruebas=0
function test(q,esperado){
 ids.q.value=q;ctx.filtrar()
 const obs=todo.filter(a=>!a.hidden).map(x=>x.id)
 assert.deepEqual(obs,esperado,q)
 pruebas++
}
const {anotar}=require('./lecturaMamari.js'),t=[...anotar('a'),...anotar('b')]
for(const x of t)test(x.l,[x.l])
for(const s of new Set(t.flatMap(x=>[...x.g1,...x.g2].flatMap(g=>g.split('.'))))){
 if(s!=='?')test(s,t.filter(x=>[...x.g1,...x.g2].some(g=>g.split('.').some(v=>v===s||s==='700'&&v==='700x'))).map(x=>x.l))
}
for(const w of ['honu','honui','marama','manu rere','moko','manu puoko erua','auEue','sinresultados'])test(w,t.filter(x=>x.w.some(v=>(' '+v+' ').includes(' '+w.toLowerCase()+' '))).map(x=>x.l))
test('',t.map(x=>x.l))
for(const orden of ['voz','tabla']){
 ids.orden.value=orden;ctx.ordenar()
 assert.deepEqual(ids.lista.ls.map(x=>x.id),(orden==='voz'?t.slice().sort((a,b)=>a.turno-b.turno):t).map(x=>x.l))
}
console.log('Búsquedas verificadas',pruebas,'órdenes 2')
