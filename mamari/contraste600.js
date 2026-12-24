// R245 y R246. Desde la raíz, node mamari/contraste600.js [--verificar].
'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const leer=p=>fs.readFileSync(path.join(__dirname,p),'utf8').replace(/\r\n/g,'\n')
const huella=s=>require('node:crypto').createHash('sha256').update(s).digest('hex')
const csv=leer('journal.pone.0353287.s002.csv')
assert.equal(huella(csv),'14088bf2458d180a4bda1b8f8e0a6dd671745c5627bfeee7feac1cf98a9a8b3b')
const fuente=leer('../experimentos/Viento_lluvia.js')
assert.equal(huella(fuente),'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(fuente.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))

const {cuenta}=JSON.parse(leer('ave600.json'))
const valida=x=>Number.isInteger(x)&&x!==0&&x!==999
function lineas(ed){
 return ed.map(([l,G])=>({l,F:G.flatMap((g,i)=>g.length?g.map((z,j)=>({z,g:i+1,c:j+1})):[{z:0,g:i+1,c:1}])}))
}
function contraste(ed){
 const registros=lineas(ed),objetivos=[],cuatro=[]
 const sitio=(l,t)=>({l,g:t.g,c:t.c})
 for(const {l,F} of registros){
  F.forEach((t,j)=>{
   if(t.z!==600)return
   const izq=F[j-1],der=F[j+1]
   if(izq?.z===4)cuatro.push({...sitio(l,t),juntos:izq.g===t.g,sigue:der?.z??null})
   if(der?.z===40)objetivos.push({l,F,j})
  })
 }
 function buscar({l,F,j},radio){
  const izq=F.slice(Math.max(0,j-radio),j).map(t=>t.z)
  const der=F.slice(j+1,j+1+radio).map(t=>t.z)
  if(izq.length<radio||der.length<radio||![...izq,...der].every(valida))return null
  const sin=[],otra=[],con=[]
  for(const reg of registros){
   const a=reg.F
   for(let i=radio;i+radio<=a.length;i++){
    if(!izq.every((v,k)=>a[i-radio+k].z===v))continue
    const derecha=p=>der.every((v,k)=>a[p+k]?.z===v)
    const lugar={...sitio(reg.l,a[i]),mismaTablilla:l[0]===reg.l[0]}
    if(derecha(i))sin.push(lugar)
    if(!valida(a[i].z)||!derecha(i+1)||(l===reg.l&&i===j))continue
    const coincidencia={...lugar,signo:a[i].z}
    if(a[i].z===600)con.push(coincidencia)
    else otra.push(coincidencia)
   }
  }
  return {radio,izq,der,sin,otra,con}
 }
 return {objetivos:objetivos.map(o=>({...sitio(o.l,o.F[o.j]),ventanas:[2,3,1].map(r=>buscar(o,r))})),
  cuatro:[true,false].map(juntos=>{
   const a=cuatro.filter(x=>x.juntos===juntos),legibles=a.filter(x=>valida(x.sigue))
   return {juntos,n:a.length,legibles:legibles.length,con040:legibles.filter(x=>x.sigue===40).length,
    casos:a}
  })}
}
const encajes=[]
for(const modelo of cuenta.ajustes){
 for(const id of modelo.encajan){
  const {orden,dentro}=cuenta.listas.find(x=>x.id===id)
  const siete=orden.slice(3,8+modelo.ave)
  const ocho=orden.slice(8+modelo.ave,8+modelo.ave+modelo.final+modelo.ca9)
  const uno=orden.slice(8+modelo.ave+modelo.final+modelo.ca9)
  assert.equal(uno.length,2+modelo.treinta)
  const lunas=siete.slice(modelo.ave)
  assert.equal(lunas.length,5)
  encajes.push({id,ave:modelo.ave,treinta:modelo.treinta,ca9:modelo.ca9,final:modelo.final,
    VI:orden.slice(0,3),puestoAve:siete[0],comparte:!modelo.ave,crecientesVII:lunas,
    VIII:ocho,I:uno,ataAri:uno[0]==='so#ʔata'&&uno[1]==='ʔari/ʔari',
    treintaHiro:modelo.treinta===1&&uno[2]==='firo',ochoDentro:dentro===8})
 }
}
const salida={contexto:M.map(contraste),encajes}
assert.equal(encajes.length,9)
assert.deepEqual(encajes.filter(x=>x.treintaHiro).map(z=>z.id),['RPN3'])
for(const d of salida.contexto){
 assert.equal(d.objetivos.length,5)
 const w=d.objetivos.find(x=>x.l==='Ca8').ventanas[0]
 assert.deepEqual(w.sin.map(x=>x.l),['Ca7','Ca8'])
 assert.deepEqual(w.otra.map(x=>x.signo),[44])
}
if(process.argv.includes('--verificar')){
 assert.deepEqual(salida,JSON.parse(leer('contraste600.json')))
 console.log('R245–R246 OK')
}else process.stdout.write(JSON.stringify(salida,null,1)+'\n')
