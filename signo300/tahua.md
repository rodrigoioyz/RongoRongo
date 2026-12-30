# B691 · La fotografía de Tahua y el intercambio de etiquetas en los dibujos

29 de diciembre de 2026 · [Estudio de 073f](../signo073/README.md) · [Diseño](plan.md)

![Tahua, cara b, línea 2. A la derecha del grupo de arcos se distingue una figura con el brazo prolongado hacia arriba.](Ab2.png)

[Fotografía completa](../mamari/Rongorongo_A-b_Tahua_center.jpg) · [Procedencia](https://commons.wikimedia.org/wiki/File:Rongorongo_A-b_Tahua_center.jpg) · [Generar el recorte](foto.ps1)

El grupo 028.095x se reconoce cerca del centro por los arcos. A su derecha, aproximadamente en las columnas 380–505 de este recorte de 716 píxeles, se distingue una figura y la prolongación elevada hacia la derecha del observador. Sigue un grupo de trazos largos. La fotografía permite comprobar la configuración general. El desgaste y el contraste dificultan identificar la parte inferior de la prolongación, el detalle de su unión al cuerpo y cualquier línea muy fina. No se reconstruye el surco.

### Un desacuerdo interno que los números ocultan

Se mostraron en sus coordenadas originales los contornos Ab02-055 a 063 de [A.xml en RR-corpus](https://github.com/phspaelti/RR-corpus/blob/a347e3d04925395affdec928e26c22b64a26d1bf/A.xml). Hay una forma alargada junto al brazo y una forma pequeña debajo. **El elemento que queda arriba recibe un código distinto en cada serie de contornos dentro del mismo archivo.** La longitud se mide verticalmente con respecto al cuerpo Ab02-059, código 300.

|Dibujo en XML|Ab02-060, código 074fy|Ab02-061, código 021|Altura total de ambas cajas|
|---|---:|---:|---:|
|b, Barthel|arriba, 0,596|abajo, 0,245|0,998|
|f, Fischer|abajo, 0,282|arriba, 0,671|0,967|

El centro vertical de 074fy pasa de 0,578 alturas de cuerpo por encima de 021 a 0,491 por debajo. Al comparar los contornos con el descriptor de [B645 y siguientes](../variantes/trazos.cjs), la suma de los dos cosenos vale 0,939 con los identificadores publicados y 1,040 al intercambiar las correspondencias. Solo una de las dos comparaciones mejora por separado. Esta es una alerta sobre la asociación entre etiquetas y contornos. No permite atribuir el cambio a los autores de los dibujos ni corregir el XML automáticamente.

T registra 300.074fy – 021. D2 une los tres componentes. El impreso clasifica la figura con duda como 302. Ninguno permite identificar el remate como V71. La foto y los dibujos se refieren a la misma pieza. El paralelismo de Ab2 con Qr8 no confirma la equivalencia de 300.V71 y 073f.

[Coordenadas](tahua.tsv) · [Mediciones](tahua.json) · [Código](tahua.cjs). La opción `--svg` muestra los dos dibujos desde los XML fuente. El color corresponde al código de cada entrada y se conservan las posiciones relativas, sin reajustar cada figura por separado.

### Procedencia del recorte

Fotografía del Museo del Trocadéro publicada en Stéphen-Charles Chauvet (1935), *L’île de Pâques et ses mystères*, vía Wikimedia Commons. Recorte del proyecto, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Sobre la imagen de 3151 × 1231 se extrajo la región x=1625, y=857, ancho 716 y alto 180, girada 180°, sin realce de contraste. Para reproducirla en Windows pasar a [foto.ps1](foto.ps1) las rutas completas del JPG y de un nuevo PNG.
