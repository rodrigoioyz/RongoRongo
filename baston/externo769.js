// B67. node baston/externo769.js [--verificar]
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const src = fs.readFileSync(path.resolve(__dirname,'../experimentos/Viento_lluvia.js'),'utf8').replace(/\r\n/g,'\n')
const sha256 = require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(sha256,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M] = JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const leg = g => Boolean(g?.length) && g.every(x=>Number.isInteger(x) && x>0 && x!==999)
const txt=g=>g?.map(x=>String(x).padStart(3,'0')).join('.')||'_'
function emitir(file,data){
 if(process.argv.includes('--verificar')){
  assert.deepEqual(JSON.parse(JSON.stringify(data)),JSON.parse(fs.readFileSync(path.join(__dirname,file),'utf8')))
  console.log('OK',file)
 } else console.log(JSON.stringify(data,null,2))
}


function medir(ed){
 const par=[],inverso=[],simple=[],familias=new Set()
 for(const [l,G] of ed){
  if('ABCEGK'.includes(l[0]))continue
  const familia='HPQ'.includes(l[0])?'HPQ':l[0]
  familias.add(familia)
  const s=G.flatMap((g,j)=>(leg(g)?g:[null]).map((x,k)=>({x,n:j+1,k:k+1})))
  for(const [i,a] of s.entries()){
   const b=s[i+1]
   function entrada(t){
    return {l,familia,inicio:[a.n,a.k],tipo:t===1?'único':a.n===b.n?'interno':'entre',previo:s[i-1]?.x??null,posterior:s[i+t]?.x??null,grupos:G.slice(Math.max(0,a.n-2),s[i+t-1].n+1).map(txt)}
   }
   if(a.x===430&&b?.x===432)par.push(entrada(2))
   if(a.x===432&&b?.x===430)inverso.push(entrada(2))
   if(a.x===769)simple.push(entrada(1))
  }
 }
 const completo=d=>d.previo!=null&&d.posterior!=null
 const compatibles=par.flatMap((p,i)=>simple.flatMap((d,j)=>completo(p)&&p.previo===d.previo&&p.posterior===d.posterior?[[i,j]]:[]))
 return {familias:[...familias].sort(),par,inverso,simple,compatibles,completos:[par.filter(completo).length,simple.filter(completo).length]}
}
const [D1,D2]=M.map(medir)
emitir('externo769.json',{sha256,D1,D2})