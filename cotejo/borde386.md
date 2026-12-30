# B509 · Cuánto se puede recuperar del borde de Aruku Kurenga

29 de diciembre de 2026 · [Programa](borde386.js) · [Todas las distancias probadas](borde386.json) · [El numeral](colas386.md)

**Se puede situar la mención de dos peces al final de Bv9. Sigue sin poderse confirmar que estén grabados dos 700.** La diferencia entre los dos enunciados depende de una sola parte de la línea, el borde que sigue al ave.

## Localización sin el número ni los peces

Se buscan, en cada una de las 83 líneas, un grupo con 041 y cuatro grupos después uno con 400 o 600. Por separado se pide *marama* y cuatro segmentos después *manu*. Las asociaciones de partida se pueden comprobar en [Valério, tabla 10.2](https://academic.oup.com/view-large/485388548) y [el estudio de las aves](../experimentos/Prueba_400.js). La distancia se escogió a la vista de Bv9. Son dos referencias espaciales, no una traducción completa.

| Línea | Grupos entre los dos extremos incluidos | W de los extremos | Qué sigue |
|---|---|---|---|
| Bv9 D1, G47–51 | 041 – 166 – 068 – 306 – 400.065 | 57 y 61 | G52–53, dos incógnitas. W62 *mau i te hokohuki* y W63 *erua ika* |
| Bv9 D2, G46–50 | 041 – 166 – 068 – 306 – 400.0 | 57 y 61 | G51, una incógnita. La misma voz |
| Ab3 G71–75 en D1, G72–76 en D2 | 041 – 595 – 022.590.022 – 070 – 600.022.009 | 96 y 100 | W101 termina en *ragi*. En W99 y W102 hay *vai* como en otros entornos de 070 |

Solo Bv9 cumple ambas reglas con 400. Admitiendo 600 se añade Ab3. Es un control del método de localización, no otra mención de dos peces. Al comprobar separaciones de uno a siete aparecen además dos emparejamientos a distancia dos en Br9. [Voz de Bv9](https://www.kohaumotu.org/rongorongo_org/metoro/bv09.html) · [Tahua Ab3](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=15)

En las demás líneas se comparan sitios en un radio de dos segmentos del centro proporcional con la media de todos los desplazamientos de la voz en cada línea. Una palabra puede cubrir más de un sitio. Los cocientes son por grupo.

| Figura y palabra | D1 y media de control | D2 y media de control |
|---|---|---|
| 041 y *marama* | 29/36 frente a 17,23 | 31/38 frente a 18,47 |
| 400 y *manu* | 26/29 frente a 10,34 | 24/30 frente a 10,71 |
| 600 y *manu* | 71/93 frente a 33,57 | 72/92 frente a 33,27 |
| 065 y *hokohuki* | 6/50 frente a 5,61 | 7/50 frente a 5,21 |

La última relación es débil. En D1, de seis grupos externos que contienen el ave y 065, solo el vecino Bv10 tiene *hokohuki* cerca. Asignar W62 con certeza a 065 para dejar libres dos dibujos en W63 sería injustificado. Si en D1 se diera un segmento a cada grupo desde G51, las dos incógnitas recibirían expresiones diferentes. Si 400.065 recibe W61 y W62 juntas, la frase final puede cubrir ambas. En D2 ni siquiera hay dos grupos completos disponibles detrás del ave.

## Inspección de la superficie

[El impreso, p. 49](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=59), da 166 – 068 – 306s – 400.065 – V700? – V700?. En [la transcripción con letras](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json) se conservan ambos interrogantes. Una fuente no confirma de forma independiente la otra.

Coordenadas desde la esquina superior izquierda de las reproducciones consultadas, en píxeles, como x, y, ancho, alto. No rotar Bv9.

| Imagen | Bv9 | Control cercano en Bv10, recortar y girar 180° |
|---|---|---|
| [Calco de Barthel](https://upload.wikimedia.org/wikipedia/commons/b/bb/Barthel_Bv.png), 1000 × 461 | 770, 311, 104, 30 | 475, 348, 110, 35 |
| [Foto publicada por Chauvet](https://upload.wikimedia.org/wikipedia/commons/f/fe/Rongorongo_B-v_Aruku-Kurenga.jpg), 1000 × 469 | 880, 139, 118, 40. Detalle 940, 136, 60, 40 | 300, 134, 177, 36 |

El calco conserva trazos parciales después del ave. En la foto hay una figura con centro ancho y extremo inferior aparentemente bifurcado. Los trazos del siguiente contorno se confunden con el borde. No se distinguen de manera segura dos cuerpos completos ni su orientación. El control cercano [Bv10](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=60) también contiene una figura dudosa tras 600.065, antes de 540.700. No se traslada esa restitución a Bv9.

**Decisión.** Mantener Bv9 como candidato y no sumarlo a Er9. Tampoco convertir las incógnitas digitales en una prueba de que faltan peces. En el [visor de INSCRIBE](https://www.inscribercproject.com/Aruku_Kurenga_-_Tablet_B.php) interesa el perfil de los dos contornos, en particular si el extremo exterior se separa de la rotura del soporte.

Se consultó la ficha pública de INSCRIBE. El acceso al visor no permitió examinar el relieve en 3D. La decisión se basa en la foto y el calco, y queda abierta a otra observación de la madera.

Ejecutar `node cotejo/borde386.js --verificar`.
