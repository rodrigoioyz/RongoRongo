// R075. Anotación retrospectiva. Los puntos de correspondencia se fijaron a mano.
'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const src=fs.readFileSync(path.join(__dirname,'../experimentos/Prueba_anatomia.js'),'utf8')
const [D1,D2]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const family=id=>'HPQ'.includes(id[0])?'HPQ':'GK'.includes(id[0])?'GK':id[0]
const target=[209,309,349], readable=v=>v>0&&v!==999
const excluded=/^[HPQ][ra]2$/
const flatten=g=>g.flatMap((a,j)=>a.map((v,i)=>({v:Math.abs(v),g:j+1,start:i===0})))
// H línea y posición, P línea y posición D1, posición P en D2, etiqueta H y P en Spaelti.
const mapping=[
 ['Hr1',27,'Pr1',27,27,'084a','056'],
 ['Hr1',61,'Pr1',54,53,'084a','056'],
 ['Hr2',71,'Pr2',65,65,'084a','056a!'],
 ['Hv4',40,'Pv6',38,38,'084a','056a'],
 ['Hv8',33,'Pv9',62,62,'084','084'],
 ['Hv8',35,'Pv9',64,64,'084','084'],
 ['Hv9',71,'Pv11',10,10,'084a','056a!'],
 ['Hv9',74,'Pv11',13,13,'084a','056a!'],
 ['Hv9',77,'Pv11',16,16,'084a','084!']
]
function analyze(lines,k){
 const id=s=>k?s.replace('r','a').replace('v','b'):s
 const all=lines.filter(([q])=>q[0]==='H').flatMap(([q,g])=>flatten(g).flatMap((x,i)=>x.v===84?[q+' '+(i+1)]:[]))
 assert.deepEqual(all.sort(),mapping.map(([h,i])=>id(h)+' '+i).sort())
 function sample(q,i){
   const a=flatten(lines.find(([l])=>l===id(q))[1])
   return {line:id(q),pos:i,v:a[i-1].v,window:a.slice(Math.max(0,i-4),i+3).map(x=>x.v)}
 }
 const rows=mapping.map(([h,i,p,j,l,hs,ps])=>{
   const H=sample(h,i),P=sample(p,k?l:j)
   return {H,P,hs,ps,guess:hs==='084a'?56:84}
 })
 const scores={}
 for(const [key,v] of Object.entries({known:rows.filter(x=>readable(x.P.v)),unmarked:rows.filter(x=>readable(x.P.v)&&!x.ps.includes('!'))})){
   scores[key]={n:v.length,hits:v.filter(x=>x.guess===x.P.v).length,always56:v.filter(x=>x.P.v===56).length,always84:v.filter(x=>x.P.v===84).length}
 }
 return {rows,scores}
}
console.log(JSON.stringify([D1,D2].map(analyze),null,1))
