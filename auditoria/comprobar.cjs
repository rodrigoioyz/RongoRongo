'use strict'
// Desde la raíz de la rama investigacion/baston-y. No escribe en el repositorio.
// node auditoria/comprobar.cjs python [--con-t]    (se admite una ruta a Python)
const {execFileSync}=require('node:child_process')
const path=require('node:path'),fs=require('node:fs')
const args=process.argv.slice(2)
const py=args.find(s=>!s.startsWith('--'))||'python'
const trabajo=path.resolve(__dirname,'..')
const correr=(bin,params)=>execFileSync(bin,params,{cwd:trabajo,encoding:'utf8',maxBuffer:32*1024*1024})
const resultados={}
const controles=['Barras','Adornos','Calendario','Listas','R022','Vecinos','Parejas']
if(args.includes('--con-t'))controles.push('Corpus')
for(const id of controles){
 const s=correr(process.execPath,['auditoria/control'+id+'.cjs']).replace(/\r\n/g,'\n')
 resultados[id]=id==='R022'?s.trim().split('\n'):JSON.parse(s)
}
resultados.Alineacion=correr(py,['-B','auditoria/controlAlineacion.py']).trim().split(/\r?\n/)
const archivo=path.join(__dirname,'resultados.json')
if(args.includes('--verificar')){
 const anteriores=JSON.parse(fs.readFileSync(archivo))
 const assert=require('node:assert/strict')
 for(const [k,v] of Object.entries(resultados))assert.deepEqual(v,anteriores[k],k)
 console.log('Controles verificados',Object.keys(resultados).length,Object.keys(resultados).join(', '))
 if(!resultados.Corpus)console.log('Pendiente Corpus. Usar --con-t con cotejo/tablets.json.')
}else console.log(JSON.stringify(resultados,null,2))
