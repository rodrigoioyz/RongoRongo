# R248–R249 · Las noches de diciembre de 1886

24 de diciembre de 2026 · [Protocolo](https://github.com/rodrigoioyz/RongoRongo/blob/92979d21c5558338958780f2137e2bc53e733543/mamari/planMauriMutu.md) · [Programa](fechas1886.js) · [Datos y diferencias](fechas1886.json)

**Hay una referencia fechada para los dos nombres.** En el ejemplar de Thomson conservado por Cornell, *Mauri nui* corresponde al 20 de diciembre y *Omutu* al 22. La noche que Thomson rotula luna nueva es el 25. Estos intervalos permiten formular una prueba desde el final de la serie. La identificación de un surco concreto sigue pendiente.

## R248 · Qué dice la página impresa

Se cotejó visualmente la [página 546, imagen 207 de 219](https://archive.org/details/cu31924105726222/page/546/mode/1up) de W. J. Thomson con [la transcripción de la Comisión](https://kohaumotu.org/rongorongo_org/thomson/546.html) y la [versión digital de Sacred Texts](https://sacred-texts.com/book/te-pito-te-henua-or-easter-island/language-vocabulary). El catálogo del [Smithsonian](https://hdl.handle.net/10088/29921) registra el año del informe, 1889. Se mantiene en la bibliografía la fecha de publicación del ejemplar de Cornell, 1891. Los tres accesos representan un solo testimonio.

| Diciembre de 1886 | Rótulo de la columna derecha | Días hasta el 25 |
|---|---|---:|
| 18 | Orongo | 7 |
| 19 | Orongo taane | 6 |
| **20** | **Mauri nui** | **5** |
| 21 | Marui Kero | 4 |
| **22** | **Omutu** | **3** |
| 23 | Tueo | 2 |
| 24 | Oata | 1 |
| 25 | Oari | 0 |
| 26 | Kokore tahi | −1 |

Dos diferencias de edición importan. El ejemplar impreso escribe *Marui Kero* el día 21. La Comisión presenta *Mauri Kero*. Para el día 18, el impreso indica el cuarto menguante, mientras que la versión de Sacred Texts dice primer cuarto. Se toma el impreso como referencia y se conservan *Tueo* y *Oari*. No se sustituye este último por Hiro.

[Cooke (1899, p. 691)](https://kohaumotu.org/rongorongo_org/cooke/691.html) sitúa la llegada del *Mohican* a Hanga Roa el 18 de diciembre. La tabla comienza el 27 de noviembre, antes de la llegada. Los días 20 y 22 sí caen durante la visita. Nada en la tabla establece que se anotara cada uno observando la Luna esa noche. [Horley (2011)](https://doi.org/10.4000/jso.6314) ya señaló el problema de interpretar la lista como diario de observación. Es también el antecedente de RPN1. No se contabiliza como una nueva lista independiente.

## R249 · Qué confirma la astronomía

Se compararon las cuatro fases que Thomson rotula en diciembre con las [efemérides de Fred Espenak, NASA, 1886](https://eclipse.gsfc.nasa.gov/phase/phases1801.html). Se usó la longitud publicada por Cooke, 109°26′ O. El tiempo solar medio local se aproxima restando 7 h 17 min 44 s a UT. Se muestra hasta el minuto, sin aplicar un huso horario moderno. La diferencia compara fechas, no la duración entre dos observaciones.

| Fase | Día de Thomson | Instante UT, diciembre | Hora solar media local aproximada | Día impreso menos día local |
|---|---:|---|---|---:|
| Cuarto creciente | 3 | 3, 14:25 | 3, 07:07 | 0 |
| Luna llena | 10 | 11, 09:30 | 11, 02:12 | −1 |
| Cuarto menguante | 18 | 18, 06:39 | 17, 23:21 | +1 |
| Luna nueva | 25 | 25, 09:55 | 25, 02:37 | 0 |

La conjunción ocurrió en la madrugada local del 25. La luna llena y el cuarto menguante ocurren cerca de un cambio de fecha. Una noche puede describirse por el día que la inicia o el que la termina. No se corrige automáticamente el calendario un día en una sola dirección. Tampoco se confunde la conjunción con la observación del primer hilo de luz.

**Alcance.** Las efemérides verifican una fecha de fase. Los nombres y su distancia de cinco y tres días hasta Oari proceden de Thomson. No consta que la tablilla describa esa lunación. Ninguna efeméride señala cuál de los cinco 040 de Ca8 corresponde al 20 o al 22. Hace falta un vínculo material con el final del tramo.

Desde la raíz, ejecutar `node mamari/fechas1886.js --verificar`. Las entradas son la transcripción manual de las fechas relevantes, las cuatro efemérides y la longitud. El programa comprueba la conversión y los intervalos. No infiere lecturas a partir de los nombres.
