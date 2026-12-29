'use strict'
// B522. Se fijan las posiciones de los tres pasajes y del ejemplo de origen
// con localizadores numericos. Se comparan luego las letras de los flancos.
const {leer,salida}=require('./base.js'), assert=require('node:assert/strict')
const T=Object.assign({},...Object.values(JSON.parse(leer('tablets.json'))))
function ubicar(id,objetivo){
 const l=T[id].replace(/\*$/,'').split('-').flatMap((g,j)=>g.split(/[.:;']/).map((s,k)=>({s,G:j+1,K:k+1})))
 const m=l.map(v=>Number(v.s.replace(/[a-zA-Z]+$/,'')))
 const candidatos=[]
 for(let i=2;i<m.length-2;i++)if(objetivo.every((x,j)=>m[i-2+j]===x))candidatos.push(i)
 assert.ok(candidatos.length,id)
 // Como en B507, si se repite el entorno elegir la ultima figura antes de 010.
 const u=candidatos.at(-1)
 return {id,n:candidatos.length,sitio:l[u],izq:l.slice(u-2,u).map(v=>v.s),der:l.slice(u+1,u+3).map(v=>v.s)}
}
const casos=[
 ['Hv5','Pv6',[200,736,204,385,600]],
 ['Hr4','Qr4',[260,8,304,3,69]],
 ['Hr6','Qr6',[27,3,324,76,700]],
 ['Hr6','Pr6',[27,3,324,76,700]],
 ['Hv6','Pv7',[78,78,384,78,78]]
]
const datos=casos.map(([a,b,v])=>{
 const x=ubicar(a,v),y=ubicar(b,v.map((n,i)=>i===2?n+2:n))
 const iguales=[...x.izq,...x.der].map((q,i)=>q===[...y.izq,...y.der][i])
 return {x,y,iguales,exacto:iguales.every(Boolean)}
})
salida('detalle386',{datos})
