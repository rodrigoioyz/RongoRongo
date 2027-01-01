# B1020–B1029 · Las tiras de la línea 3 en Santiago y San Petersburgo

1 de enero de 2027 · [Serie anterior](guia84.md) · [Punto de partida B1019](tiraExterna84.md) · [Protocolo anterior a los recuentos](https://github.com/rodrigoioyz/RongoRongo/commit/6411cec0855bfba1599b98c77c01f88889447b1d)

**La posición de 003 puede variar aunque se conserve la cantidad local.** En un pasaje RRC de 17 componentes, las tres piezas tienen seis tiras. En H y Q una tira queda a cada lado de 095 y en P las dos quedan al mismo lado. En el pasaje posterior, Q conserva una tira más que H hasta el límite 099–007. Son fenómenos distintos. El primero se puede describir contando posiciones. El segundo sigue sin una causa determinada.

| Qué se comparó | Resultado | Dónde comprobarlo |
|---|---|---|
| ¿Se deja de marcar después de dos o tres repeticiones? | H y Q mantienen nueve grupos marcados seguidos. Solo difieren en 670 entre ocho posiciones precedidas por dos o más marcas comunes. Todas proceden de las mismas líneas. | [B1021–B1023, con 12 calcos](series85.md) |
| ¿Cambia la cantidad o solo la unión? | En 30 espacios informativos, 24 coinciden, cuatro cambian de unión y dos contiguos cambian de cantidad. | [B1024](intervalos85.md) |
| ¿Se intercambia 003 con repetir la figura o la pareja precedente? | Ningún intercambio entre piezas con dos vecinos iguales a cada lado. | [B1025](intervalos85.md) |
| ¿Se compensan los dos cambios cercanos? | Las cuentas 1 y 1 pasan a 0 y 2. Único caso entre 46 marcos con cuatro componentes por lado. | [B1026, con 10 calcos](balance85.md) |
| ¿Cuánto dura la coincidencia? | Nueve más dos marcas en las tres versiones. Luego tres en H, tres en P y cuatro en Q. P incluye un compuesto incierto. | [B1027–B1028](tramos85.md) |
| ¿Continúa el pasaje después de 099–007? | En H cambia la línea, en P y Q no. Las tres retoman la misma base numérica. | [B1029](#b1029--el-cambio-de-línea) |

Las comparaciones no descifran una palabra en rapanui. En particular no distinguen una marca de lista de un signo legible, ni una abreviación voluntaria de una adición, desgaste o error del calco. A, B, C y E quedan fuera de los recuentos. No se usaron recitados ni los apéndices de acceso restringido de 2025.

## B1029 · El cambio de línea

El protocolo principal corta en cada fin de línea. Esto deja 670 de Hr3 sin cuatro componentes de contexto posterior. Como comprobación adicional se permitió **un solo salto de línea consecutiva en la misma cara**, solo en H, P y Q y solo de un último registro legible al primer registro legible con número 001 de la siguiente. Ninguna coincidencia se completó a mano. La unión sigue el orden numérico de catálogo. No garantiza que la superficie esté intacta.

| RRC en H/P/Q, cuatro componentes por lado | Bordes habilitados | Marcos compartidos | Con 003 en algún testigo | Con distinto número de tiras | Diferencias que cruzan línea |
|---|---:|---:|---:|---:|---:|
| Solo interior de línea | 0 | 532 | 28 | 2 | 0 |
| También un salto contiguo | 40 | 588 | 29 | 3 | 1 |

El único desacuerdo que incluye un salto es el ya conocido `600 381 010 670 [vacío / 003] 099 007 600 010`, con las demás tiras ocultas. El salto ocurre **después de 007**, dos grupos después de 670. Esta comparación incorpora el comienzo de Hr4 y sostiene la identificación del contexto. No aporta otra réplica del desacuerdo.

| Primer grupo después de 007 | H · Hr4-001 | P · Pr3-044 | Q · Qr3-041 |
|---|---|---|---|
| RRC | ![Hr4-001](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/H/Hr4-001.png) | ![Pr3-044](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/P/Pr3-044.png) | ![Qr3-041](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/Q/Qr3-041.png) |
| Identificación | 600.010 | 600.010 | 600.010 |
| T | 605s | 605bs | 605 |

RRC da confianza 4 a los tres. También propone 755 y 006.074 después de ellos en las tres copias, pero en Qr3-042 y 043 la confianza baja a 1 y 2. T y ambas matrices dejan de ofrecer en Q el mismo contexto legible después de 605. La conclusión se detiene en la primera figura posterior.

No hay medidas del espacio de escritura en estos recortes. [Davletshin, 2017, p. 71](https://thepolynesiansociety.org/jps/index.php/JPS/article/download/249/226) explicó que para H usó fotografías de un molde conservado en Rapa Nui. En esta revisión no se localizó una fotografía pública del original de H que permitiera distinguir aquí una línea muy fina de una grieta o medir el espacio hasta el borde. Se necesita una imagen continua de Hr3-047 a 052 y su borde, con escala e iluminación rasante desde más de una dirección. El signo dudoso no debe restaurarse a partir de Q.

[Programa de límites](limite85.cjs) · [Recuentos](limite85.tsv) · [Todos los cruces](cruces85.tsv) · [Continuación por edición](continuacion85.tsv)

## Cómo reproducir la serie

Se utilizaron las tres entradas públicas del proyecto en una carpeta local denominada `cotejo`, sin redistribuir los corpus. Las figuras enlazan con la [revisión de los calcos RRC](https://github.com/gpblaney/rongorongo/tree/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25). Las tres versiones de una línea son objetos emparentados. Las transcripciones de los mismos objetos no cuentan como testigos físicos nuevos.

- [corpus_transliterations.json](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/corpus_transliterations.json) contiene RRC. RRCn elimina las letras de variante.
- [tablets.json](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json) e [I.csv](https://github.com/jgregoriods/santiago-staff/blob/ac2f977e5a2216f9dcff2699b19578f9e9ac85fc/data/I.csv) alimentan T. Para las búsquedas se usan las bases numéricas de T y se señalan las formas originales pertinentes en las tablas. Se respetan las barras anotadas en T.
- [D1 y D2](../segmentacion/matrices.cjs) se leen desde el proyecto. Los cargadores verifican la integridad de las fuentes. Los componentes no legibles cortan los tramos de comparación. Los recuentos amplios de B1027 conservan las casillas desconocidas como tales.

Desde la raíz del repositorio con Node.js 24, los siguientes comandos recalculan y comparan las 18 tablas con las versiones registradas.

```sh
node brechas/marcas85.cjs cotejo --verificar
node brechas/intervalos85.cjs cotejo --verificar
node brechas/balance85.cjs cotejo --verificar
node brechas/tramos85.cjs cotejo --verificar
node brechas/limite85.cjs cotejo --verificar
```

El [protocolo B1020](plan85.md) precede a los contrastes B1021–B1025. B1026–B1029 son análisis exploratorios motivados por los resultados. Los márgenes de distinto tamaño se solapan y las filas de control no se acumulan. Para proponer abreviación por repetición sigue faltando una familia independiente con una posición comparable después de dos o más marcas.
