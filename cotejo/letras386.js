'use strict'
// B517. Igualdad literal frente a omitir solo los sufijos alfabeticos.
const {leer,salida}=require('./base.js')
const f=Object.assign({},...Object.values(JSON.parse(leer('tablets.json'))))
function medir(modo){
 const pares=[],peces=[]
 function clave(s){
  if(!s||/[?!]/.test(s)||!s.split(/[.:;']/).every(v=>/^\d+[a-zA-Z]*$/.test(v)&&!/^(?:0+|999)[a-zA-Z]*$/.test(v)))return
  if(modo==='literal')return s
  if(modo==='solo316')return s.replace(/^316[a-zA-Z]+$/,'316')
  if(modo==='solo631')return s.replace(/^631[a-zA-Z]+$/,'631')
  return s.replace(/[a-zA-Z]+(?=[.:;']|$)/g,'')
 }
 for(const [id,s] of Object.entries(f)){
  const v=s.replace(/\*$/,'').split('-'),q=v.map(clave)
  for(let i=2;i<v.length-2;i++){
   if(!/^(700|710|711)[a-zA-Z]*$/.test(v[i]))continue
   peces.push([id,i+1,v[i]])
   const a=[-2,-1,1,2].map(n=>q[i+n])
   if(a.some(x=>!x))continue
   for(let j=2;j<v.length-1;j++)if((j<=i-4||j>=i+5)&&a.every((x,k)=>q[j-2+k]===x)){
    pares.push({id,G:i+1,antesDe:j+1,largo:v.slice(i-2,i+3),corto:v.slice(j-2,j+2)})
   }
  }
 }
 return {modo,numero:peces.length,pares}
}
salida('letras386',{lineas:Object.keys(f).length,datos:['literal','solo316','solo631','sinLetras'].map(medir)})
