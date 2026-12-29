'use strict'
// Prueba de la lógica de interfaz en memoria, sin navegador y sin crear registros en disco.
const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const {scripts,prueba,validar}=require('./observadores.cjs')
async function probar(png){
 const img=fs.readFileSync(png),cajas=[],ids={},dibujo={fillRect(){},drawImage(_,x,y,w,h){cajas.push([x,y,w,h].join())}}
 const el=id=>ids[id]??={files:[],getBoundingClientRect:()=>({left:0,width:405}),getContext:()=>dibujo}
 const document={getElementById:el,createElement:()=>({click(){}})}
 const window={addEventListener(){}}
 const ctx=vm.createContext({document,window,crypto:require('node:crypto').webcrypto,createImageBitmap:async()=>({}),confirm:()=>true})
 vm.runInContext(scripts.join('\n'),ctx)
 el('turno').value='A';el('tipo').value='clara'
 await el('comenzar').onclick();assert.match(el('estado').textContent,/PNG/)
 el('fuente').files=[{arrayBuffer:async()=>img}]
 await el('comenzar').onclick();assert.equal(el('visor').hidden,false)
 el('fragmento').onclick({clientX:401});assert.equal(el('guardar').disabled,false);el('guardar').onclick()
 el('duda').onclick()
 for(let i=2;i<882;i++)el('nada').onclick()
 assert.equal(el('progreso').value,882)
 assert.equal(new Set(cajas).size,882)
 const reg=JSON.parse(vm.runInContext('JSON.stringify(r)',ctx))
 validar(reg,'A',true);assert.equal(reg.filas[0][0].x,44);assert.equal(reg.filas[1],'incierto')
 reg.filas[500]=null;el('previo').files=[{text:async()=>JSON.stringify(reg)}]
 await el('comenzar').onclick()
 assert.equal(el('progreso').value,881);assert.equal(vm.runInContext('i',ctx),500)
 return prueba()
}
if(require.main===module)probar(process.argv[2]).then(console.log).catch(e=>{console.error(e);process.exitCode=1})
module.exports={probar}
