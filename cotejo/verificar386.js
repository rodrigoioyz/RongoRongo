'use strict'
// B524. Verificar en memoria sin sobrescribir las tablas del repositorio.
const {execFileSync}=require('node:child_process')
const {join,resolve}=require('node:path')
const internos=["voz386","marcos386","ev7386","disposicion386","copias386","colas386","borde386","manos386","distancia386","vecinos386","relevo386","insercion386","alcance386","alternar386"]
const externos=['letras386','detalle386']
const datos=process.argv[2]&&resolve(process.argv[2])
function comprobar(nombre,args=[]){
 execFileSync(process.execPath,[join(__dirname,nombre+'.js'),...args,'--verificar'],{stdio:'inherit'})
}
for(const nombre of internos)comprobar(nombre)
if(datos){
 for(const nombre of externos)comprobar(nombre,[datos])
 console.log('Verificados los 16 resultados de Node.js. La medición de imágenes se comprueba por separado en mano386.ps1.')
}else{
 console.log('Verificados los 14 resultados internos. Para B517 y B522 agregar el directorio con tablets.json. Para B515 usar mano386.ps1.')
}
