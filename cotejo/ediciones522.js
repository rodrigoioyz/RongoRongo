'use strict'
const {T,L,O,capa,proy}=require('./exacto522f'),{salida}=require('./base'),assert=require('node:assert/strict')
const {porTipo}=require('./exacto522f.json')
const {casos}=require('./vecinos522.json')
// Después de apartar Cb13 hay un solo 522f simple por línea del registro con letras.
// Lectura de la misma posición en Barthel, pp. 44–55. El índice se coteja por separado.
const impreso={Aa6:'V522f',Bv8:'522f',Bv9:'522f',Cb5:'522f',Cb11:'522f',Cb12:'522',
 Ev2:'522f',Ev4:'522f',Ev8:'522f',Ca3:'522f'}
const iguales=porTipo.exacto.sitios.flatMap(t=>{
 assert.ok(impreso[t.id])
 const c=casos.find(v=>v.s==='522f'&&v.id===t.id)
 return impreso[t.id]==='522f'?[{...t,destino:c.destino,acierto:c.acierto}]:[]
})
const ca3=O.map(o=>{
 const {g,filas:f}=capa(o).find(x=>x.id==='Ca3')
 const grupos=g.flatMap((v,i)=>v.includes(522)?[{G:i+1,centro:f[proy(i,g.length,f.length)].W}]:[])
 return {g,grupos,W:f.filter(t=>t.voz.includes(48)).map(t=>t.W)}
})
const fila=O.map(o=>{
 const {g,filas:f}=capa(o).find(x=>x.id==='Ca3')
 return {marcos:g.flatMap((t,i)=>t.join('.')==='380.1'?[i+1]:[]),kiore:f.flatMap(t=>t.voz.includes(635)?[t.W]:[])}
})
const recuentos=[iguales.length,iguales.filter(t=>t.aciertos[0]).length,iguales.filter(t=>t.aciertos[1]).length,iguales.filter(t=>t.aciertos[2]).length,iguales.filter(t=>t.destino!=null).length,iguales.filter(t=>t.acierto).length]
salida('ediciones522',{impreso,iguales,recuentos,ca3,registro:T.Ca3,fila})
