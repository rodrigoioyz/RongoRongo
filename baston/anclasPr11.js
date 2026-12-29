// B84. node baston/anclasPr11.js [--verificar]
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const src = fs.readFileSync(path.resolve(__dirname,'../experimentos/Viento_lluvia.js'),'utf8').replace(/\r\n/g,'\n')
const sha256 = require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(sha256,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O] = JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const leg = g => Boolean(g?.length) && g.every(x=>Number.isInteger(x) && x>0 && x!==999)
const txt=g=>g?.map(x=>String(x).padStart(3,'0')).join('.')||'_'
function emitir(file,data){
 if(process.argv.includes('--verificar')){
  assert.deepEqual(JSON.parse(JSON.stringify(data)),JSON.parse(fs.readFileSync(path.join(__dirname,file),'utf8')))
  console.log('OK',file)
 } else console.log(JSON.stringify(data))
}


for(const ed of M)assert.equal(ed.length,new Set(ed.map(([l])=>l)).size)
const objetivos=[
 {I:4,C:48,a:'090.076',b:'001',d:'430.076',pos:[['Ia04',96],['Ia8',92]]},
 {I:14,C:48,a:'376.076',b:'211',d:'633.076',pos:[['Ia14',26],['Ia12',25]]},
 {I:8,C:280,a:'029.076',b:'022',d:'326.076',pos:[['Ia08',26],['Ia4',26]]}
]
const ini=g=>leg(g)&&g.length>1&&g.at(-1)===76
const cuantos=xs=>{const c={};for(const x of xs)c[x]=(c[x]||0)+1;return c}

function analizar(ed,k){
 const anclas=[],antes664=[],series=[],cuadros=[],controles=[]
 const excl=k?['Pa11','Qb2']:['Pr11','Qv2']
 const pos=k?['Pa11','Qb1','Qb2','Ha11']:['Pr11','Qv1','Qv2','Hr11']
 for(const [l,g]of ed){
  const z=g.map(txt)
  if(pos.includes(l))cuadros.push({l,n:z.length,desde:pos[1]===l?Math.max(z.length-20,1):1,
    tramo:pos[1]===l?z.slice(-21):z.slice(0,21)})
  for(let i=0;i<g.length;i++){
   if(z[i]==='001.069'&&z[i+5]==='067'&&z[i+6]==='014')
    anclas.push({l,k:i+1,par:z.slice(Math.max(0,i-2),i),derecha:z.slice(i,i+7)})
   if(z[i]==='664'&&'HPQ'.includes(l[0]))antes664.push({l,k:i+1,restan:g.length-1-i})
  }
 }
 for(const [a,b] of [[280,290],[48,49]]){
  const pares=[],f=[]
  for(const [l,g]of ed){
   if(excl.includes(l))continue
   for(let i=0;i<g.length;i++){
    const x=g[i],y=g[i+1]
    if(x.length!==1||![a,b].includes(x[0]))continue
    if(y?.length===1&&[a,b].includes(y[0])&&(x[0]===b||y[0]===b))
     pares.push({l,k:i+1,pares:[txt(x),txt(y)],antes:txt(g[i-1]),despues:txt(g[i+2])})
    if(leg(g[i-1])&&leg(y))f.push({l,k:i+1,s:x[0],flancos:[txt(g[i-1]),txt(y)].join('/')})
   }
  }
  const cambios=f.flatMap(p=>p.s===a?f.filter(q=>q.s===b&&q.flancos===p.flancos).map(q=>[p,q]):[])
  controles.push({a,b,pares,disponibles:cuantos(f.map(x=>x.s)),cambios})
 }
 return {anclas,antes664,cuadros,controles}
}
emitir('anclasPr11.json',{D1:analizar(M[0],0),D2:analizar(M[1],1)})
