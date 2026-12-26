// Desde la raíz del repositorio: node baston/verificar530.js
'use strict'
const {execFileSync}=require('node:child_process')
const path=require('node:path')
for(const nombre of ['ventanas','retornos','voz','variantes','inicios']){
  execFileSync(process.execPath,[path.join(__dirname,nombre+'530.js'),'--verificar'],{stdio:'inherit'})
}
console.log('Los cinco análisis coinciden con los JSON publicados. El cotejo de fuentes gráficas es manual.')
