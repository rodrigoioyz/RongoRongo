'use strict'
const fs=require('node:fs'),assert=require('node:assert/strict'),{salida}=require('./base.js')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))

// B544. Grupos enteros. null oculta un grupo, sin fijar su clase ni su tamaño.
const pautas={
 I4:['146',null,'90.92'], I2:['178.76',null,'20.10'],
 A1:['445','63',null,'15',null,'66','498'],A6a:['420',null,'246'],A6b:['67',null,'29'],
 A8:['25.9.5',null,'11'], A7a:['256.3',null,'2'],A7b:['97',null,'2','2'],
 B3:[null,'4',null,'61.22.61',null,'15','745'],B4a:['771',null,'3.1'],B4b:['678',null,'3.1'],
 B7:['164','1',null,'8','66'],
 H6:['78',null,'10.1'], H10:['733',null,'224'],
 P7larga:['464','78','78',null,'78',null,'78','10.1'],P7corta:['464','78','78',null,'78','10.1'],
 P11a:['144',null,null,'224'],P11b:['78','381',null,'376','381'],
 C10:['2','52.73',null,null,null,'70','760']
}
function buscar(m,p){
 const sal=[]
 for(const [id,g] of m)for(let i=0;i<=g.length-p.length;i++){
   if(!p.every((v,j)=>v===null||g[i+j].join('.')===v))continue
   sal.push({id,G:i+1,ocultos:p.flatMap((v,j)=>v===null?[[i+j+1,g[i+j]]]:[])})
 }
 return sal
}
const pares=Object.entries(pautas).map(([clave,p])=>({clave,p,ediciones:M.map(m=>buscar(m,p))}))
const obtener=(clave,k)=>pares.find(t=>t.clave===clave).ediciones[k].map(t=>t.ocultos)
assert.deepEqual(obtener('I4',0),[[[55,[384]]]])
assert.deepEqual(obtener('I2',1),[[[59,[386]]]])
assert.deepEqual(obtener('A1',0),[[[63,[384]],[65,[384]]]])
salida('sitiosEspacio',{hash,pares})
