# B841 · Cambiar únicamente 062 y conservar el entorno

31 de diciembre de 2026 · [Índice](guia69.md) · [Programa](cambiar062.cjs) · [Pares con 003](cambiar062.tsv) · [Dos vecinos iguales](vecinos062.tsv) · [Cuerpos con 003](cuerpos003.tsv)

**Ningún par con 003 conserva ambos vecinos inmediatos.** Busqué en todo RRC el mismo grupo con una sola diferencia. Se permite quitar el componente literal 62 o reemplazarlo por otro componente, sin alterar el orden, la grafía de las variantes restantes ni los límites del grupo. Una alternativa puede ser algo distinto de una mano. Los márgenes se comparan grupo por grupo sin cruzar líneas.

Quedan 237 de los 256 grupos con 62 de [B834](pares062.md). Los 19 excluidos tienen algún componente sin número válido, por ejemplo *u* o *?*. Se conservan los 16 que contienen también 3 en alguna posición. El filtro exige número de 1 a 998, excepto 128, con letras finales opcionales.

| Selección | Pares ordenados de ocurrencias y posición de cambio |
|---|---:|
| Mismo resto del grupo, incluido 3 | 393 |
| Además, al menos un vecino idéntico | 5 |
| Además, ambos vecinos idénticos | 0 |
| Ambos vecinos idénticos al quitar el requisito de 3 | 14 |

Los cinco con un solo lado son Ar7-082/088 de [B836](posicion062.md), Gr4-017 y Kr5-014 frente a Av5-031, y Rr6-014 frente a Ma9-003 y Pr1-016. G/K y H/P/Q incluyen paralelos. Los conteos describen oportunidades de comparación y no observaciones independientes. Ninguno de los 14 pares con dos vecinos comunes dispone de recitado M22 en ambos extremos.

## Lo que enseña el único par de la misma tablilla entre esos 14

| Dibujo | Grupo RRC | T | D1, D2 | Observación en el calco |
|---|---|---|---|---|
| [Gr2-005](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/G/Gr2-005.png) | 226 | 206s | 206 | Extremo alzado con varios salientes |
| [Gr2-009](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/G/Gr2-009.png) | 226.62 | 222 | 222 | Extremo alzado redondeado |

RRC pone 4a.6 a cada lado en ambos lugares. T diferencia 73V.6 a la derecha del segundo. **Quitar 62 de la transcripción no implica quitar el brazo del dibujo.** La comparación podría oponer dos gestos. No permite decidir qué verbo, si lo hay, los diferencia. Se examinaron reproducciones del catálogo y no las incisiones originales.

El inventario complementario incluye todos los grupos válidos que empiezan con 200, 600 o 256 y terminan en 3 con cero o un componente intermedio. En B se obtienen exactamente tres casos de 200 y uno de 600. Sus vecinos cambian. Se puede comparar qué dice Metoro en ellos, pero no aislar una única causa.

Reproducir con `node brechas/cambiar062.cjs cotejo --verificar`.
