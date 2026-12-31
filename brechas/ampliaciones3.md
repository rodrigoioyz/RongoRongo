# B831 · Qué pasajes sobreviven al admitir inserciones como las de Hv11

31 de diciembre de 2026 · [Programa](ampliaciones3.cjs) · [Caminos completos](ampliaciones3.tsv) · [Por límite](limitesAmpliacion3.tsv) · [Extremos de H y R](extremosH.md)

La secuencia ampliada de H sugiere un control más abierto que [B821](tercera003.md). Se admite cualquier inicio en 074, incluso dentro de un grupo y sin exigir un cuerpo. Se busca, en orden, un 050, otro componente legible X y un 003 que termine grupo. Se admiten **hasta ocho componentes adicionales en total** entre 074 y 050 o entre 050 y X, sin saltar un campo dudoso ni cambiar de línea. Se anotan también los resultados a dos y cuatro inserciones. Se trata de una búsqueda de variantes posibles, no de un cambio de la predicción.

| Lugar | Qué recupera la búsqueda | Por qué se conserva o descarta |
|---|---|---|
| Bb3 y Rv5 en RRC | Cero inserciones | Las dos semillas |
| Hv11 en RRC | Dos inserciones | La misma ocurrencia admite dos elecciones del centro. El primer 050 está en un fragmento y el otro dentro del grupo final |
| Ab3 en T, D1 y D2 | Una inserción en el tramo corto y siete en el largo | La presencia de 074 depende del desglose editorial, el cuerpo es otro y el 050 no es aislado en esas matrices |

En RRC solo se obtienen tres pares de extremos, ya desde el límite de dos. El umbral ocho no añade otro lugar. La secuencia de H se interrumpe en T por 3x? y en D1 y D2 por la falta de un final legible en las matrices. Se conserva por separado la evidencia de [Schürr](extremosH.md). En R el problema en las tres matrices es la figura dudosa tras 050.

## La pista que aporta Tahua

T tiene en Ab3#43–45 `740.074hx – 448.050t – 736.003a`. En la [transcripción publicada de Barthel, Ab3, e índice de 745](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf), el texto extraído da **V745 – 448 – 50t – 736.3**. El índice también registra V745 en Ab3. Hay un 050 separado en esa edición, pero no se identifica antes de él el compuesto pedido. La descomposición de V745 por sí sola no lleva a 206.074.

En RRC se puede delimitar el lugar por la repetición de [Av3-043](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/A/Av3-043.png) y [Av3-047](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/A/Av3-047.png), con [Av3-044](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/A/Av3-044.png), [Av3-045](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/A/Av3-045.png) y [Av3-046](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/A/Av3-046.png) en medio y [Av3-048](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/A/Av3-048.png) después. El grupo anterior al que contiene 050 se analiza como 381.10 y el de 050 como 290.670.50. No se trasladan componentes de una edición a otra para completar la cadena. El segundo extremo de la búsqueda larga cae en el grupo 447f.050t.044b.003a de T, todavía más lejos.

**Decisión.** A muestra por qué hace falta registrar el análisis de cada catálogo. H sigue siendo un paralelo ampliado. Ninguna de las dos piezas permite abrir una prueba nueva de la predicción de [B810](derecha003.md).

Reproducir con `node brechas/ampliaciones3.cjs cotejo --verificar`.
