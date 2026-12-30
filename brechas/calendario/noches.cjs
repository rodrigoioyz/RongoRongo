'use strict';
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

// S1 es un CSV rectangular sin comillas. Ante otra codificación, detenerse.
const origen = process.argv.find(s => s.startsWith('--datos='))?.slice(8)
  || path.join(__dirname, '../../mamari/journal.pone.0353287.s002.csv');
const csv = fs.readFileSync(origen, 'utf8').replace(/^\uFEFF/, '').trimEnd();
assert(!csv.includes('"'));
const [campos, ...filas] = csv.split(/\r?\n/).map(s => s.split(','));
assert(filas.every(f => f.length === campos.length));
const listas = ['RPN1', 'RPN2', 'RPN3', 'RPN4'].map(c => {
  const i = campos.indexOf(c);
  assert(i >= 0);
  const nombres = filas.map(f => f[i]);
  const llenos = nombres.filter(Boolean);
  assert.deepEqual(nombres.slice(0,llenos.length),llenos);
  return llenos;
});
assert.deepEqual(listas.map(l => l.length), [29, 30, 29, 29]);
const girar = (a, k) => a.slice(k).concat(a.slice(0, k));

// Longitud de la supersecuencia común más corta para dos secuencias lineales.
// Si coinciden los primeros nombres se avanza en ambas. Si difieren,
// hay que consumir al menos uno y se retiene la alternativa más corta.
function minimo(a, b) {
  const d = Array.from({length:b.length+1}, (_,j) => j);
  for (let i=1; i<=a.length; i++) {
    let anterior = d[0];
    d[0] = i;
    for (let j=1; j<=b.length; j++) {
      const arriba = d[j];
      d[j] = 1 + (a[i-1] === b[j-1] ? anterior : Math.min(arriba, d[j-1]));
      anterior = arriba;
    }
  }
  return d[b.length];
}
// Cortar antes del primer elemento de a deja como únicas opciones
// las rotaciones de b. No se presupone ningún límite entre tramos.
function circular(a, b) {
  return Math.min(...b.map((_, k) => minimo(a, girar(b, k))));
}
function contiene(plantilla, lista) {
  return lista.some((_, k) => {
    const r = girar(lista, k);
    let i=0;
    for (const valor of plantilla) if (r[i] === valor) i++;
    return i === lista.length;
  });
}
assert.equal(circular(['a','b','c'], ['b','c','a']), 3);
assert.equal(circular(['a','b','c'], ['a','c','b']), 4);
assert.equal(circular(['a','a'], ['a','a','a']), 3);
const salida = [['listas','minimo_circular','filas_que_al_quitar_una_permiten_30']];
const [uno,dos,tres] = listas;
for (let i=0; i<listas.length; i++) for (let j=i+1; j<listas.length; j++) {
  const a = listas[i], b = listas[j];
  const n = circular(a,b);
  assert.equal(n, circular(b,a));
  salida.push(['RPN'+(i+1)+'+RPN'+(j+1), n, '—']);
}

// Para los primeros tres, cota inferior por pares y superior constructiva.
// RPN2 empieza con tireo/tireo, firo y termina con mutu.
// Probar todas las inserciones de un nombre observado, también duplicados.
const todas = [uno,dos,tres];
const cota = Math.max(circular(uno,dos), circular(uno,tres), circular(dos,tres));
const testigos = new Set();
for (let i=0; i<dos.length; i++) for (const v of new Set(todas.flat())) {
  const candidato = [...dos.slice(0,i),v,...dos.slice(i)];
  if (todas.every(l => contiene(candidato,l))) testigos.add(candidato.join(' '));
}
assert.equal(cota, dos.length+1);
assert.equal(testigos.size, 1);
const testigo = [...testigos][0].split(' ');
assert.equal(testigo.length,cota);
assert.deepEqual(testigo,[...dos.slice(0,4),'firo',...dos.slice(4)]);

// Sensibilidad exhaustiva a la supresión de una sola celda en las tres listas.
// Si se acorta RPN2, RPN3 con 29 nombres solo admite una inserción.
// Si RPN2 conserva sus 30, la única plantilla posible es su propio ciclo.
const soluciones = [];
for (let i=0; i<todas.length; i++) for (let j=0; j<todas[i].length; j++) {
  const variantes = todas.map((l,k) => k===i ? l.filter((_,p) => p!==j) : l);
  const cabe = a => variantes.every(l => contiene(a,l));
  let ok = cabe(dos);
  if (i===1 && !ok) {
    for (let p=0; p<tres.length && !ok; p++) for (const nombre of new Set(variantes.flat())) {
      if (cabe([...tres.slice(0,p),nombre,...tres.slice(p)])) { ok=true; break; }
    }
  }
  if (ok) soluciones.push('RPN'+(i+1)+'/'+(j+1)+'/'+todas[i][j]);
}
salida.push(['RPN1+RPN2+RPN3',cota,soluciones.join(' | ')]);
const archivo = path.join(__dirname,'minimos.tsv');
const tsv = salida.map(f => f.join('\t')).join('\n')+'\n';
if (process.argv.includes('--verificar')) {
  assert.equal(fs.readFileSync(archivo,'utf8').replace(/\r\n/g,'\n'), tsv);
} else fs.writeFileSync(archivo, tsv);
console.log(tsv+'Plantilla mínima de RPN1–3 (inicio convencional de RPN2)\n'+testigo.join(' '));
