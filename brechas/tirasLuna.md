# B845 · El cambio de lado de una tira en Mamari

31 de diciembre de 2026 · [Programa](tirasLuna.cjs) · [Grupos](ordenTiras.tsv) · [Recitado](ordenOral.tsv) · [Líneas](cuentasTiras.tsv) · [Contraste](controlTiras.tsv) · [Vecinos](vecinosKihikihi.tsv)

**La posición de la primera tira respecto de 040 cambia en el mismo sentido que la de *kihikihi* respecto de *marama*.** Se conserva la segunda tira junto a 050, pero cambia el nombre que precede a *henua*. La observación surgió de [las dos excepciones a la asociación local entre 003 y maro](lunasMaro.md).

| Lugar | Dos grupos RRC | Orden de las palabras seleccionadas |
|---|---|---|
| [Cb10 W27–29](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=24) | [3.40](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/C/Cv10-020.png) / [3.50](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/C/Cv10-021.png) | *manu · kihikihi · marama · maro · henua* |
| [Cb12 W13–16](https://www.kohaumotu.org/rongorongo_org/metoro/cb12.html) | [40.3](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/C/Cv12-013.png) / [3.50](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/C/Cv12-014.png) | *manu · marama · kihikihi · kihikihi · henua* |

Las cuatro transcripciones conservan el orden numérico de estos cuatro componentes. En los cuatro calcos RRC de confianza 5 se ve una tira con salientes a la izquierda o derecha de la luna, y otra a la izquierda de la figura siguiente. Antes de la luna RRC da 4.600 como grupo previo al par en ambas líneas. T da 4.600 en Cb10 y 4.400 en Cb12. La frase *manu rere* precede a las dos secuencias orales. No se ha establecido aquí que 050 sea *henua*.

En Cb12 W17, después de las dos menciones de *kihikihi*, aparece una persona con el *maro* amarrado a la cabeza. La posición gráfica siguiente es [670.3](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/C/Cv12-015.png), con confianza 4. El verbo allí es *here*. No hace falta desplazar la única mención próxima de *maro* hasta la luna para encontrar una figura con 003.

## Qué tan específico es el contraste

En las 83 líneas se buscan las tres posiciones posibles de 040 entre dos 003 antes de 050. En RRC salen cinco secuencias 3–40–3–50 (Ab3 y Ab5 dos veces cada una y Cb10 una vez), una 40–3–3–50 (Cb12) y ninguna 3–3–40–50. Para la búsqueda oral se retienen únicamente *manu*, *marama*, *kihikihi*, *maro* y *henua*. Se pide *manu* al inicio y *henua* al final en un máximo de cinco segmentos, con una mención de luna y dos de *kihikihi* o una de *kihikihi* y una de *maro* entre ambas. Solo aparecen los dos pasajes de Mamari. La búsqueda se diseñó con estos ejemplos ya vistos. La tabla oral incluye los segmentos completos en índices para revisar lo omitido.

[Barthel, p. 202](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=34) recoge las asociaciones de 3 con *maro* y de 30 con *kihikihi*. El control compara los códigos numéricos 003 y 030, incluidas sus variantes de letra. Hay 33 segmentos con *kihikihi* en 20 líneas. En RRC, 17 de las 20 presentan 003, siete presentan 030 y 19 al menos uno. Las clases pueden solaparse. Ca1 no contiene ninguno.

| Fuera de Cb10 y Cb12, entre las 18 líneas con *kihikihi* | T | D1 | D2 | RRC |
|---|---:|---:|---:|---:|
| Coinciden por separado las cantidades de 003 y *maro*, y de 030 y *kihikihi* | 4 | 4 | 4 | 4 |
| Coinciden las cantidades totales de ambas clases reunidas | 11 | 13 | 14 | 12 |

La segunda condición es matemáticamente más fácil de cumplir. Sirve para localizar líneas que se pueden estudiar y no para demostrar que los signos sean intercambiables. En RRC las ocho líneas con *kihikihi* de B y E pasan la segunda condición y solo dos pasan la primera. [Bv12](avesMaro.md) sí separa un 030 y seis 003 con una mención de *kihikihi* y seis de *maro*.

## Comprobación adversa

Aplicar el procedimiento de [B830](desdeMaro.md) a *kihikihi* deja solo dos posiciones recíprocas en D1 y tres en D2 de los 33 segmentos. En Ev3 W33 ambas dan 711, en Ev7 W16 D1 da 244 y D2 da 003. D2 añade Ev6 W28 con 004. Ninguna posición recíproca asigna 003 a *kihikihi* en ambas matrices. Este método invierte el orden de los grupos en el verso de Keiti y mantiene el orden interno. Conviene medir el efecto de esa decisión.

El contraste permite investigar que Metoro usara más de una descripción de las tiras. No demuestra dos lecturas antiguas de 003.

Reproducir con `node brechas/tirasLuna.cjs cotejo --verificar`.
