'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')


// B521. Interseccion literal del catalogo, p. 270, A.4, A.6, A.5.
// Solo numeros simples con terminacion 1,4,6 y sin duda en esos epigrafes.
const dentro=[201,301,321,341,361,371,381,401,441,521,731,741]
const bifurcada=[174,204,224,244,274,284,294,304,324,344,374,384,404,464,504,514,524,574,604,624,694,734]
const fuera=[206,226,236,246,266,276,286,296,306,326,346,366,376,386,396,406,446,456,476,526,536,566,576,586,596,606,626,726,736,746]
const bases=dentro.filter(n=>bifurcada.includes(n+3)&&fuera.includes(n+5)).map(x=>x-1)
const leg=x=>Number.isInteger(x)&&x>0&&x!==999
function medir(m){
 const sitios=new Map()
 for(const [id,g] of m){
  const v=g.flatMap((s,i)=>(s.length?s:[0]).map((x,j)=>({id,x,G:i+1,K:j+1})))
  for(const [i,t] of v.entries()){
   if(!sitios.has(t.x))sitios.set(t.x,[])
   sitios.get(t.x).push({v,i,t})
  }
 }
 const resultados=[]
 for(const base of bases)for(const [p,q] of [[4,6],[1,4],[1,6]]){
  const a=sitios.get(base+p)||[],b=sitios.get(base+q)||[]
  const cuenta=[{n:0,n2:0},{n:0,n2:0}],pares=[]
  for(const x of a)for(const y of b){
   const u=x.t.id[0],w=y.t.id[0]
   if(u===w)continue
   const h='HPQ'.includes(u)&&'HPQ'.includes(w)
   const igual=k=>leg(x.v[x.i+k]?.x)&&x.v[x.i+k].x===y.v[y.i+k]?.x
   const libre=k=>[x,y].every(z=>leg(z.v[z.i+k]?.x)&&leg(z.v[z.i-k]?.x))
   if(!libre(1))continue
   cuenta[+h].n++
   if(libre(2))cuenta[+h].n2++
   if(!igual(-1)||!igual(1))continue
   const izq=[],der=[]
   for(let k=-1;igual(k);k--)izq.unshift(x.v[x.i+k].x)
   for(let k=1;igual(k);k++)der.push(x.v[x.i+k].x)
   pares.push({x:x.t,y:y.t,izq,der,h,estricto:izq.length>=2&&der.length>=2})
  }
  resultados.push({base,finales:[p,q],casos:[a.length,b.length],externos:cuenta[0],hpq:cuenta[1],pares})
 }
 const tabla=[]
 for(const original of [false,true])for(const tipo of ['46','14','16'])for(const excluir of [false,true]){
  const r=resultados.filter(a=>(a.base===380)===original&&a.finales.join('')===tipo)
  const s=r.flatMap(a=>a.pares.filter(p=>!excluir||!p.h).map(p=>({...p,base:a.base})))
  const fila={original,tipo,excluir}
  for(const k of ['n','n2']){
   const t=s.filter(p=>k==='n'||p.estricto)
   fila[k]={oportunidades:r.reduce((a,b)=>a+b.externos[k]+(excluir?0:b.hpq[k]),0),coinciden:t.length,
    bases:[...new Set(t.map(p=>p.base))],piezas:[...new Set(t.map(p=>[p.x.id[0],p.y.id[0]].sort().join('')))]}
  }
  tabla.push(fila)
 }
 return {resultados,tabla}
}
salida('alternar386',{hash,bases,datos:M.map(medir)})
