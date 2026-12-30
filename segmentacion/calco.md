# B629 · Un trazo del calco puede producir dos detecciones

29 de diciembre de 2026 · [Auditoría](../auditoria/README.md) · [Protocolo](plan.md)

El [barrido anunciado](planCalco.md) produce **158 componentes estrechos** al umbral principal. Hay 98 barras en el impreso y 96 concordantes entre los dos registros. Aun con un emparejamiento ideal, sobran al menos 60 componentes respecto del impreso y 62 respecto de las marcas comunes. No se identifican 60 barras nuevas. El algoritmo también recoge partes de figuras y puede dividir un solo trazo.

| Gris inferior a | Componentes | Exceso mínimo ante 96, por línea | Déficit mínimo ante 96, por línea | Detecciones en I11 |
|---|---:|---:|---:|---:|
| 96 | 187 | 91 | 0 | 7 |
| 128 | 158 | 62 | 0 | 4 |
| 160 | 126 | 31 | 1 | 2 |

De los 158, 115 tienen algún vecino a no más de tres píxeles horizontales en la misma línea en los otros dos barridos. Es una cercanía, sin exigir correspondencia uno a uno. En I11 dos posiciones persisten pese a que el texto no registra barras. Al revisar el calco cerca de x = 1816 y x = 2648 se ven trazos dentro del contorno de figuras.

## El caso de 430.076 – 530 – 381 en I5

[B26](../baston/relieveIT.md) ya situó las dos rayas en x ≈ 283 y 371. El barrido recupera ambas posiciones, aunque [B624](trios.md) no las había priorizado por los vecinos. La de x = 282,5 produce **dos** componentes de alturas 13 y 12 en el mismo eje. A 160 se vuelve uno solo de 26 píxeles. La de x = 370,5 permanece como una detección. Contar las dos mitades de la primera como dos separadores duplicaría la evidencia.

En los trece centros conocidos de B26 y B71, el umbral principal detecta algo en diez. Faltan I8 x ≈ 1583 y 1822 e I10 x ≈ 2234. También detecta el **001** de I10 x ≈ 2295, y la raya discutida de I7 x ≈ 2337. La prueba muestra por qué ni la persistencia ni la forma vertical resuelven solas el estatuto de un trazo. Ninguna de estas referencias se cuenta como validación arqueológica independiente.

[Programa](calco.cjs) · [Cajas, coordenadas y controles](calco.json) · [Original digital](https://commons.wikimedia.org/wiki/File:Barthel_I.png)
