'use strict'
// B498. Comparar los nueve resultados con los datos publicados.
const path=require('node:path')
const {execFileSync}=require('node:child_process')
const dir=process.argv[2]
const todo=["paresIka","formasIka","vozIka","aa8Ika","revaIka","alternanciaIka","bordesIka","doblesIka","numeroIka"]
const externos=new Set(["formasIka","aa8Ika","alternanciaIka"])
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
