// R257. Desde la raíz, node mamari/terceroVI.js [--verificar].
'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const leer=p=>fs.readFileSync(path.join(__dirname,p),'utf8').replace(/\r\n/g,'\n')
const huella=s=>require('node:crypto').createHash('sha256').update(s).digest('hex')

const fuente=leer('../experimentos/Viento_lluvia.js')
assert.equal(huella(fuente),'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(fuente.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))


// Observación exploratoria. No se juntan líneas ni se reconstruye Ca8.
function buscar(ed){
 const simple=g=>g?.length===1&&g[0]===40
 const compuesto=g=>g?.length===2&&g.includes(3)&&g.includes(40)
 const series=[],pares=[]
 for(const [l,G] of ed){
  const local=/^Ca[6-9]$/.test(l)
  for(let i=0;i<G.length;i++){
   const g=G[i]
   if(compuesto(g))pares.push({l,local,grupo:i+1,g,previo:G[i-1]??null,
    siguiente:G[i+1]??null,trasSimple:simple(G[i-1])})
   if(!simple(g)||simple(G[i-1]))continue
   let j=i+1
   while(simple(G[j]))j++
   if(j-i<2)continue
   const siguiente=G[j]??null
   series.push({l,local,desde:i+1,hasta:j,n:j-i,siguiente,
    seguro:siguiente!==null&&siguiente.length>0&&siguiente.every(x=>x>0&&x!==999),
    siguePar:compuesto(siguiente)??false,flanco:G.slice(j,j+3)})
  }
 }
 const otras=series.filter(x=>!x.local),externas=otras.filter(x=>x.l[0]!=='C')
 const cuenta=a=>({series:a.length,siguienteSeguro:a.filter(x=>x.seguro).length,
  siguePar:a.filter(x=>x.siguePar).length})
 const resto=pares.filter(x=>!x.local)
 return {fueraDeCa6a9:cuenta(otras),fueraDeC:cuenta(externas),
  paresFueraDeCa6a9:resto.length,trasSimpleFueraDeCa6a9:resto.filter(x=>x.trasSimple).length,
  tresPrimeroFueraDeCa6a9:resto.filter(x=>x.g[0]===3).map(x=>[x.l,x.grupo]),
  series,pares}
}
const salida={D1:buscar(M[0]),D2:buscar(M[1])}
for(const x of Object.values(salida)){
 assert.deepEqual(x.series.filter(y=>y.siguePar).map(y=>y.l),['Ca8'])
 assert.equal(x.pares.filter(y=>y.trasSimple).length,1)
}
if(process.argv.includes('--verificar')){
 assert.deepEqual(salida,JSON.parse(leer('terceroVI.json')))
 console.log('R257 OK')
}else process.stdout.write(JSON.stringify(salida,null,1)+'\n')
