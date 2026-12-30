'use strict'
const {leer,csv,salida}=require('./base.js'),assert=require('node:assert/strict')
const cajas=JSON.parse(leer('Ev.json')).boxes.filter(t=>t.line==='Ev06').sort((a,b)=>a.position-b.position)
const medidas=csv('registration_score.csv').filter(t=>t.line==='Ev06')
const T=JSON.parse(leer('tablets.json')).E.Ev6.replace(/\*$/,'').split('-')
const norm=u=>u.replace(/\d+/g,x=>String(+x))
const a=T.map(norm),b=cajas.map(t=>norm(t.unit)),n=a.length,m=b.length
for(const [j,t] of cajas.entries()){
 assert.equal(t.position,j)
 assert.equal(t.unit,medidas[j].unit)
 assert.equal(+medidas[j].position,j)
}
const D=Array.from({length:n+1},()=>Array(m+1))
for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){
 D[i][j]=!i||!j?i+j:Math.min(D[i-1][j]+1,D[i][j-1]+1,D[i-1][j-1]+Number(a[i-1]!==b[j-1]))
}
const rutas=[]
function volver(i,j,r){
 const d=D[i][j]
 if(!i&&!j)rutas.push(r)
 if(i&&j&&D[i-1][j-1]+Number(a[i-1]!==b[j-1])===d)volver(i-1,j-1,[[i,j-1],...r])
 if(i&&D[i-1][j]+1===d)volver(i-1,j,[[i,null],...r])
 if(j&&D[i][j-1]+1===d)volver(i,j-1,[[null,j-1],...r])
}
volver(n,m,[])
const mapa=T.map((u,k)=>{
 const pos=[...new Set(rutas.flatMap(r=>r.filter(([i])=>i===k+1).map(([,j])=>j)))]
 const j=pos[0]
 const ref=pos.length===1&&j!==null?{unidad:cajas[j].unit,iou:+medidas[j].iou,editada:cajas[j].edited}:null
 return {numero:k+1,u,pos,ref}
})
salida('ev6',{n,m,coste:D[n][m],rutas:rutas.length,mapa})
