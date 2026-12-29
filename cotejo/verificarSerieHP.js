'use strict'
// B484. Comprobar los doce resultados publicados sin modificar los insumos.
const path=require('node:path')
const {execFileSync}=require('node:child_process')
const dir=process.argv[2]
const todo=["ordenSerieHP","cadenaSerieHP","modelosSerieHP","quitarSerieHP","vozSerieHP","tuuSerieHP","nombresSerieHP","pecesSerieHP","anclasSerieHP","ordenDiezHP","meaSerieHP","terceraSerieHP"]
const externos=new Set(['quitarSerieHP','vozSerieHP','ordenDiezHP','terceraSerieHP'])
if(!dir)throw Error('Indique la carpeta que contiene tablets.json o use --internos')
let n=0
for(const id of todo){
 const externo=externos.has(id)
 if(externo&&dir==='--internos')continue
 const args=[path.join(__dirname,id+'.js')]
 if(externo)args.push(path.resolve(dir))
 execFileSync(process.execPath,[...args,'--verificar'],{stdio:'inherit'})
 n++
}
console.log(n+' de '+todo.length+' resultados verificados')
