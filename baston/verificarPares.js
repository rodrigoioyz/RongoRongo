// B97. node baston/verificarPares.js I.csv
// Validación local sin red. No modifica el archivo original ni los resultados.
'use strict'
const fs=require('node:fs')
const path=require('node:path')
const {execFileSync}=require('node:child_process')
const assert=require('node:assert/strict')
const programas=["copias","posicionesDobles","anclasPr11","limitesPares","puestoZ","cierresBarra","vozPares","desdeVoz","basePares","ev4Viena","abreviatura","br8Centro"]
const conCSV=new Set(['limitesPares','puestoZ','cierresBarra','basePares'])
if(!process.argv[2])throw Error('Falta el archivo. Uso: node baston/verificarPares.js I.csv')
const csv=path.resolve(process.argv[2])
assert.ok(fs.statSync(csv).isFile())
for(const p of programas){
 const args=[path.join(__dirname,p+'.js')]
 if(conCSV.has(p))args.push(csv)
 args.push('--verificar')
 execFileSync(process.execPath,args,{stdio:'inherit'})
}
const imagenes=['Pr11-par','Qv2-par','I4-090','I7-090','I8-499']
const esperado={
 "Pr11-par": "5eb11c303c36d82df9734654fb3a3e118ad15752da8c4700b8796ed3badd1203",
 "Qv2-par": "5d59bc950d536740f538b1a6b1e2508310b2f24d852a6744e4bbb127cc87c1fa",
 "I4-090": "4b59d39f5919cd7c17c5a9f09b4c4767b3c5f1a986d92ebee2c8abec9aae3c21",
 "I7-090": "d7dc1fed9bc2e339bf66e37df68949c8e35335f2590a8145f59368cf037dff4d",
 "I8-499": "01087ed7dc5fcd12f740a2fc068383cfd85d290bd9e5be138c1c543e4859f396"
}
for(const nombre of imagenes){
 const data=fs.readFileSync(path.join(__dirname,'marcas',nombre+'.png'))
 assert.equal(require('node:crypto').createHash('sha256').update(data).digest('hex'),esperado[nombre])
}
console.log('B80–B97 OK. 12 análisis y 5 recortes. Las lecturas de las fuentes requieren cotejo manual.')
