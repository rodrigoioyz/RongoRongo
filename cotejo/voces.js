'use strict'
const {leer,salida}=require('./base.js'),assert=require('node:assert/strict')
const lineas=leer('two_islanders.csv').split('\n').slice(1)
const obs={}
for(const l of lineas){
 const [,n,m,x,y,w,ok,c]=l.match(/^(.+),(\d+),([A-Z]),([A-Z]),(\d+),(True|False),([\d.]+)$/)
 assert.equal(x===y,ok==='True')
 if(!'CE'.includes(x))continue
 obs[x]??={titulo:n.replaceAll('"',''),palabras:+m,v:{}}
 assert.equal(obs[x].v[y],undefined)
 obs[x].v[y]=Math.round(+c*10000)
}
const pares=[]
for(const [e,a] of Object.entries(obs.E.v))for(const [c,b] of Object.entries(obs.C.v))if(e!==c){
 pares.push({Apai:e,Ate:c,suma:a+b,media:(a+b)/20000,mediaPalabras:(a*obs.E.palabras+b*obs.C.palabras)/((obs.E.palabras+obs.C.palabras)*10000)})
}
assert.equal(pares.length,12)
pares.sort((x,y)=>x.suma-y.suma)
salida('voces',{escala:10000,obs,pares})
