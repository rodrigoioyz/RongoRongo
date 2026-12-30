'use strict'
const {sitios,guardar,tabla}=require('./base.cjs')
const resto=[],filas=[]
for(const {id,a,i,v,t,ref,tramo} of sitios('T')){
 if(!'AQR'.includes(id[0])||![73,300,642].includes(t.x))continue
 const directo=v(-2)===28&&v(-1)===95
 const previoQ=id==='Qv3'&&v(1)===117&&v(2)===3&&v(3)===28&&v(4)===95
 const fuera=!(directo||previoQ)
 const clase=t.x===73?(t.f.includes('f')?'073 con f':'otro 073'):
  t.x===642?'642':v(1)===74&&t.k<t.n?'300.074':'otro 300'
 const f={pieza:id[0],ref,fuera:+fuera,forma:t.f,clase,grupo:t.raw,entorno:tramo(-2,3)}
 filas.push(f)
 if(fuera)resto.push(f)
}
guardar('repertorio',filas)
guardar('disponibles',['A','Q','R'].map(pieza=>{
 const a=resto.filter(t=>t.pieza===pieza)
 return {pieza,...Object.fromEntries(['073 con f','otro 073','300.074','otro 300','642'].map(k=>[k,a.filter(t=>t.clase===k).length])),
  variantes:a.filter(t=>t.clase==='073 con f').map(t=>t.forma).join(' ')}
}))
