// Desde la raíz del repositorio, ejecutar node baston/verificar530.js
'use strict'
const {execFileSync}=require('node:child_process')
const path=require('node:path')
const archivos=[
  'ventanas530','retornos530','voz530','variantes530','inicios530',
  'orden430','vecinos430','longitud530','ariki530','vuelta726',
  'controlAriki','anterior076','orden522','regreso076','intercambio002',
  'oportunidadesT','contextosIT','voz298'
]
for(const nombre of archivos){
  execFileSync(process.execPath,[path.join(__dirname,nombre+'.js'),'--verificar'],{stdio:'inherit'})
}
console.log('Los '+archivos.length+' análisis coinciden con los JSON publicados. La inspección gráfica es manual.')
