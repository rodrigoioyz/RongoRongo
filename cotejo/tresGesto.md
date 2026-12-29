# B538 · El segundo *rima* de Bv2 cambia la prueba

29 de diciembre de 2026 · [Primer recuento B535](rimaGesto.md) · [Programa](tresGesto.js) · [Todas las ventanas](tresGesto.json)

**La cobertura aparente de tres casos de tres a distancia dos no equivale a tres lecturas.** Se examinó el entorno de cada expresión manteniendo el orden. Una referencia cae sobre el dibujo de una mano, otra admite una figura con la mano extendida y la tercera tiene dos menciones de *rima* que compiten por un mismo grupo.

## Cómo se eligieron los límites

En las 83 líneas se buscaron los pares de referencias de cada fila, sin exigir 006 ni las formas 4 y 6 en el filtro. La selección de los intervalos se hizo viendo los pasajes. En Bv2 el diagnóstico es anterior al límite izquierdo y por tanto menos firme.

| Lugar | Límites gráficos y distancia en grupos | Términos de referencia y distancia en segmentos | Ventanas gráficas / orales D1 y D2 |
|---|---|---|---|
| Br8 | 009 y 008 a tres | *ragi* y *raa* a tres | 2/1 y 2/1 |
| Bv2 | 280 y 002 a dos | *honu* e *inoino* a tres | 2/1 y 2/1 |
| Cb7 | 760 y 003 a tres o cuatro según la agrupación | *moko* y *kihikihi* a tres | 1/2 y 3/2 |

En Br8 y Bv2 el cruce por línea es único. En Cb7 se añade Cb10 en D2. Ese segundo cruce obliga a distinguir el pasaje por su posición y las repeticiones anteriores.

- **Br8 W39.** Entre W38 y W41, los grupos G37–38 son 069.006 y 133.042 en D1. Con un paso por grupo la mención de mano cae sobre 069.006. Aquí se reconoce la pieza 006 y no el cuerpo de 386. La frase empieza por *eko*.
- **Cb7 W27.** La [tercera repetición de Mamari](../mamari/lecturaCb.md#cb7) alinea 760 con *moko*. En D1 el 003 de *kihikihi* está unido a 296 y en D2 se agrupa con 086. En ambas ediciones la secuencia de componentes 275 – 296 – 003 es compatible con que *rima* aluda a la mano de 296. Es una asociación plausible, condicionada por la segmentación.
- **Bv2 W29.** La mención de tortuga en W30 y la de *inoino* en W33 acercan 380.280 y 380.002 a esos dos extremos. Inmediatamente antes de 380.280 hay 380.007. Dentro del grupo con 280 también está 380. La figura 326 de G21 en D1 o G22 en D2 queda cuatro grupos antes del que contiene 380.007. La posible referencia a ella compite con W27, otra mención de la mano, antes de *Rei*. No se adjudica W29 a 326 por proximidad.

[Recitado de Aruku Kurenga, Br8 y Bv2](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=7) · [Mamari, Cb7](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=23).

El contraste de [Er5](keitiGesto.md) sigue siendo valioso para distinguir la mención de la mano de la del verbo. Estos tres pasajes impiden establecer una equivalencia literal de A.5 con *rima*. Conviene distinguir un detalle que incita a describir la figura de un componente que obliga a pronunciar una palabra.

Repetir con `node cotejo/tresGesto.js --verificar`.
