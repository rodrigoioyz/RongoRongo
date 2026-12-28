// B209 · node baston/verificarFlancos.js I.csv tablets.json
'use strict'
const assert=require('node:assert/strict')
const {execFileSync}=require('node:child_process')
const path=require('node:path')
const [csv,t]=process.argv.slice(2).map(x=>path.resolve(x))
assert(csv&&t,'Uso: node baston/verificarFlancos.js I.csv tablets.json')
const tabla={
 repetirHakaua:[csv],cuatroBv3:[csv],saltosBv3:[csv],unionesHakaua:[csv],
 continuacionHPQ:[csv],vecinosHakaua:[csv],flancos:[csv,t],dosMarcosHPQ:[t],
 vozFlancos:[],dosParesB:[t],controlBr2:[],copiasEv7:[]
}
const d={}
for(const [k,args] of Object.entries(tabla)){
 execFileSync(process.execPath,[path.join(__dirname,k+'.js'),...args,'--verificar'],{cwd:path.dirname(__dirname),stdio:'inherit'})
 d[k]=require('./'+k+'.json')
 if(k!=='flancos'){
  assert.equal(d[k].hashM,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
  assert.equal(d[k].matrices.length,2)
 }
}
assert.equal(d.flancos.lineas,244)
for(const i of [0,1]){
 const vecinos=d.vecinosHakaua.matrices[i].find(r=>r.juntos&&r.lado==='de')
 assert.deepEqual(vecinos.fueraI[90],i?[0,6,29]:[0,4,27])
 const v=d.vozFlancos.matrices[i], f=v.figuras
 const mejores=a=>a.filter(r=>r.coste===Math.min(...a.map(q=>q.coste)))
 assert.equal(f.insertar.length,35+i)
 assert.deepEqual(mejores(f.insertar).map(r=>[r.u,r.grupo,r.coste]),[[10,[90],1-i]])
 assert.deepEqual(mejores(f.saltos).map(r=>[r.omitir,r.codigo,r.coste]),[[11,[183],1-i]])
 assert.deepEqual(v.keiti.citas[0].salto,{'0':6,'10':8,'11':13,'12':9})
 assert.deepEqual(v.censo.flatMap(r=>r.voces.filter(a=>a[1].includes(183)).map(a=>[r.id,a[0]])).sort(),[['Br7',14],['Ev7',11]])
 const c=d.copiasEv7.matrices[i]
 const rutas=c.cuatro.ev.r.flatMap(q=>q.rutas)
 assert.equal(rutas.length,1)
 assert.deepEqual(rutas[0].a,i?[9,21,25,27]:[9,20,24,26])
 assert.deepEqual(rutas[0].g10,i?[11]:[12,...Array(10).fill(11)])
 assert.equal(c.giros[0].conAjuste.length,27)
 assert.deepEqual(c.conjuntos,{total:148995,exacto:i?1689:1741,unoOMenos:i?9114:9121,unaRuta:i?4717:4513,unaExactaSinOtra:i?1144:1075})
 assert(rutas[0].a.every(x=>f.g.includes(x)))
 const b=d.dosParesB.matrices[i]
 assert.deepEqual(b.bv6.ensayos.filter(r=>r.cabe).map(r=>r.omitir),[26])
 assert.deepEqual(b.bv6.makere,[])
 assert.deepEqual(b.voces.map(r=>[r.id,r.pasos[0].w,r.nuku.includes(r.pasos[0].w)]).sort(),[['Br9',20,true],['Bv3',14,true]])
 const a=d.controlBr2.matrices[i]
 assert.deepEqual(a.luna,[{w:30,puestos:[24,28],mano:26,rima:false}])
 assert(a.luna[0].puestos.every(w=>!a.nuku.includes(w)))
 assert.deepEqual(a.primer.map(x=>x.centro),[[36]])
 assert.deepEqual(a.segundo.filter(x=>x.silencio===null).map(x=>x.centro),[[40,41],[41]])
 assert.deepEqual(a.segundo.find(x=>x.silencio===41).centro,[40])
 assert(a.nuku.includes(36)&&Math.max(...a.nuku)<a.manos.at(-1))
 assert.deepEqual(a.h.filter(x=>x.simple.length).map(x=>x.id).sort(),['Aa8','Br8','Bv8'])
 assert.deepEqual([a.h.flatMap(r=>r.w).length,a.con95.length,a.con95.flatMap(r=>r.simple).length],[21,21,28-2*i])
}
console.log('OK · 12 salidas y controles cruzados en las dos matrices. Las lecturas de impresos e imágenes se auditan aparte.')
