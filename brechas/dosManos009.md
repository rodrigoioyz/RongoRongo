# B767 · La mano cambia dos veces en el mismo pasaje en que se conserva la punta

31 de diciembre de 2026 · [Programa](dosManos009.cjs) · [Seis delimitaciones](dosManos009.tsv) · [Grupos completos](tramo009.tsv) · [Calcos y vecinos](calcosDosManos009.tsv)

**Fuera del cierre de las listas, la mano de 065 puede aparecer sin una punta previa sobre ese mismo cuerpo.** El ejemplo está en Pr4:27, entre la punta invertida del principio del renglón y la punta recta sobre un pez de la parte posterior. El paralelo de H muestra 065 sin esa mano. Cuatro campos después, P lleva otra mano, sobre el pez, y H vuelve a carecer de ella. Más adelante ambos conservan la punta del pez. La comparación distingue tres usos locales sin asignarles sonidos.

## Localización sin usar los signos en disputa

Se recuperaron todas las apariciones consecutivas de las bases **050 → 755** y, por separado, **200.070 → 057 → 040**. En T cada borde aparece tres veces, siempre en H, P y Q, y entre ambos quedan exactamente siete campos válidos en las tres piezas. En RRC los bordes correspondientes son 50a → 755 y 200.70 → 57 → 40. También hay tres parejas. El interior tiene siete campos en P y seis en H y Q. Por eso se cuentan los primeros campos desde el borde izquierdo y los últimos desde el derecho. No se fuerza una alineación del centro.

| T | Siete campos interiores, en orden |
|---|---|
| Hr4:38–44 | 1.63 → 13.6 → **65** → 720V → 65 → 26 → **700** |
| Pr4:25–31 | 1.63 → 13b.6 → **65.6** → 721d → 65 → 26 → **700e.6** |
| Qr4:16–22 | 1.63 → 13.6 → **710x** → 730a → 710x → 27x → **700** |

Se conserva un primer 006 en los tres testigos. El tercer campo y el último aportan dos 006 adicionales en P. Por eso hay tres campos con mano explícita en P y uno en H y Q en ambas ediciones. En la última posición T marca también la variante e en P, que RRC no separa.

| Posición | P | H | Q |
|---|---|---|---|
| Tercera desde la izquierda | [Pr4-021](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/P/Pr4-021.png) 65.6 | [Hr4-041](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/H/Hr4-041.png) 65 | [Qr4-022](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/Q/Qr4-022.png) 65 en RRC, lectura distinta en T |
| Última antes de 200.70 | [Pr4-025](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/P/Pr4-025.png) 700.6 | [Hr4-044](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/H/Hr4-044.png) 700 | [Qr4-025](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/Q/Qr4-025.png) 700 |
| Primer 700.9 posterior | [Pr4-035](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/P/Pr4-035.png) | [Hr4-052](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/H/Hr4-052.png) | [Qr4-034](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/Q/Qr4-034.png) |

La discrepancia de Q impide contarla como confirmación de 065 en el tercer lugar. En cambio, la última posición y el 700.9 posterior concuerdan en las tres. Para revisar el tramo posterior véanse los alineamientos de Sproat [H/P](https://richardsproat.com/ror/matches/Hr04_Pr04.html) y [P/Q](https://richardsproat.com/ror/matches/Pr04_Qr04.html) y el [índice de textos paralelos](https://www.kohaumotu.org/Rongorongo/Paralleltexts/parallel_PHQ.html).

## Qué se puede distinguir ahora

- En la [lista de A y HPQ5](cierre009.md) se conserva la sucesión de dos figuras, primero con 009 y después con 006.
- En este pasaje de HPQ4 se observan **065.006 frente a 065** y **700e.006 frente a 700**. En ninguno de los dos lugares aparece 009 en la posición que la otra versión deja sin mano. Es variación de presencia, no una sustitución documentada de la punta.
- Después, en las mismas líneas, se conserva **700.009**. La versión que lleva las dos manos adicionales también exhibe la punta recta del pez y la punta invertida de Pr4:7. Por consiguiente, ni el renglón ni la sola presencia de 700 determinan el remate.

La diferencia puede estar en el detalle del dibujo, la selección de variantes o la formulación del texto. No permite saber si se añadió u omitió una palabra, ni cuál versión es anterior. Las dos manos de P pertenecen al mismo tramo paralelo. No se toman como dos pruebas independientes de una norma general. [Balance de la inversión en el Bastón](techo009.md).

Ejecutar `node brechas/dosManos009.cjs cotejo --verificar` con [las entradas de B763](marcos009.md). Para localizar los bordes de T se quitan letras conservando los números y el orden de los componentes. En RRC se usan etiquetas exactas. Se valida la continuidad del tramo. La tabla adicional identifica el 009 invertido anterior y el primer 700.9 posterior en el renglón, sin suponer que sean campos contiguos ni que constituyan una sola frase.
