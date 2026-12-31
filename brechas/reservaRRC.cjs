'use strict'
// B771. node brechas/reservaRRC.cjs cotejo [--verificar]
const {tabla,assert}=require('./base.cjs')
const fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto')
const s=fs.readFileSync(path.join(process.argv[2],'corpus_transliterations.json'),'utf8').replace(/\r\n/g,'\n').trimEnd()
assert.equal(createHash('sha1').update('blob '+Buffer.byteLength(s)+'\x00'+s).digest('hex'),'8beade0bb47b0484cb2ebc332241a80f85c9151b')
const m=JSON.parse(s),keys=Object.keys(m).sort()
const key=(k,d)=>k.slice(0,-3)+String(+k.slice(-3)+d).padStart(3,'0')
const val=(k,d=0)=>m[key(k,d)]?.transliteration||'-'
const {explorar,evaluar,conocido}=require('./huecos69.cjs')
function grupos(modo){
 const tramos=[]
 let a,prev
 for(const k of keys){
  const [id,pos]=k.split('-'),o=id[0],g=+pos
  if(prev!==key(k,-1))a=null
  prev=k
  if(id==='Ar1'||conocido(id)){a=null;continue}
  const partes=val(k).split('.').filter(t=>modo!=='anotado'||!['h','u','dislocate'].includes(t))
  const nums=partes.map(p=>Number(/^(\d+)[a-zA-Z]*$/.exec(p)?.[1]))
  if(!nums.length||nums.some(x=>!(x>0&&x<999&&x!==128))||
     (modo==='conf4'&&![4,5].includes(m[k].confidence))){a=null;continue}
  if(!a){a=[];tramos.push({o,id,a})}
  nums.forEach((x,j)=>a.push({id,g,x,k:j+1,n:nums.length,f:partes[j],raw:val(k)}))
 }
 return tramos
}
function main(){
 const resumen=[],detalle=[]
 for(const modo of ['numerico','conf4','anotado']){
  const tramos=grupos(modo)
  for(const k of [2,3,4]){
   const pares=explorar(tramos,k,false,false)
   for(const signo of [6,9]){
    const filas=[]
    for(const g of pares){
     const r=evaluar(g,signo)
     if(!r)continue
     filas.push({modo,k,signo,marco:g.clave,...r,
      lugares:g.unicos.map(t=>t.iz+'_'+t.de+'='+t.cadena).join(' '),
      formas:g.unicos.map(t=>t.texto).join(' / ')})
    }
    detalle.push(...filas)
    resumen.push({modo,k,signo,marcos:pares.length,conSigno:filas.length,
     todos:filas.filter(t=>t.todos).length,algunVacio:filas.filter(t=>t.vacio).length,
     otro:filas.filter(t=>t.otro).length})
   }
  }
 }
 tabla('reservaRRC',resumen)
 tabla('casosRRC',detalle)
}
if(require.main===module)main()
module.exports={grupos}
