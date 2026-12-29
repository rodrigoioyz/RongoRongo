'use strict'
// B406. Las dos entradas se especifican en crucesCopias.md. Solo lectura.
const fs=require('node:fs'),assert=require('node:assert/strict')
function leer(f,h){
 const s=fs.readFileSync(f,'utf8').replace(/\r\n/g,'\n').trimEnd()
 assert.equal(require('node:crypto').createHash('sha256').update(s).digest('hex'),h)
 return s
}
const csv=leer(process.argv[2],'580cea1c3fa811d46cba87dee293f867ae4b71d22672e7c362eb2601e862655c')
const T=JSON.parse(leer(process.argv[3],'92d1a2946e7325ad61345dc49706e74a0181dac6991b4c2a62e878c6f2cd098c'))
const reg=s=>s.replace(/\d+/g,n=>String(+n))
const cod=s=>s.replace(/[?!]/g,'').split(/[.:;']/).map(c=>reg(c.replace(/[a-zA-Z]+$/,'')))
const renglones=Object.assign({},...Object.values(T))
function situar(id,cadena){
 // Buscar la cadena literal dentro del renglón, sin convertir @ en un índice.
 const v=renglones[id].replace(/\*$/,'').split('-').map(reg),u=cadena.split('-').map(reg)
 const lugares=v.flatMap((_,i)=>u.every((s,j)=>v[i+j]===s)?[i]:[])
 assert.equal(lugares.length,1,id+' '+cadena)
 return u.map((s,j)=>({id:id+'#'+(lugares[0]+1+j),s}))
}
const pares=[],anexos=[]
for(const [i,r] of csv.split('\n').entries()){
 if(i===0)continue
 const a=r.split(',')
 assert.equal(a.length,8)
 const [n,,p,origen,q,destino,x,y]=a,u=x.split('-'),v=y.split('-')
 assert.equal(u.length,+n);assert.equal(v.length,+n)
 for(let j=0;j<n;j++){
  const c=cod(u[j]),d=cod(v[j]),k=[c[0],d[0]].map(Number).sort((a,b)=>a-b).join('/')
  const t={fila:i+1,origen,destino,j,iz:u[j],de:v[j]}
  if(['13/110','13/200','8/551'].includes(k))pares.push({...t,k})
  if(c.join('.')==='200.50'&&d.join('.')==='200.132'){
   const lado=(a,s)=>situar(a.split('@')[0].replace(/0(\d)$/,'$1'),s)[j]
   anexos.push({fila:i+1,iz:lado(origen,x),de:lado(destino,y)})
  }
 }
}
const fila=n=>csv.split('\n')[n-1].split(',')
const [a,b]=[26,33].map(n=>pares.find(t=>t.fila===n))
assert.equal(a.origen,b.origen)
assert.equal(a.k,'13/110');assert.equal(b.k,'13/200')
assert.equal(+a.destino.split('@')[1]- +b.destino.split('@')[1],4)
assert.equal(a.j+4,b.j)
assert.deepEqual(fila(26)[6].split('-').slice(0,10),fila(33)[6].split('-'))
const q13=[26,33].map(n=>situar('Qr5',fila(n)[7]).find(t=>t.s==='13').id)
assert.deepEqual(q13,['Qr5#47','Qr5#47'])
const p8=[9,69].map(n=>situar('Pr5',fila(n)[n===9?7:6]).find(t=>t.s==='8.61').id)
assert.deepEqual(p8,['Pr5#47','Pr5#47'])
assert.equal(pares.length,4)
assert.equal(anexos.length,6)
const q200=[...new Set(anexos.map(t=>t.de.id))]
assert.deepEqual(q200,['Qv8#18','Qv8#20','Qv8#23'])
for(const id of q200)assert.deepEqual(anexos.filter(t=>t.de.id===id).map(t=>t.iz.id[0]).sort(),['H','P'])
const datos={pares,q13,p8,anexos,q200}
if(process.argv.includes('--verificar')){
 assert.deepEqual(datos,require('./crucesCopias.json'))
 console.log('OK B406')
}else console.log(JSON.stringify(datos,null,2))
