// B23. node baston/voz298.js [--verificar]
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const src = fs.readFileSync(path.resolve(__dirname,'../experimentos/Viento_lluvia.js'),'utf8').replace(/\r\n/g,'\n')
const sha256 = require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(sha256,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O] = JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const leg = g => Boolean(g?.length) && g.every(x=>Number.isInteger(x) && x>0 && x!==999)
const inicio = g => leg(g) && g.length>1 && g.at(-1)===76
const texto = g => g?.map(x=>String(x).padStart(3,'0')).join('.') || '_'
// O ya invierte los grupos de Ev para seguir el orden del recitado.
function analizar(ed){
  const lugares=[]
  for(const [l,W,G] of ed)for(const [i,g] of G.entries()){
    if(!g.includes(298))continue
    assert.equal(texto(g),'298')
    assert.ok(i>0&&G[i-1].includes(20))
    const centro=t=>1+Math.floor((t+.5)*W.length/G.length)
    lugares.push({l,g:i+1,previo:texto(G[i-1]),n:G.length,m:W.length,c298:centro(i),c020:centro(i-1),W})
  }
  assert.deepEqual(lugares.map(o=>o.l).sort(),['Aa7','Ev7'])
  const comun=(x,y)=>[...x].filter(v=>y.has(v)).sort((a,b)=>a-b)
  const pruebas=[0,1,2].map(r=>{
    const listas=lugares.map(({m,W,c298,c020})=>Array.from({length:m},(_,d)=>{
      const en=c=>{
        const s=new Set()
        for(let j=Math.max(c-r,1);j<=Math.min(c+r,m);j++)for(const v of W[(j-1+d)%m])s.add(v)
        return s
      }
      const a=en(c298),b=en(c020)
      return {a,b,solo:new Set([...a].filter(v=>!b.has(v)))}
    }))
    const [x,y]=listas.map(t=>t[0]),voces=comun(x.a,y.a)
    const tambien020=voces.filter(v=>x.b.has(v)&&y.b.has(v))
    const solo298=comun(x.solo,y.solo)
    const hist={},histSolo={}
    for(const s of listas[0])for(const t of listas[1]){
      const j=comun(s.a,t.a).length,k=comun(s.solo,t.solo).length
      hist[j]=(hist[j]||0)+1
      histSolo[k]=(histSolo[k]||0)+1
    }
    const cola=(h,n)=>Object.entries(h).reduce((z,[k,v])=>z+(Number(k)>=n?v:0),0)
    return {r,voces,tambien020,solo298,giros:listas[0].length*listas[1].length,
      alMenos:cola(hist,voces.length),alMenosSolo:cola(histSolo,solo298.length),hist,histSolo}
  })
  return {lugares:lugares.map(({W,...o})=>({...o,segmentos:W.flatMap((v,j)=>j+1>=o.c020-2&&j+1<=o.c298+2?[{w:j+1,v}]:[])})),pruebas}
}
const salida={sha256,D1:analizar(O[0]),D2:analizar(O[1])}
if(process.argv.includes('--verificar')){
  assert.deepEqual(salida,JSON.parse(fs.readFileSync(path.join(__dirname,'voz298.json'),'utf8')))
  console.log('B23 · voz298 verificado')
}else console.log(JSON.stringify(salida,null,2))
