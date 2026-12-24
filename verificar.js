// Control del registro, sin ejecutar los experimentos históricos.
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const {inflateSync} = require('node:zlib')
const {Script} = require('node:vm')
process.chdir(__dirname)
const inv = require('./datos/inventario.json')
const {versiones,hitos} = require('./datos/iteraciones.json')
const read = file => fs.readFileSync(file, 'utf8')
const map = new Map(inv.map(x=>[x.name,x]))
assert.equal(inv.length,map.size)
assert.ok(inv.length>=204 && versiones.length>=90 && hitos.length>=46)
const fichas = read('iteraciones/hitos.md')
const hist = read('iteraciones/historico.md')
for (const [i,v] of versiones.entries()){
  assert.equal(v.id,'V'+(i+1))
  assert.ok(hist.includes('| '+v.id+' | '+v.avance+' |'),v.id)
}
for(const [i,r] of hitos.entries()){
  assert.equal(r.id,'R'+String(i+1).padStart(3,'0'))
  const body = fichas.split('## '+r.id+'\n')[1]?.split('\n## ')[0]
  assert.ok(body?.includes(r.hallazgo) && body.includes(r.decision),r.id)
}
for(const t of [...versiones,...hitos]) for(const n of t.fuentes) assert.ok(map.has(n),n)
let matrices=0,links=0
for (const m of inv.filter(m=>m.ruta)){
  assert.ok(fs.existsSync(m.ruta) && path.basename(m.ruta)===m.name,m.name)
  if(!m.ruta.endsWith('.js')) continue
  const s=read(m.ruta)
  new Script(s,{filename:m.name})
  for(const [blob] of s.matchAll(/[\w+/=]{500,}/g)){
    const a=JSON.parse(inflateSync(Buffer.from(blob,'base64')))
    assert.ok(Array.isArray(a),m.name)
    matrices++
  }
}
for(const f of ['README.md',...['docs','iteraciones','experimentos','mamari','serie022','inventario'].flatMap(d=>fs.readdirSync(d).filter(n=>n.endsWith('.md')).map(n=>d+'/'+n))]){
  for(const [,url] of read(f).matchAll(/\]\(([^)\s]+)\)/g)){
    if(/^https?:/.test(url)) continue
    const [file,id]=url.split('#')
    const target=file ? path.join(path.dirname(f),file) : f
    assert.ok(fs.existsSync(target),url)
    if(id) {
      // Los enlaces internos usan encabezados sencillos y únicos, sin puntuación.
      const anchors=[...read(target).matchAll(/^#{1,6} +([\p{L}\d ]+) *$/gmu)]
        .map(m=>m[1].trim().toLowerCase().replace(/ +/g,'-'))
      assert.equal(anchors.filter(a=>a===id).length,1,f+' → '+url)
    }
    links++
  }
}
assert.ok(matrices>=25)
console.log({versiones:versiones.length,hitos:hitos.length,referencias:inv.length,matrices,enlacesLocales:links})

const bibliografia = read('docs/BIBLIOGRAFIA.md')
const entradas = bibliografia.split('## Referencias\n\n')[1].split('\n\n## Fuentes por informe')[0].split('\n\n')
assert.ok(entradas.length >= 34)
const informes=inv.filter(m=>m.ruta?.endsWith('.html'))
for(const m of informes){
  const s=read(m.ruta)
  const partes=s.split('<details class="rr-apa"')
  assert.equal(partes.length,2,m.ruta)
  const bloque=partes[1].split('</details>')[0]
  assert.ok(bloque.includes('APA 7') && bibliografia.includes('../'+m.ruta),m.ruta)
  for(const [,ref] of bloque.matchAll(/<p style="text-indent:[^>]+>(.*?)<\/p>/g)){
    const plain=ref.replace(/<\/?em>/g,'*').replace(/<[^>]+>/g,'').replace(/&amp;/g,'&')
    assert.ok(entradas.includes(plain),plain)
  }
}
console.log({referenciasAPA:entradas.length,informesConCitas:informes.length})

// R223–R227. Fuente, recuentos, ubicaciones y resultados archivados. Recalcular con Python.
{
 const t=JSON.parse(read('inventario/transferencia.json'))
 const fuente=read('experimentos/Viento_lluvia.js').replace(/\r\n/g,'\n')
 assert.equal(require('node:crypto').createHash('sha256').update(fuente).digest('hex'),t.sha256_matrices)
 const [M]=JSON.parse(inflateSync(Buffer.from(fuente.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
 for (const [i,d] of [t.D1,t.D2].entries()){
  const p=d.paralelos, r=p.resumen, ed=new Map(M[i])
  const v=M[i].filter(([l])=>!'HQK'.includes(l[0])).flatMap(([,g])=>g.flat().map(Math.abs)).filter(x=>x&&x!==999)
  const extra=v.filter(x=>x>=200&&x<700)
  const tipos=new Set(v.flatMap(x=>x>=200&&x<700 ? ['h'+Math.floor(x/100),'t'+(x%100)] : [x]))
  assert.deepEqual([r.codigos,r.apariciones,r.tipos_al_partir,r.unidades_al_partir],[new Set(v).size,v.length,tipos.size,v.length+extra.length])
  assert.deepEqual([r.con_paralelo,p.posiciones_iguales,r.pares,r.lugares],[[151,381,48,54],[176,517,69,88]][i])
  assert.equal(p.pares_y_lugares.length,r.pares)
  assert.equal(p.pares_y_lugares.reduce((s,q)=>s+q[2],0),r.lugares)
  const finales=p.pares_y_lugares.filter(([a,b])=>a>=200&&b<=699&&a%100===b%100)
  assert.equal(finales.length,p.misma_terminacion.length)
  for (const [j,sitios] of p.misma_terminacion.entries()){
   assert.equal(sitios.length,finales[j][2])
   for (const extremos of sitios){
    assert.deepEqual(extremos.map(q=>q[2]).sort((a,b)=>a-b),finales[j].slice(0,2))
    for (const [l,g,x] of extremos)assert.ok(ed.get(l)[g-1].map(Math.abs).includes(x),l)
   }
  }
  const ex=p.prueba_condicional
  assert.equal(ex.observado,finales.length)
  assert(Math.abs(ex.p-ex.favorables/ex.total)<1e-8)
  const m=d.contextos.un_testigo
  assert.deepEqual([m.elegibles,m.control.p,m.pruebas[3].pares,m.pruebas[6].pares],[198,0.0001,17,205+3*i])
  assert.equal(m.finales.length,m.pruebas[6].pares)
  assert.equal(d.contextos.rasgos_descritos.pruebas[1].pares,62)
  assert.equal(d.sustituciones.fuera.pruebas[2].pares,3+2*i)
  for(const c of [...Object.values(d.contextos),...Object.values(d.sustituciones)]){
   for(const f of c.pruebas)assert(f.p>0&&f.p<=f.p_holm&&f.p_holm<=1&&f.p_holm>0.05&&f.fijos<=f.pares)
  }
 }
 console.log('R223–R227 · Inventario, sustituciones y contexto entre piezas')
}

// R219–R222. Cálculo directo de H y los taros. Coherencia de los resúmenes de los programas externos.
{
 const plantas=require('./serie022/plantasH.js').comprobar()
 assert.deepEqual(plantas,JSON.parse(read('serie022/cotejoPlantas.json')))
 const r=require('./mamari/auditarRegistro.js').comprobar()
 assert.equal(r.filas.filter(f=>f.posibles[0]===f.posibles[1]).length,71)
 const cpu=JSON.parse(read('mamari/empatesRegistro.json'))
 assert.deepEqual(cpu.base.filas.map(f=>f.diferenciasEntreMetodos),[8,0,3,0])
 assert.deepEqual(cpu.base.filas,cpu.reducido.filas)
 assert.deepEqual(cpu.entreReglas,[12,6])
 assert(cpu.cambios.every(f=>f.segmentos===4224&&f.distintos===0))
 for(const v of cpu.base.filas.filter(f=>f.decimales===9))assert.deepEqual(v.todas,v.baseHistorica)
 console.log('R219–R222 · Plantas de H, fórmula de los taros, 96 tasas y dos reglas de alineación')
}

// R218. Control de las cuatro salidas redondeadas. El recálculo usa el módulo Python de referencia.
{
 const x=JSON.parse(read('mamari/vecinosPorPeriodo.json'))
 assert.equal(x.filas.length,4)
 for(const [i,r] of x.filas.entries()){
  assert.deepEqual([r.edicion,r.piezas,r.lineas,r.permutaciones],['D'+(1+(i>>1)),i%2?'CE':'BA',i%2?44:38,100])
  assert.deepEqual(r.semilla,[218,i>>1,i%2])
  for(const a of [r.bruto,r.estricto]){
   assert.ok(a.pares>0 && a.sd_nulo>0 && a.p>0 && a.p<=1)
   assert.ok(Math.abs(a.sim_un_vecino-a.sim_sin_vecino-a.dif)<0.00101)
   assert.equal(a.p,Number((Math.round(101*a.p)/101).toFixed(3)))
  }
  assert.ok(r.estricto.pares<=r.bruto.pares)
 }
 assert.deepEqual(x.filas.map(r=>[r.bruto.pares,r.estricto.pares,r.bruto.p,r.estricto.p]),[[315,304,0.347,0.277],[425,345,0.574,0.891],[350,338,0.911,0.921],[425,327,0.475,0.525]])
 console.log('R218 · Cuatro resultados por período, dos versiones y 100 permutaciones por contraste')
}

// R214–R217. El JSON externo puede cotejarse con transposicionKeiti.js.
{
 const k=require('./mamari/transposicionKeiti.js')
 const x=k.calcular()
 k.comprobar(x)
 assert.deepEqual(x,JSON.parse(read('mamari/keitiResultados.json')))
 const y=require('./mamari/registroJaussen.js').comprobar()
 assert.deepEqual(y,JSON.parse(read('mamari/longitudRegistro.json')))
 console.log('R214–R217 · Keiti, 62 configuraciones, posiciones, 360 órdenes y longitud del registro')
}

// R210–R213. Las corridas originales se cotejan por separado con auditarVecinos.js.
{
 const auditor=require('./mamari/auditarVecinos.js')
 const primera=auditor.comprobar()
 const otra=auditor.comprobar(JSON.parse(read('mamari/sensibilidadReplica.json')))
 assert.deepEqual([primera[0].bajos,primera[1].bajos,otra[0].bajos,otra[1].bajos],[[3,20],[3,22],[2,19],[4,20]])
 require('./mamari/criteriosNumerales.js').comprobar()
 require('./serie022/permutacionExacta.js').comprobar()
 console.log('R210–R213 · Dos series de 40 resúmenes, tres casos de rua y 24 contrastes exactos')
}

// R209. Letras anotadas a mano y comprobación de las dos matrices.
require('./serie022/variantes551.js').comprobar()
console.log('R209 · 14 apariciones de 551 por matriz y tres comparaciones de contexto')

// R204–R208. Proximidad, cantidad y cortes de la serie de 022.
{
  const n=require('./mamari/numerales.js')
  n.pruebas()
  const datos=n.calcular()
  assert.deepEqual(datos,JSON.parse(read('mamari/numerales.json')))
  assert.equal(require('./mamari/comprobarNumerales.js'),8448)
  for(const [d,a] of datos.entries()){
    const {total,C,externas,sinLunar}=a.principal
    assert.deepEqual(a.detalle.filter(x=>x.excluida).map(x=>x.l).sort(),['Ca10','Ca11'])
    assert.deepEqual([total.lineas,C.menciones,externas.menciones,total.aciertos,C.aciertos,externas.aciertos,sinLunar.aciertos],[81,32,34,22+d,16+d,6,12-d])
    assert.equal(C.permutacion.lineasVariables.length,4)
    assert.equal(externas.permutacion.lineasVariables.length,0)
    assert(Math.abs(C.permutacion.p-1/108)<1e-10)
    assert.equal(a.sensibilidad.radio3.externas.aciertos,9)
    assert.deepEqual(a.detalle.find(v=>v.l==='Ca5').pares,[[8,9],[10,10],[26,25],[33,31]])
    assert.equal(a.detalle.find(v=>v.l==='Cb13').pares.length,0)
  }
  const aves=require('./mamari/serieMoko.js').contrasteLocal()
  assert.deepEqual(aves,{hist:[1,9,9,1],n:20,observado:3,unaCola:0.05,dosColas:0.1})
  const lineas=Array.from(read('mamari/vozYSignos.md').matchAll(/^\| \[(C[ab]\d+)\]/gm),m=>m[1])
  assert.deepEqual(lineas,require('./mamari/baseMamari.js').fichas.map(f=>f.l))
  for(const p of require('./serie022/pares022.js').comprobar()){
    assert.deepEqual(p.pares.filter(x=>x.conDos.length).map(x=>[x.l,x.tipo,x.conDos[0]]),[['Ca5','bb',10],['Ev8','bb',32]])
    assert.deepEqual(p.voces[0].otros,[{G:23,grupo:[65,200,65]}])
  }
  for(const [i,d] of require('./serie022/limites022.js').comprobar().entries()){
    assert.equal(d.soloLineas.frecuencias[10],2)
    for(const r of d.conPuenteH.slice(1)){
      assert.deepEqual(r.series.slice(0,3).map(x=>x.marcas),[10,10,i?8:6])
      assert.deepEqual(r.series.slice(0,2).map(x=>x.despues),[65,67])
    }
    assert.equal(d.todasConCuatro[0].marcas,16)
  }
  console.log('R204–R208 · 8448 giros cotejados, 28 fichas y dos series de diez marcas')
}

// R198–R203. El texto del corpus permanece en la copia privada de R198.
{
  const g=require('./serie022/graficos.js')
  g.comprobar()
  assert.deepEqual(g.datos.map(r=>[r.lineas,r.total022,r.casos['015 022'].length]),[[244,286,20],[338,301,22]])
  const l=require('./serie022/listas.js'),r=require('./serie022/listas.json')
  l.controles()
  assert.equal(l.huella,r.huella)
  assert.deepEqual([r.paginas,r.filasConTexto,r.pruebas.length],[94,2960,24])
  assert.deepEqual(r.repetidos,[{primero:'ethnology02',otro:'ethnology03',filas:72}])
  assert.deepEqual(r.pruebas.filter(p=>!p.escolar).map(p=>p.sinDuplicados[2]),[24,58,69,1,2,4,7,10,10,1,2,2])
  assert.deepEqual(['inicioTerritorial','inicioTe','contieneOte','contieneTe'].map(k=>r.tribus.filter(x=>x[k]).length),[5,7,7,8])
  assert.deepEqual(r.maika.map(x=>x[0].at(-1)),[5,5,6])
  assert.equal(r.talla[0].at(-1),16)
  assert.deepEqual(['tapamea','tapa mea','hokohuki','hoko huki'].map(k=>r.concordancia[k]),[0,0,0,0])
  require('./serie022/voz022.js').comprobar()
  console.log('R198–R203 · Intervalos, nueve líneas de control y resumen de listas comprobados')
}

// R192–R197. Cobertura total de las dos caras y límites de la inferencia.
{
  const {fichas,cuenta,resumen}=require('./mamari/baseMamari.js')
  const {anotar,md}=require('./mamari/lecturaMamari.js')
  const {pagina,fotos}=require('./mamari/visorMamari.js')
  const {datos}=require('./mamari/serieMoko.js')
  assert.equal(read('mamari/baseMamari.md'),resumen)
  assert.deepEqual(fichas.filter(x=>x.D1.length===x.W.length&&x.D2.length===x.W.length).map(x=>x.l),['Cb8'])
  assert.equal(fichas.filter(x=>x.D1.length!==x.D2.length).length,15)
  for(const c of 'ab'){
    const f=anotar(c)
    assert.equal(md(c),read('mamari/lecturaC'+c+'.md'))
    assert.equal(f.length,14)
    assert.equal(cuenta(f)[0].segmentos,c==='a'?391:411)
    assert.equal(f.flatMap(x=>x.bloques).length,c==='a'?67:73)
    for(const x of f){
      assert.deepEqual(x.bloques.flatMap(b=>b.segmentos),x.w)
      assert.equal(x.g1.length,x.D1.length)
      assert.equal(x.g2.length,x.D2.length)
    }
    const foto=fotos[c]
    assert.equal(foto.centros.length,14)
    assert(foto.centros.every((y,i)=>y>0&&y<foto.alto&&(!i||y<foto.centros[i-1])))
  }
  for(const [i,d] of datos.entries()){
    assert.equal(d.graf.length,6)
    assert.equal(d.hab.length,6)
    assert.equal(d.sinVoz.length,0)
    assert.equal(d.casos.filter(x=>x.grupo[3]===400).length,3)
    assert(d.casos.every(x=>x.manu&&[400,430].includes(x.grupo[3])&&((x.grupo[3]===400)===x.rere)))
    assert.equal(d.casos.filter(x=>x.grupo[4]===47&&x.mauga).length,5)
    assert.equal(d.casos.filter(x=>x.grupo[4]===2&&x.inoino).length,1)
    const control=d.resumen.map(x=>[x.total,x.rere,x.otra,x.ambigua,x.ausente])
    assert.deepEqual(control,i===0?[[13,1,4,6,2],[28,1,3,2,22]]:[[14,2,4,6,2],[27,0,4,2,21]])
  }
  const html=pagina()
  assert.equal(html,read('mamari/lecturaMamari.html'))
  assert.equal(html.split('<article id=').length-1,28)
  assert.equal(html.split('class="grupo"').length-1,1550)
  assert.equal(html.split('class="voz"').length-1,802)
  require('./mamari/probarVisor.js')
  console.log('R192–R197 · Mamari completa, 28 líneas y 140 intervalos con glosa')
}

// R183–R191. Separar la elección del intervalo, la alineación y el recitado.
{
  const {calcular,matriz,maximo} = require('./mamari/paraleloHv8.js')
  const hp = calcular()
  assert.deepEqual(hp, JSON.parse(read('mamari/paraleloHv8.json')))
  const u=[{valido:true,codigo:'1'}], oculto=[{valido:false,codigo:'1'}]
  assert.deepEqual(matriz(u,u,2)[1][1],{c:0,n:1n})
  assert.deepEqual(matriz(oculto,u,2)[1][1],{c:2,n:3n})
  assert.equal(maximo([2,3],[2],4,4,50),1)
  const pruebas=hp.ediciones.flatMap(d=>d.ensayos.flatMap(x=>x.ajustes))
  assert.equal(pruebas.length,16)
  assert.equal(pruebas.filter(x=>x.delta599===0).length,14)
  assert.ok(pruebas.every(x=>x.destinos.some(y=>y.codigo!=='599')&&x.caminosConAmbos006==='0'))
  assert.deepEqual(hp.sensibilidad.map(x=>x.destinos.length),[1,1,1,1,4,4])
  for(const [i,d] of hp.ediciones.entries()){
    for(const s of d.ensayos){
      assert.deepEqual(s.caras.map(x=>x[0][0]).sort(),['H','P'])
      assert.deepEqual(s.lineas.map(x=>x[0][0]),['H'])
    }
    assert.deepEqual(d.exterior.compartidos,[])
    assert.deepEqual(d.exteriorPorLinea,[])
    assert.deepEqual(d.exploracion[0].casos.map(x=>x[1]).sort((a,b)=>a-b),[9,599])
    assert.equal(d.exploracion[0].derecha.length,2)
    assert.deepEqual(d.marcos.grafia.map(x=>x.l).sort(),['Aa5','Ab7'])
    assert.deepEqual(d.marcos.voz.map(x=>x.l).sort(),['Aa5','Ab7'])
    assert.deepEqual(d.marcos.comunes,[4])
    const control=d.ragi.find(x=>x.m===4)
    assert.equal(control.todas.ganancia,4)
    assert.equal(control.sinAb7.ganancia,2)
    assert.equal(control.sinAb7.colaGanancia,0.177512)
    assert.deepEqual(d.ab7.todos,[['Ab7',45],['Ab7',83]])
    assert.equal(d.ab7.orden.length,7)
    assert.equal(d.ab7.orden.filter(x=>x.max<=4).length,1)
    assert.equal(d.ab7.orden[0].omitida,77)
    assert.deepEqual(d.ab7.orden[0].para599,[45,83])
    const rot=d.ab7.giros.find(x=>x.m===4)
    assert.deepEqual(rot.actual,[599])
    assert.equal(rot.fijos,[4,5][i])
    assert.equal(rot.cualquiera,54)
    const inv=d.menciones.find(x=>x.m===4)
    assert.deepEqual(inv.tipos.map(x=>x.n),[4,2,112])
    assert.equal(inv.tipos[0].con9y599,0)
    assert.equal(inv.tipos[0].conTres,2)
  }
  for(const [file,digest] of Object.entries({
    'Rongorongo_P-v_Great_St_Petersburg.jpg':'A25F4C8AD1EB6B1BD68572B49AA87424A7EFF485DA983FC6AF103C4AD530C0F8',
    'Rongorongo_A-b_Tahua_center.jpg':'E2D351650D6C41FEF4E305F658DDD99C64C495543CD886EB846B937A54FC7910',
    'Ab7-hetuu.png':'419FB393E553CF322F04DCEE3BE9D76BA7D3932E92D5129BCE0FE03459716BB6',
    'Ab7-Rei.png':'B7628BF02B61DF72935B608E05C8A2B6711A3174EE5038E60B4F7228DE5B44D3',
    'Hv8-franja.png':'2472CE0DED27AD3F75691880EBD9101D228CEBE5CFF89A9AC2CD1F6F159FDC77',
    'Pv9-10-franja.png':'406BC04B4357F59D9CBE5B0392464CF130CCEA959AE64EFB0737B4570028F667'
  })) assert.equal(require('node:crypto').createHash('sha256').update(fs.readFileSync('mamari/'+file)).digest('hex'),digest.toLowerCase(),file)
  console.log('R183–R191 · Verificados Hv8, Pv9–10, los paralelos de 599 y las dos menciones de nuku ragi')
}

// R174–R182. Mantener separadas las grafías dudosas y las ediciones del recitado.
const ver290 = require('./mamari/figuras290.js')
assert.deepEqual(ver290, JSON.parse(read('mamari/figuras290.json')))
assert.equal(ver290.length,2)
for(const [i,d] of ver290.entries()){
  assert.deepEqual(d.apartadas,['Ca14','Ca1','Ab6'])
  const [ultimo,ambos]=d.borde.ensayos
  assert.equal(ultimo.total.puntos,8)
  assert.deepEqual(ambos.sinG,[26+2*i,27+2*i])
  assert.deepEqual(ambos.total,{inicios:[18],puntos:7,segundo:3})
  assert.deepEqual(ambos.centros,{inicios:[18],puntos:3,segundo:1})
  assert.deepEqual(ambos.figuras,{inicios:[18],puntos:4,segundo:2})
  for(const p of d.pruebas){
    for(const v of p.filas){
      assert(v.aciertos<=v.grupos && v.aciertos<=v.segmentos)
      assert(v.cola>=0 && v.cola<=1)
      assert(v.casos.every(x=>!d.apartadas.includes(x.linea)))
      for(const {pares} of v.casos) for(let j=1;j<pares.length;j++)
        assert(pares[j-1][0]<pares[j][0] && pares[j-1][1]<pares[j][1])
    }
  }
  const [p,q,,,ex]=d.pruebas
  assert(p.doble && !q.doble && ex.doble)
  const [a,,,,b,c]=p.filas
  assert.deepEqual([a.lineas,a.grupos,a.segmentos,a.aciertos],[80,24+2*i,25,18])
  assert.deepEqual(a.piezas,[...'ABCE'])
  assert(Object.values(a.sin).every(x=>x.exceso>0))
  assert.deepEqual([b.grupos,b.aciertos,c.aciertos],[13-i,0,6])
  assert(c.cola>0.19&&c.cola<0.29)
  assert.deepEqual(d.mixtas.map(x=>[x.lineas,x.grupos,x.aciertos]),[[2,5,3],[2,4,0]])
  assert.deepEqual(d.ca1.map(x=>x.W),[[9],[14,16,18]])
  assert.deepEqual(d.ca1[1].sinNormalizarW13,[16,18])
  assert.deepEqual(d.ab6.candidatos.map(x=>[x.grupo,x.respetaRagi,x.respetaNuku]),[[[280],true,true],[[290,96],false,false]])
  assert.deepEqual(d.ab6.giros.map(x=>x.aciertos),[2,4,4,4])
  assert.deepEqual(d.ab6.variante.map(x=>[x.W,x.cielo,x.ajuste.aciertos]),[[101,104,4],[100,103,4],[100,103,3]])
  assert(d.ab6.variante.every(x=>x.distancias[0]<x.distancias[1]&&x.distanciaRagi<2))
  assert.equal(d.ab6.controlRagi.aciertos,75-i)
  assert.equal(d.ab6.sinAb6.aciertos,0)
  assert.deepEqual(d.ab6.contra.slice(0,2).map(x=>x.aciertos),[4,2])
  assert.equal(d.ab6.contra[0].n,96)
  assert.deepEqual(d.aves.pruebas.map(x=>[x.familia.lineas,x.familia.grupos,x.familia.segmentos,x.familia.aciertos,x.ordinarias.aciertos]),[[82,11,4,3,2],[82,11,4,4,3]])
  assert.deepEqual(d.aves.pruebas[0].familia.filas.filter(x=>x.pares.length).map(x=>x.linea),['Ab5','Er6','Ev5'])
  assert.deepEqual(d.aves.resto.filter(x=>x.linea!=='Ca14').map(x=>[x.linea,x.G]),[[i?'Hb8':'Hv8',35]])
  assert.deepEqual([d.aves.nuku.grupos,d.aves.nuku.aciertos,d.aves.otras95.aciertos],[45-2*i,27,1])
}
console.log('R174–R182 · Canto de Ca14, Ca1, Ab6, 80 líneas de control, 680–684 y 095 verificados')

// R165–R173. Reproducir los controles nuevos sin volver a ajustar los pasajes.
const ver059 = require('./mamari/contrastes059.js')
assert.deepEqual(ver059,JSON.parse(read('mamari/contrastes059.json')))
for (const [i,d] of ver059.entries()) {
  assert.deepEqual(d.grafica.pares.map(x=>x.linea),['Ab2','Ca7'])
  assert.equal(d.grafica.girados.filter(x=>x.unidos).length,3)
  assert.deepEqual(d.con384.entradas.filter(x=>x.W.length).map(x=>x.linea),['Ab2','Ab8','Ca7'])
  assert.deepEqual(d.sin384.entradas.filter(x=>x.W.length).map(x=>x.linea),['Ab2','Ab8'])
  assert.deepEqual(d.control.pruebas.map(x=>x.aciertos),[0,0,1,2,0,0,1,2])
  assert.deepEqual(d.paralelos.externos,[{linea:'Aa1',G:24+2*i,grupo:[8,451]}])
  assert.equal(d.aa1.hau.length,0)
  for(const e of d.aa1.evaluacion)assert.equal(e.grupos.filter(t=>t.ahi.length&&!t.doble).length,6)
  assert.equal(d.huri.candidatos.length,2)
  for(const x of d.huri.candidatos)assert(x.voces[0].distancia[0]>x.voces[0].distancia[1])
  assert.deepEqual(d.huri.pruebas.map(x=>x.aciertos),[0,0,3,5])
  assert.equal(d.maximo.signos,d.huri.sinPareja[0].signos)
  assert.equal(d.maximo.ambosTerminos,[4536,3756][i])
  assert.equal(d.marcos.todos.length,10)
  assert.equal(d.marcos.simples.length,6)
  assert.deepEqual(d.marcos.centrados.map(x=>x.linea),i?['Ba8','Ga5','Sb6']:['Br8','Gr5','Sa5'])
  assert.equal(d.marcos.honu.length,7)
  assert.equal(d.centros.lineas,40)
  for(const m of d.centros.matriz) {
    assert.deepEqual(m.ranking[0].orden,[2,1,20])
    assert(m.ranking[0].puntos>m.ranking[1].puntos)
    m.filas.forEach((fila,k)=>assert(fila.every((x,j)=>j===k||x.ventaja<fila[k].ventaja)))
  }
  assert.equal(d.ca14.puntuaciones.length,19)
  assert.deepEqual(d.ca14.puntuaciones.slice(0,2),[[18,9],[8,3]])
  for(const {ranking} of d.ca14.enmascarados){
    assert.equal(ranking[0].inicio,18)
    assert(ranking[0].visibles>ranking[1].visibles)
    assert.equal(ranking[0].visibles+ranking[0].ocultos,9)
  }
  assert.deepEqual(d.ca14.sobrantes,[[3,70]])
  assert.deepEqual(d.ca14.controles.filter(x=>x.margen===4).map(x=>x.aciertos),[20,2,0,0])
}
console.log('R165–R173 · Ca7, Ab2, controles orales y cola de Ca14 verificados')

// R159–R164. Solo la nueva comparación de signos y calendarios.
const hua = require('./mamari/controlesHua.js')
assert.deepEqual(hua,JSON.parse(read('mamari/controlesHua.json')))
for (const [idx,d] of hua.graficas.entries()){
  const seguidos=d.contactos.filter(v=>v.de===40)
  assert.equal(seguidos.length,4)
  assert.deepEqual(seguidos.filter(v=>v.conSiguiente).map(v=>v.linea),['Ca7'])
  assert.deepEqual(d.formula.vecinos,{'41':15+idx})
  assert.deepEqual(d.formula.resto,{'40':25+3*idx})
  assert.equal(d.formula.fuera.filter(v=>v.iz===41&&v.de===41).length,0)
  for (const t of d.pruebas) for (const u of t.comunes.filter(v=>v.cambia))
    assert.deepEqual([...new Set(u.casos.map(x=>x.linea[0]))].sort(),['P','Q'])
}
const calendariosHua=hua.calendarios
assert.equal(calendariosHua.externo.n,44)
assert.equal(calendariosHua.local.n,4)
assert.deepEqual(calendariosHua.externo.hueco,{aplicables:15,aciertos:14,otros:{aivaku:1}})
assert.equal(calendariosHua.sinMarquesas.hueco.aciertos,7)
assert.equal(calendariosHua.externo.trasM.aciertos,25)
assert.equal(calendariosHua.continuacion.fuera.siguiente.atua,14)
assert.equal(calendariosHua.continuacion.fuera.extremos.length,3)
assert.deepEqual(calendariosHua.continuacion.fuera.sextoKore,[])
console.log('R159–R164 · orientación, uniones y controles de Hua verificados')

// R157–R158. Reutilizar solo los emparejamientos ya publicados.
const cobertura = require('./docs/cobertura.js')
assert.deepEqual(cobertura, JSON.parse(read('docs/cobertura.json')))
for(const ed of cobertura.R157.resultados){
  assert.deepEqual(ed.resumen[3].ambas,['Aa1'])
  assert.deepEqual(ed.resumen[3].coincidencias,[])
  assert.deepEqual(ed.resumen[2].coincidencias,['Br7','Bv8','Aa8','Er6'])
  assert.equal(ed.resumen[1].ordenes.find(t=>t.id==='Aa1').acuerdo,false)
}
assert.deepEqual(cobertura.R158.map(e=>e.santiago.contexto[2]),[[40,74],[40,0]])
console.log('R157–R158 · cobertura de R054 y contraste de Gv4 verificados')

require('./mamari/cotejo.js')
const canto = require('./mamari/canto.json')
assert.equal(canto.rows.length,8)
assert.deepEqual(canto.all.filter(t=>t.hits===7),[{cutAfter:'IV',hits:7,errors:['II']}])
assert.equal(canto.omitOne.filter(t=>t.cutAfter.length===1).length,6)

// R063–R066. Comprobar que los resultados publicados se pueden regenerar.
for (const nombre of ['moldes','contexto592','restitucion','final300']) {
  const archivo = 'mamari/' + nombre
  const salida = require('node:child_process').execFileSync(process.execPath, [require.resolve('./' + archivo + '.js')])
  assert.deepStrictEqual(JSON.parse(salida), JSON.parse(read(archivo + '.json')), nombre)
}
console.log('R063–R066 reproducidos')

// R068 y R071 son cotejos documentales. El resto incluye resultados numéricos.
for (const nombre of ['figuras','paralelo464','marco180','rangoHP','cambio084','sufijo084','voz084','posicion084']) {
  const archivo = 'mamari/' + nombre
  const salida = require('node:child_process').execFileSync(process.execPath, [require.resolve('./' + archivo + '.js')])
  assert.deepStrictEqual(JSON.parse(salida), JSON.parse(read(archivo + '.json')), nombre)
}
console.log('R068–R077 · ocho resultados numéricos reproducidos')

// R078 y R080 son cotejos documentales. El resto incluye resultados numéricos.
for (const nombre of ['serie607','unidad062','periodo3','voz407','alternanciaCb4','kuaTu','contrasteCb2','toga064','prediceToga']) {
  const archivo = 'mamari/' + nombre
  const salida = require('node:child_process').execFileSync(process.execPath, [require.resolve('./' + archivo + '.js')])
  assert.deepStrictEqual(JSON.parse(salida), JSON.parse(read(archivo + '.json')), nombre)
}
console.log('R078–R088 · nueve resultados numéricos reproducidos')

// R089 fija el protocolo. El resto incluye resultados numéricos.
for (const nombre of ['marcos004','solos004','anclasBr6','controles004','simetria004','sentidosToga','inversaToga','vecinosAa8','serie059','orden059','doble004']) {
  const archivo = 'mamari/' + nombre
  const salida = require('node:child_process').execFileSync(process.execPath, [require.resolve('./' + archivo + '.js')])
  assert.deepStrictEqual(JSON.parse(salida), JSON.parse(read(archivo + '.json')), nombre)
}
console.log('R089–R100 · once resultados numéricos reproducidos')

// R101 es el plan y R110 contiene las fichas de reconstrucción.
for (const nombre of ['variantesFormula','limitesFormula','antes034','lexicoFormula','posicionFormula','busquedaFormula','retornoFormula','conjuntoFormula','verboFormula']) {
  const archivo = 'mamari/' + nombre
  const salida = require('node:child_process').execFileSync(process.execPath, [require.resolve('./' + archivo + '.js')])
  assert.deepStrictEqual(JSON.parse(salida), JSON.parse(read(archivo + '.json')), nombre)
}
console.log('R101–R111 · nueve resultados numéricos reproducidos')

// R112 fija el plan y R123 resume las conclusiones.
for (const nombre of ['avesVuelo','paresVuelo','marcoBr2','transferirVuelo','signosVuelo','anclasBv10','contrasteVuelo','repeticionVuelo','alasVuelo','lineasVuelo']) {
  const archivo = 'mamari/' + nombre
  const salida = require('node:child_process').execFileSync(process.execPath, [require.resolve('./' + archivo + '.js')])
  assert.deepStrictEqual(JSON.parse(salida), JSON.parse(read(archivo + '.json')), nombre)
}
console.log('R112–R123 · diez resultados numéricos reproducidos')

// R124 es el plan. R125 y R126 conservan la evidencia fotográfica.
for (const nombre of ['variantesAla','marcoRei','interiorAa8','controlRei','partesAa8','henua011','fueraTahua','limite011','kiTeHenua']) {
  const archivo = 'mamari/' + nombre
  const salida = require('node:child_process').execFileSync(process.execPath, [require.resolve('./' + archivo + '.js')], {maxBuffer: 16000000})
  assert.deepStrictEqual(JSON.parse(salida), JSON.parse(read(archivo + '.json')), nombre)
}
for (const [file,w,h] of [['Br2-G8',208,170],['Br2-G12',208,170],['Br2-G17',208,170],['Br2-G21',208,170],['Tahua-Ab1',665,185],['Tahua-Ab4',430,205]]) {
  const png = fs.readFileSync('mamari/'+file+'.png')
  assert.equal(png.readUInt32BE(16),w); assert.equal(png.readUInt32BE(20),h)
}
console.log('R124–R135 · nueve resultados numéricos reproducidos y seis recortes verificados')

// R136 fija los criterios de los contrastes posteriores.
for (const nombre of ["marcos011050","tasas011050","paresTahua","tres380","contraste050","maro050","pareja040050","ave040050","variantes050C","formasAC"]) {
  const archivo = 'mamari/' + nombre
  const salida = require('node:child_process').execFileSync(process.execPath, [require.resolve('./' + archivo + '.js')], {maxBuffer: 16000000})
  assert.deepStrictEqual(JSON.parse(salida), JSON.parse(read(archivo + '.json')), nombre)
}
console.log('R136–R146 · diez resultados numéricos reproducidos')

// R147–R156. Comprobar las fuentes conservadas y los cinco cálculos.
for (const [name,size,digest] of [
  [
    "Cb10-detalle.png",
    118787,
    "59016180eb5ea80f35c62e6baf0e7dd35be170e25c316236eadd8c0f83fe706b"
  ],
  [
    "Cb10.png",
    521632,
    "62f9ebc6a1ed258b080d9752ad26ebfd64ce29d05ddd49b1877c88a0a20d2adf"
  ],
  [
    "Cb12-detalle.png",
    115178,
    "2bff0a99994b7dee70f251f668b108488b8763ea8deb21a7f801a89dc1d7377d"
  ],
  [
    "Cb12.png",
    493339,
    "37f827d92253234686e3f70f23ad453160205a9d439c629aa7a3a9fa7b5eb823"
  ],
  [
    "Rongorongo_C-b_Mamari.jpg",
    829379,
    "25fce8ac16169bcd2a4713bc28ea12fcdd48ea0558375e56ee3af93ecea5725e"
  ],
  [
    "Rongorongo_N-b_Small_Vienna.jpg",
    25101,
    "ecfbac32c7282e2aa57319b0c280ebad240d314cdf4d2c768e84d6647007b68f"
  ],
  [
    "Rongorongo_N-b_Small_Vienna.png",
    325401,
    "13affbc9c3d141cc05eb02a8abd997951dbf5cb624f4e6fd93510485a6396de8"
  ]
]) {
  const bytes = fs.readFileSync('mamari/'+name)
  assert.equal(bytes.length,size,name)
  assert.equal(require('node:crypto').createHash('sha256').update(bytes).digest('hex'),digest,name)
}
for (const nombre of ["lineasCb","cruceCb","ordenCb","bloqueCa8","inicioAve"]) {
  const archivo = 'mamari/' + nombre
  const salida = require('node:child_process').execFileSync(process.execPath, [require.resolve('./' + archivo + '.js')])
  assert.deepStrictEqual(JSON.parse(salida), JSON.parse(read(archivo + '.json')), nombre)
}
console.log('R147–R156 · siete archivos gráficos verificados y cinco cálculos reproducidos')

// R228–R235. Verificar centros, descartes, recortes y ventanas orales.
for(const nombre of ['prueba430','contrastes430','keiti430']) {
  require('node:child_process').execFileSync(process.execPath,
    [require.resolve('./inventario/'+nombre+'.js'),'--verificar'],{maxBuffer:4000000})
}
for(const [n,sha] of Object.entries({
  430:'fbe227c3a5c7d4bccf99bf0b352797089990bdb8424cf34ad1031a1f0bbe8fb5',
  431:'4aec2007482d55cd63a32fc24e946134d003d910f5652c61c395640b3bb6571e',
  445:'d058bf0989b7dceabac4a125b39aca43b8cd4629848c4046d7977b6f01e19658',
  630:'66db263bc7e7327979592ae7b56c77ebefecdf73ad01664b4f26cc7c3ae36564',
  631:'62202fc420e87795b5bda1a3e75a9cc94592843079c67a2da7a1d137340ba55a'
})) {
  const png=fs.readFileSync('inventario/Tahua-'+n+'.png')
  assert.equal(require('node:crypto').createHash('sha256').update(png).digest('hex'),sha,n)
  assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20)],[360,166])
}
console.log('R228–R235 · Tres cálculos y cinco fotografías parciales de Tahua verificados')

// R236 comprueba recuentos y localizaciones. R237–R239 reconstruyen las 48 listas.
for(const script of ['./inventario/revisionKeiti.js','./mamari/rongoCa8.js']){
  require('node:child_process').execFileSync(process.execPath,[require.resolve(script),'--verificar'],{stdio:'inherit'})
}

// R241–R247. Verificar primero la cuenta que se usa en contraste600.
for(const script of ['./mamari/ave600.js','./mamari/contraste600.js','./mamari/tramos600.js']){
  require('node:child_process').execFileSync(process.execPath,[require.resolve(script),'--verificar'],{stdio:'inherit'})
}

// R248–R258. Las fuentes visuales se documentan aparte. Primero las entradas de los cálculos.
for(const script of ['fechas1886','pasajeSa6','posicionesNoches','desdeMotohi','terceroVI','fasesDe1886']){
  require('node:child_process').execFileSync(process.execPath,[require.resolve('./mamari/'+script+'.js'),'--verificar'],{stdio:'inherit'})
}
