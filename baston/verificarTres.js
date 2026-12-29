// Reproduce los análisis publicados. Las comparaciones materiales son de inspección manual.
'use strict'
const {execFileSync}=require('node:child_process')
const path=require('node:path')
const ensayos=[
  'marcosTres','barras076','koti','lados070','anclasBr',
  'pasajeBr6','funcion076B','relevo430','lenguaKoti','desfase076',
  'anclasBv8','ordenExterno','marcoAa6','dosLunas','vozLunas',
  'voz070','extremoCb1','competencia','mama019'
]
for(const nombre of ensayos){
  execFileSync(process.execPath,[path.join(__dirname,nombre+'.js'),'--verificar'],{
    cwd:path.resolve(__dirname,'..'),stdio:'inherit'
  })
}
console.log('OK',ensayos.length,'análisis. La verificación comprueba reproducibilidad, no interpretación.')
