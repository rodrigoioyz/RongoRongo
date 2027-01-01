'use strict'
// B952. Datos de tres lectores visuales, un panel por lector. Las etiquetas no usaron la voz.
const {datos}=require('./cierresIhe.cjs'),{tabla,assert}=require('./base.cjs'),{glosa}=require('./tupu.cjs')
const {imagen,git}=require('./calcosMoko.cjs')
const notas=["ESNN ESSN BNSN ESNN BNSN BNNN ENNN ESSN BNSN ESNN BNSN ESSN ESSN BNSN ESSN BNSN BNSN ESSN ESSN BNSN ESNN BNSN ESNN BNSN BNSN ESSN ESUN BNSN ESNN ENSS","BNSN ESSN UUSU USSU UUUU BNSN ESUN UUUU BNSN ESUN EUSU ESSN ESUN BNSN EUNN ESUN BNSN BNSN ESNN BNSS ESSN BNSN BNSN ESUN UNNS ESSN ESSN UNSS BNSN USNU","BNSN ESSN ESSN BNSN ENNN ESSN ESSN ENNN ENSS ESSN ESSN ESSN ESNN ENUN ESSN ENSS BNSN BNSN ESUN ESNN ESSN ESSN BNSN BNSN BNSN BNSN BNSN ENNU ESNN BNSN"]
const L=datos('RRC').flatMap(({id,g,y})=>g.filter(t=>t.xs.includes(226)).map(t=>({id,t,y})))
let z=950123
for(let j=L.length-1;j>0;j--){z=z*16807%2147483647;let k=z%(j+1);[L[j],L[k]]=[L[k],L[j]]}
assert.equal(L.length,90)
const A=[],S=[],D=datos('D2')
for(const [j,{id,t,y}] of L.entries()){
 const panel=Math.floor(j/30)+1,pos=j%30+1,code=notas[panel-1].split(' ')[pos-1]
 assert(/^[EBU][SNU][SNU][SNU]$/.test(code))
 const q=D.find(s=>s.id===id).g.find(u=>u.g===t.g)
 const w=y.flatMap((v,k)=>v.includes(27)&&!/\b(vae|rima)\b/.test(glosa(v))?[k+1]:[])
 const dist=w.length?Math.min(...w.map(u=>Math.abs(t.W-u))):999
 A.push({panel,pos,id,ref:t.ref,raw:t.raw,centro:t.W,pierna:code[0],dedosPie:code[1],dedosMano:code[2],aleta:code[3],D2:q?.raw||'-',con326:+!!q?.xs.includes(326),dist,oho:w.filter(v=>Math.abs(t.W-v)<=2).join('|')||'-',git:git(imagen(t.ref))})
}
function comb(n,k){
 if(k<0||k>n)return 0
 let v=1
 for(let j=0;j<k;j++)v=v*(n-j)/(1+j)
 return Math.round(v)
}
for(const campo of ['pierna','dedosPie','dedosMano','aleta','con326'])for(const zona of ['todo','sinB','sin326','sinAleta'])for(const r of [2,0,1]){
 const todas=A.filter(t=>zona==='todo'||zona==='sinB'&&t.id[0]!=='B'||zona==='sin326'&&!t.con326||zona==='sinAleta'&&t.aleta==='N')
 const con=t=>['E','S',1].includes(t[campo])
 const hit=t=>t.dist<=r
 const a=todas.filter(t=>t[campo]!=='U'),p=a.filter(con),q=a.filter(t=>!con(t))
 let dist=[1],obs=0,esp=0,info=0
 for(const pieza of 'ACBE'){
  const b=a.filter(t=>t.id[0]===pieza),n=b.length,h=b.filter(hit).length,m=b.filter(con).length
  if(!n||m===0||m===n||h===0||h===n)continue
  info++;obs+=b.filter(t=>con(t)&&hit(t)).length;esp+=h*m/n
  const v=Array(dist.length+m).fill(0)
  for(let j=0;j<=m;j++){
   const prob=comb(h,j)*comb(n-h,m-j)/comb(n,m)
   dist.forEach((u,i)=>v[i+j]+=u*prob)
  }
  dist=v
 }
 S.push({campo,zona,r,positivos:p.length,x:p.filter(hit).length,negativos:q.length,y:q.filter(hit).length,duda:todas.length-a.length,info,obs,esp:+esp.toFixed(5),cola:info?+dist.slice(obs).reduce((s,t)=>s+t,0).toPrecision(6):'-'})
}
tabla('gesto226',A)
tabla('tasas226',S)
