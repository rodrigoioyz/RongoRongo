# B919 · ¿Qué palabra se puede anticipar a partir de las piernas?

[Programa](vozMoko.cjs) · [42 grupos con voz](vozMoko.tsv) · [Todos los W pertinentes](mencionesMoko.tsv) · [Márgenes y piezas](coberturaMoko.tsv)

De las 89 fichas, 42 caen en las 83 líneas con voz (38 de la familia 760 de RRC y cuatro de la familia 6.200.6). Se buscaron 34 W con *moko* como palabra completa y tres con *rima i ruga* o *rima ki ruga*. Se separan las cinco expresiones con *tau moko* y las dos con *tagata moko* de los 27 casos restantes. En cada línea el algoritmo solo recibe posiciones. Maximiza parejas y minimiza distancia con orden y uso único, sin emplear la clase de dibujo ni la identidad de la palabra. Ningún empate afecta los recuentos a dos W.

| Piernas | Grupos | *moko* sin los dos compuestos | *tau moko* | *tagata moko* | *rima i/ki ruga* | Sin pareja |
|---|---:|---:|---:|---:|---:|---:|
| Hacia fuera, X | 31 | 22 | 3 | 2 | 0 | 4 |
| Hacia dentro, J | 5 | 0 | 0 | 0 | 2 | 3 |
| Sin decidir, U | 6 | 2 | 1 | 0 | 0 | 3 |

**Las 27 parejas con *moko* de la primera fila no son 27 lagartos identificados.** Todas las 22 apariciones de la columna principal proceden de Mamari. En C hay 22/22 X con *moko*, 2/2 J con la descripción explícita de manos en alto y dos U con *moko*. Tras retirar Ca10–Ca12 siguen 13/13 X en C. Al retirar C completa quedan nueve X, tres asociados a *tau moko*, dos a *tagata moko*, cuatro sin pareja y ninguno al resto de usos de *moko*. Los tres J fuera de C no recuperan *rima i/ki ruga*. La transferencia léxica es limitada.

## Sensibilidad de X

| Radio en W | Cualquier *moko* entre 31 X | Excluidos los dos compuestos |
|---|---:|---:|
| 0 | 12 | 11 |
| 1 | 22 | 17 |
| 2 | 27 | 22 |
| 3 | 28 | 23 |

Los dos X de Ev3 [![Ev3-038](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/E/Ev3-038.png)](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/E/Ev3-038.png) [![Ev3-035](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/E/Ev3-035.png)](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/E/Ev3-035.png) coinciden con expresiones de *tagata moko*. Los dos de Aa8 [![Ar8-050](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/A/Ar8-050.png)](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/A/Ar8-050.png) [![Ar8-051](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/A/Ar8-051.png)](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/A/Ar8-051.png) caen junto a *tau moko*. Los cuatro tienen lazos en la cabeza y piernas abiertas. La silueta admite contextos con referentes diferentes.

El resultado es condicional a un conjunto de candidatos delimitado por los códigos RRC. Entre las ausencias quedan *moko* en Aa6, Ab6 y Er9, *tau moko* en Ab8 y la expresión de Ca3 para una mano elevada. En [B904](marcoKahi.md) ya se documentó esta última en una figura fuera de la muestra. Los controles posteriores no se incorporan retroactivamente al resultado de dos W.
