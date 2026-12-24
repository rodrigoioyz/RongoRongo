# R258 · ¿Basta el cuarto menguante para reconocer a Mutu?

24 de diciembre de 2026 · [Programa](fasesDe1886.js) · [Las doce lunaciones](fasesDe1886.json) · [La página de Thomson](fechas1886.md)

**La tercera luna puede resultar de dos operaciones distintas.** Contar una noche para el ave desplaza un lugar la correspondencia. Acortar en un día la distancia entre los hitos de luna llena y luna nueva hace lo mismo al contar hacia atrás. Antes de utilizar una fase para elegir la posición de Mutu hay que saber qué convención se está aplicando.

## Qué dicen las fuentes sobre el cuarto menguante

Thomson sitúa el cuarto menguante en Orongo, el 18 de diciembre, ocho días después del plenilunio que señala el día 10. Los programas de [séptimo](https://aprendoenlinea.mineduc.gob.cl/sites/default/files/adjuntos/recursos/2025-01/rapa%20nui_programa.pdf#page=122), [primero](https://aprendoenlinea.mineduc.gob.cl/sites/default/files/newtenberg/614/articles-241991_programa.pdf#page=81) y [cuarto](https://aprendoenlinea.mineduc.gob.cl/sites/default/files/newtenberg/614/articles-287660_recurso_pdf.pdf#page=132) llaman Matua al cuarto menguante, después de enumerar cinco Kokore y situar Tapume en la sexta noche posterior a Omotohi. Si Matua sigue inmediatamente a Tapume, el cuarto corresponde a +7. Esa continuidad es una hipótesis, no una fecha en la guía.

## Control con todo el año de la visita

Se tomaron los doce plenilunios de 1886 y para cada uno el cuarto menguante y la conjunción siguientes de las [efemérides de Espenak, NASA](https://eclipse.gsfc.nasa.gov/phase/phases1801.html). Para estudiar cuánto depende el resultado de la hora a la que se cambia de día, se agruparon los instantes en intervalos de 24 horas con tres cortes fijos en tiempo solar medio local. Las 18 h son solo una prueba de sensibilidad. No se calcularon puestas de sol ni se atribuye a Rapa Nui ninguno de estos cortes.

| Cambio de día | 14 días de llena a nueva | 15 días | 16 días | A la vez 15 hasta nueva y 7 hasta cuarto |
|---|---:|---:|---:|---:|
| Medianoche | 5 | 5 | 2 | 2 |
| Mediodía | 2 | 7 | 3 | 2 |
| 18 h | 4 | 7 | 1 | 4 |

Cada fila usa los mismos doce ciclos. Son frecuencias de un año concreto y no estimaciones de la probabilidad de cada lectura. Para diciembre los tres cortes dan **14** entre las dos fases. La tabla impresa, con los días 10 y 25, da **15**. La diferencia entre una noche designada por un nombre y el día que contiene el instante de la fase tiene consecuencias medibles.

## Dos maneras de llegar al tercer arco

Si se exige que Mutu caiga tres noches antes de la nueva y se mantienen ocho noches antes de VII, la posición del creciente es el intervalo entre fases menos 3, menos 8, menos una noche si 600 cuenta.

| De llena a nueva | Mutu después de la llena | Sin noche del ave | Con noche del ave |
|---|---:|---:|---:|
| 14 | 11 | **3** | 2 |
| 15 | 12 | 4 | **3** |
| 16 | 13 | 5 | 4 |

Solo la fila de 15 satisface simultáneamente las dos distancias nominales de [R254](desdeMotohi.md) y [R250](intervalosEscolares.md). Las demás muestran el riesgo de sustituir nombres por instantes astronómicos. No son nuevos calendarios completos. Obtener un tercer creciente con el intervalo real de diciembre y cinco noches no refuta las listas. Usarlo para probar una sexta noche sería circular si antes se eligiera el intervalo de quince para hacerlo encajar.

Ejecutar `node mamari/fasesDe1886.js --verificar`. Los 36 instantes están en el programa, en UT, en orden de luna llena, cuarto menguante y luna nueva. La referencia a 1886 controla el método y no fecha la inscripción.
