# B760 · El pez de I 11 tiene otro vecino recurrente

31 de diciembre de 2026 · [Censo de 205](entorno205H11.tsv) · [Tres capas](pares205H11.tsv) · [Dibujos](dibujos205H11.tsv) · [Programa](entorno205H11.cjs) · [Balance de H11](serieH11.md)

**El segundo 009x del Bastón pertenece a un pasaje distinto del de H11.** En I 11 hay dos secuencias de campos con 205 seguido de 700. Solo una termina en 066.009x. La otra termina en 670. En I 13:2–3 el orden respecto de 009x cambia y no hay un 205 en esa posición.

## Qué identificó Barthel y qué se comprueba aquí

[Barthel, 1958, p. 289, notas 7 y 9](https://kohaumotu.org/Rongorongo/Barthel/Barthel_259-291.pdf#page=31) ya reúne los dos pasajes de I 11. Propuso un contexto sacrificial y una referencia a Tu. Se comprueba aquí la distribución del par en todo el registro con letras y en las matrices numéricas, sin dar por traducido el pasaje. Se usa la grafía de [I.csv](https://github.com/jgregoriods/santiago-staff/blob/ac2f977e5a2216f9dcff2699b19578f9e9ac85fc/data/I.csv). El [impreso, p. 73](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=83) da 506b en el primer caso.

| Lugar | Entorno de cuatro campos | Dibujos en orden |
|---|---|---|
| I 11:7–10 | 506 – **205s – 700.076** – 066.009x | [Ia1-007](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/I/Ia1-007.png) · [Ia1-008](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/I/Ia1-008.png) · [Ia1-009](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/I/Ia1-009.png) · [Ia1-010](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/I/Ia1-010.png) |
| I 11:44–47 | 500 – **205.076 – 700f.010** – 670 | [Ia1-045](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/I/Ia1-045.png) · [Ia1-046](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/I/Ia1-046.png) · [Ia1-047](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/I/Ia1-047.png) · [Ia1-048](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/I/Ia1-048.png) |

El componente 076 aparece en el campo del pez en la primera serie y en el del 205 en la segunda. También difieren el primer campo y los trazos de 700. Por eso el contraste no aísla una sustitución simple entre 066.009x y 670.

## Oportunidades de refutación

El censo bruto devuelve 75 campos con el número 205, incluidos los de lectura dudosa. Se distingue que el pez esté en el mismo campo o en el siguiente. No se saltan posiciones.

- En las tres capas, los únicos pares de campos legibles con 205 en uno y 700 en el siguiente son esos dos de I 11. En D2 la línea se llama Ia1. Se trata de dos lugares en una sola pieza.
- En **Er5:15** el registro con letras da 205s? antes de 700 – 700 – 005. El impreso cita esa serie en la nota 12 de la [p. 288](https://kohaumotu.org/Rongorongo/Barthel/Barthel_259-291.pdf#page=30). Si se acepta el signo dudoso aparece otro par, de nuevo sin 009x.
- En **Hv2:22** se registra 205.700.061 dentro de un único campo. La nota 13 de la p. 289 cita 200.700.61. No se usa esa discrepancia para crear un tercer par de campos.
- El tercer 205 de I 11, en el campo 76, precede a una lectura incompleta. Véanse [Ia1-076](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/I/Ia1-076.png) y [Ia1-077](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/I/Ia1-077.png). No se imputa un 700 a la laguna ni se presenta la ausencia como segura.

**Consecuencia para H11.** En I 11 el pez tiene un vecino recurrente a la izquierda incluso cuando falta 009x a la derecha. En I 13 el compuesto de H11 está a la izquierda del pez. No se puede decidir que los dos segmentos cuenten el mismo acontecimiento. Tampoco se puede asignar a 205 la función de matador por simple proximidad. El sentido de la glosa y la identificación del dibujo siguen siendo resultados separados.

Para reproducir la prueba ejecutar `node brechas/entorno205H11.cjs cotejo --verificar` con las entradas de [B755](censoH11.md). En el censo bruto «vecino» solo indica el número observado a la derecha. Hay que consultar también el estado de ambos campos. En la tabla de capas «final» es el campo que sigue a «derecha».
