# B755 · Qué vuelve a aparecer y qué no vuelve a aparecer

31 de diciembre de 2026 · [Ubicación de H11](localizarH11.md) · [Censo con vecinos](censoH11.tsv) · [Controles](otrosH11.tsv) · [Tres transcripciones](capasH11.tsv) · [Programa](censoH11.cjs)

**De las seis apariciones de 406 en el Bastón según I.csv, únicamente I 13:2 lleva 009x. Solo ese caso tiene un grupo vecino con 700.** Por tanto no hay una segunda instancia en la que confirmar que el compuesto indica quien dio muerte a alguien. La misma prueba con la base sola da cinco oportunidades adicionales en I, de las cuales dos llevan interrogación. No se repite el contacto.

## Una reserva sobre el dibujo

En la [figura 1, p. 25](https://evols.library.manoa.hawaii.edu/bitstreams/c162b71e-9758-43f4-93d1-d2f718261fc9/download#page=3), al girar el dibujo 11 de H y la banda superior de XII-d se observa el cuerpo con cabeza abierta y el apéndice junto a la mano. En H no se distingue con igual claridad la punta inferior de 009x ni el lazo que pende del brazo. **406s.009x identifica el lugar del modelo propuesto por los editores**, con mayor precisión de la que permite el dibujo del cuaderno por sí solo. La misma lámina ofrece dos referencias separadas. En XI-b se ve 406s antes del dibujo marcado 9 y en XI-a el elemento 009x unido a 066.

Coordenadas orientativas en la ilustración extraída de 1890 × 2687 píxeles, desde la esquina superior izquierda y antes del giro. H11 ocupa x 845–937, y 2276–2338. El modelo señalado está en x 1416–1524, y 1320–1408. Para revisar los detalles en la otra línea, ver x 282–351, y 160–244 y x 490–641, y 14–102.

## Concordancia sin perder los signos de duda

Se muestran los campos de [I.csv](https://github.com/jgregoriods/santiago-staff/blob/ac2f977e5a2216f9dcff2699b19578f9e9ac85fc/data/I.csv) y [tablets.json](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json) numerados desde uno, incluidas las barras y lagunas. Una barra 999 interrumpe la comparación. Para no descartar casos difíciles se inspeccionó también el texto sin filtrar. Se incluye la excepción del [impreso de 1958, p. 72](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=82).

| Lugar | Anterior | Campo | Siguiente | Observación |
|---|---|---|---|---|
| I 3:54 | 005 | 406s | 011.076 | Después viene otro 011 |
| I 5:58 | barra | 406.076? | 071.078 | Otra barra después de 071.078 |
| I 6:85 | 670? | **404.076** | 158 | Barthel da 406.76. Caso separado |
| I 9:81 | barra | 406.076? | 076 | El 700 a la izquierda está al otro lado de la barra |
| I 11:37 | 755 | 406s | 290:042 | El 009x de esa línea está en el campo 10 |
| I 12:20 | 071.076 | 406.076 | 011.069 | De nuevo sigue un grupo con 011 |
| **I 13:2** | 606.076 | **406s.009x** | **064.700.071.076** | Modelo de H11 |
| Pr8:19 | 400c.7 | 406s | 1.10 | En P, la Gran San Petersburgo |
| Pr10:17 | 365 | 406a | 365 | Barthel registra la base sin la letra *a* |

El [índice completo, entrada 406](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=142) indica I 5? e I 9?, además de I 6 e I 12 para 406.76. Se comprobaron los renglones. El interrogante junto al 5 que algunas extracciones convierten en superíndice no añade una repetición. El desacuerdo 404/406 en I 6 deja a la izquierda un 670 dudoso y a la derecha 158. Incluirlo no proporciona un caso positivo. No se declara negativo seguro un vecino ilegible.

## Pruebas en los dos sentidos

- **Partir del personaje.** En los ocho campos con 406 del texto digital íntegro hay un vecino inmediato con 700, el señalado en I 13. Ninguno de los ocho tiene un vecino con 065 o 066. En el control estricto que elimina los dos campos dudosos siguen quedando cinco casos sin 700, tres en el Bastón y dos en P. La comparación no permite exigir que 700 deba representar una víctima.
- **Partir del pez compuesto.** El [índice de 064.700.V71](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=156) y el [inicio de I 1](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=80) permiten encontrar el único otro núcleo 064.700.071. En I 1:6 aparece entre 606? y 600. Falta la terminación .076 de I 13 y el vecino anterior es dudoso. No hay 406s.009x transcrito allí. Esto impide llamar a ambos intervalos una repetición literal.
- **Partir de la propuesta anterior a la publicación de los cuadernos.** [Barthel, p. 287, notas 3–6](https://kohaumotu.org/Rongorongo/Barthel/Barthel_259-291.pdf#page=29) discute I 8 e I 9. En I 9:1–3 consta 700 – 071.065.071 – barra. El otro tipo, 071.065.076, aparece en I 8:54 y en I 1:79. Ninguno de estos intervalos tiene 406 al lado. La lectura de Barthel es una hipótesis. El apoyo léxico de Englert y la interpretación de Barthel no son dos traducciones independientes.

## Control de cobertura y reproducción

En las 244 líneas del registro con letras, incluidas las 14 de I, el filtro T descarta el campo completo cuando hay una duda. Las matrices numéricas D1 y D2 conservan 406 en los dos casos dudosos y pierden sufijos. D2 tiene 338 líneas y cambia la numeración. Cada una de las tres búsquedas por componentes sin cruzar líneas recupera **un** 406 seguido de 009, **dos** 064–700–071 y **un** inicio como los diez componentes de [B754](localizarH11.md). La variante con una duda en el componente siguiente no invalida su vecino legible en D1 y D2. Son controles editoriales sobre piezas compartidas. No se suman los recuentos.

Con los dos archivos enlazados en `cotejo/`, desde la raíz, ejecutar `node brechas/censoH11.cjs cotejo --verificar`. El lector del proyecto verifica las huellas de entrada. En la columna de contacto del censo, I y D marcan izquierda y derecha, la barra vertical indica límite, el interrogante duda y el guion ausencia observada. En la tabla de capas, las posiciones se dan como línea, campo y componente. La etiqueta *diez* señala el comienzo de la cadena de anclaje, no otra aparición de 406.
