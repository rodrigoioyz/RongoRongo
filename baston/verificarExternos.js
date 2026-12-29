// B68. Solo comprueba resultados archivados. No crea nuevos archivos.
'use strict'
const {execFileSync}=require('node:child_process')
const path=require('node:path')
const casos=['familiasExternas','prueba001','listaHP','fueraHP','externo769']
for(const caso of casos){
 execFileSync(process.execPath,[path.join(__dirname,caso+'.js'),'--verificar'],{stdio:'inherit'})
}
console.log('B53-B68 OK:',casos.length,'resultados. El cotejo de fuentes y dibujos es manual.')
