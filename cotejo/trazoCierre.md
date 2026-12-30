# B460 · ¿Se une 002 a la mano o a la barra?

29 de diciembre de 2026 · [Plan](planCierre.md) · [Localización de las figuras](figuraDoble.md) · [Medición](trazoCierre.ps1) · [Perfiles completos](trazoCierre.json)

**En los calcos, una franja clara separa el 002 de las dos figuras con barra en A, G y V.** En Tahua se conserva también una franja entre 011.010 y 002. El mismo dibujante representa en la línea siguiente una unión de 200 con 002a, por lo que se puede contrastar la separación en el propio dibujo.

## Medición

Se mantienen los tres PNG de B449. En cada franja se conserva el menor valor del canal rojo por columna, con coordenadas desde cero. Desde un corte elegido visualmente se busca el primer píxel oscuro por izquierda y derecha, sin exigir que ambos estén a la misma altura. Una columna libre carece de píxeles por debajo del umbral en toda la altura indicada. Los resultados cuentan píxeles del archivo. No estiman distancias en la madera.

| Corte | 96 | 128 | 160 | 192 | 224 |
|---|---:|---:|---:|---:|---:|
| Aa5, 200.200.011 y 002a | 2 | 2 | 1 | 1 | 1 |
| Gr8, 200.200.011 y 002.076? | 1 | 1 | 1 | 1 | 1 |
| V, 200.200.011 y 002 | 17 | 17 | 15 | 15 | 13 |
| Aa5, 011.010 y 002a | 2 | 2 | 2 | 2 | 2 |
| Aa5, 008a y 011.010 | 2 | 2 | 2 | 2 | 2 |
| Aa5, interior de 011.010 | 0 | 0 | 0 | 0 | 0 |
| Aa6, 430.430y y 002a | 1 | 1 | 1 | 1 | 1 |
| Aa6, interior de 200.002a | 0 | 0 | 0 | 0 | 0 |

Una columna libre excluye una línea de tinta continua que cruce esa columna dentro de la ventana. La ausencia de columnas libres por sí sola no demuestra contacto. En Aa6 el brazo se puede seguir hasta 002a en el dibujo alrededor de x=376, y=108. Gr8 está dañado y la delgada franja clara no permite reconstruir la superficie perdida. Las tres escalas y los dos dibujantes son distintos.

## Cómo repetirlo

Los archivos proceden de [Barthel Aa](https://commons.wikimedia.org/wiki/File:Barthel_Aa.png), [Barthel Gr](https://commons.wikimedia.org/wiki/File:Barthel_Gr.png) y [Fischer Va](https://commons.wikimedia.org/wiki/File:Fischer_Va.png). Para el cotejo completo en un directorio DATOS se usaron copias de **1000 × 161**, 553 × 298 y 812 × 113 píxeles respectivamente, guardadas como `figuraDobleAa.png`, `figuraDobleGr.png` y `figuraDoblefva.png`. El PNG de Aa alojado en Commons es mayor. No deben aplicarse las coordenadas de esta reducción directamente al original. Otra muestra o método de reducción puede cambiar los píxeles y la huella. El JSON conserva dimensiones y huella SHA-256. Con PowerShell para Windows desde la raíz usar `./cotejo/trazoCierre.ps1 -Directorio DATOS -Verificar`.

Para reproducir las 40 mediciones sin depender de las copias PNG usar `node cotejo/verificarCierre.js --perfiles`. [El verificador](verificarCierre.js) vuelve a calcular las distancias desde los mínimos de columna guardados en el JSON. La elección de los ejes es visual.

La [transcripción de Aa5](https://kohaumotu.org/rongorongo_org/a/aa05.html) distingue 002a en ambos lugares. Esa identificación más específica no está asegurada en G o V. **Que 002 se dibuje por separado no establece si termina la misma oración.** Para eso hay que comparar las unidades orales.
