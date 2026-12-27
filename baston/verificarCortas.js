// B104. node baston/verificarCortas.js I.csv
'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const {execFileSync}=require('node:child_process')
const imagenes={
 "I3-62-r4.png": "886b3a441eee47c9d23836f0667448608b960e3a25e72aa93b1f3d41fb6360a7",
 "I3-62-r8.png": "51921ec4e7c75e93bce4bf7c02860bc01937b4e63fd92e823f231b3b3ec533ae",
 "I3-62.png": "25dfcfa98a8bda5658f9f4776c3f1f511ed2eaae1de367450e49df985cd17b0f",
 "I3-85-r4.png": "90001e876e08d16be0012226f966c46ba7f18ae0f233034017cebb7ec8c42028",
 "I3-85-r8.png": "81d9cd0a73b7666983400bb7f7286e2dae6d407f6ebaadd4de8147be5c8939b5",
 "I3-85.png": "01f4b6b22289c3fe048e8df075863db21ba6662109738251358b04bda62d93d7",
 "I4-110.png": "8d2c9ff1a4bb78ba4ab280ed3a3acb6c2406c25396f308043bb5a2f62b2abf1f",
 "I5-03.png": "510f633375a03c9f26c915b31e0261fea0247c982b207b275d27805b9a6a50c2",
 "I5-20.png": "ba018065d2a07843a9e06ed3a80765d4e31a0befb709d3fc5190305423e52009",
 "I5-49.png": "79f949c7ff2c2c2a749d46ba0409979a481ae75161ad4637f129a2889bfff928",
 "I5-foto.png": "095df7eacdd81254e037b88b8d4a3745a516abb68bd73d5a1f817770ccb4148d"
}
const archivo=process.argv[2]
if(!archivo)throw Error('Uso: node baston/verificarCortas.js I.csv')
for(const nombre of ['fronteras513','longitudMarca','mismoInicio']){
 execFileSync(process.execPath,[path.join(__dirname,nombre+'.js'),archivo,'--verificar'],{stdio:'inherit'})
}
for(const [n,h]of Object.entries(imagenes)){
 const b=fs.readFileSync(path.join(__dirname,'cortas',n))
 assert.equal(require('node:crypto').createHash('sha256').update(b).digest('hex'),h)
}
const breves=require('./fronteras513.json').limites.filter(x=>x.n<3)
const legibles=new Set(require('./longitudMarca.json').admisibles.map(([l,k])=>l+'#'+k))
assert.equal(breves.length,70)
const filas=[['linea','campo_inicio','grupos','entrada','campo_marca','campo_siguiente','inicio_siguiente','muestra_estricta','observacion_B103']]
const nota={'I3#62':'Compatible con ausencia de barra en el relieve','I3#85':'Indeterminado en el relieve','I5#58':'Barra en fotografía. Inicio dudoso'}
for(const t of breves){
 const id=t.id+'#'+t.k
 filas.push([t.id,t.k,t.n,t.s.join(' - '),t.m||'',t.d,t.x,legibles.has(id)?'sí':'no',nota[id]||''])
}
const datos=filas.map(x=>x.join('\t')).join('\n')+'\n'
if(process.argv.includes('--emitir'))process.stdout.write(datos)
else {
 const guardado=fs.readFileSync(path.join(__dirname,'cortesBreves.tsv'),'utf8').replace(/\r\n/g,'\n')
 assert.equal(guardado,datos)
 console.log('B98–B104 OK. Tres cálculos, 70 coordenadas y 11 imágenes de referencia. Los juicios de lectura son manuales.')
}