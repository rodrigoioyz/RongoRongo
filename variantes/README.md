# B651 · Inventario gráfico y conservación entre piezas, estilos y ediciones

29 de diciembre de 2026 · [Serie de segmentación](../segmentacion/README.md) · [Protocolo](plan.md)

**022 frente a 022f es el contraste más sólido que encontramos.** Se repite en piezas de estilos distintos, sobrevive al retirar copias y compuestos y se reconoce en los dibujos de Barthel y Fischer al cambiar de objeto. No se ha determinado si el detalle cambia la lectura, modifica una palabra o responde a una convención gráfica. Todo el análisis utiliza únicamente inscripciones y sus representaciones.

[Inventario de 1.530 grafías](formas.tsv) · [Contrastes por pieza](perfiles.tsv) · [Visor y dibujos](visor.md) · [Ubicaciones paralelas](copias.tsv) · [Verificación](verificar.cjs)

## Tres preguntas que no deben confundirse

| Prueba | Qué se mantiene | Qué queda abierto |
|---|---|---|
| [Reaparición en tres perfiles y tres familias](perfiles.md) | Ocho contrastes con al menos dos ejemplos de cada forma por pieza. 001V, 001f, 022f, 052x, 073f, 074f, 430y y 700f frente a sus bases. | Los perfiles de Barthel clasifican grafías. No son firmas individuales. |
| [Reconocimiento entre dibujantes y piezas](imagen.md) | Seis de 35 contrastes superan el ajuste de Holm. 001t, 022f, 063y, 306s, 380y y 700x. | Ambos dibujos usan un mismo código de referencia. Algunas diferencias son de orientación o de colocación. |
| [Coincidencia en el mismo lugar de textos paralelos](frecuencia.md) | Cuando dos o tres de H/P/Q comparten base, coinciden literalmente en 121 de 182 centros frente a 101,31 esperados. Quedan 36 de 54 frente a 27,91 al separar bloques. | Con las tres piezas presentes a la vez y la base compartida hay 10 de 23 frente a 11,29. No se demuestra una regla obligatoria entre las tres manos. |

La primera y la segunda prueba comparten **solo 022f** entre sus listas destacadas. Los filtros y las piezas disponibles difieren. No se debe interpretar la ausencia de una forma de una lista como prueba de que la variante sea falsa. En la tercera prueba los sufijos compartidos por los tres testigos son 003a y 002a. La alta frecuencia previa de 003a reduce el valor diagnóstico de los cuatro acuerdos. Para la atribución paleográfica de H, P y Q véanse [Horley, Davletshin y Wieczorek, pp. 343–344](https://www.academia.edu/43898597/How_Many_Scripts_Were_There_On_Easter_Island) y la cautela de [B637](perfiles.md).

## El resultado más útil para leer

En Mamari, Cb12-029 y Cb12-030 forman una pareja de 022f y 022. En las dos vistas se distingue un borde con salientes y un contorno liso. Aprendiendo en tres piezas distintas, cada una por separado, se recuperó el orden en [seis comparaciones de la misma pareja](mixtas.json). Al pedir a los **vecinos** que anticiparan f en otras familias la AUC fue 0,449. Una AUC de 0,5 corresponde a ordenar al azar. La diferencia gráfica se documenta mucho mejor que su función.

En [Pr3](posicion.md), un 001 y un 001t tienen los mismos grupos completos a ambos lados. Los 001t evaluables de los dibujos son más cortos y están más abajo que los 001 de la misma línea. En H, P y Q puede conservarse 001t tras 243 aunque varíe el 022 anterior. Conviene registrar por separado número, orientación, posición, trazos de borde y unión.

Para [522f](rasgos.md) hay una indicación de contorno más recortado. En los dos objetos aptos solo hay un 522 sin sufijo por objeto. No es evidencia de jerarquía. Para 384 y 386 se mantienen dos números separados. Los resultados de 700x no se extienden a 710 o 711. No hay una lectura fonética establecida por estas pruebas.

## Cobertura, límites y condiciones para avanzar

- [Fuente literal](literal.md). 13.063 componentes legibles en 244 líneas de 14 objetos. Las 623 bases producen 1.530 formas de catálogo. Estas cantidades no cuentan palabras, fonemas ni signos lingüísticos demostrados.
- [Cotejo numérico](cruce.md). Con cuatro vecinos concordantes se localizan 9.176 centros en D2. Hay 25 cambios de base, uno sin resolver y 734 casos con la misma base pero distinta partición. Las matrices no permiten verificar letras que su codificación eliminó.
- [Fuente gráfica](trazos.md). A–F ofrecen 5.355 pares de trazados y 5.076 pares con código apto. Los dibujos de A–F no son fotografías ni cubren H/P/Q. La independencia completa entre los editores no se ha establecido. Los análisis usan la versión de 2014 de los XML, no la numeración actual de la web.
- **Próxima evidencia decisiva.** Para saber si 022f altera el contenido hace falta un paralelo que conserve los demás componentes y oponga 022 a 022f sin añadir b, y u otra modificación, verificado en el soporte. Hr8, Pr7 y Qr7 no cumplen esa condición. El control de frecuencia no determina si se copia un detalle ornamental o uno que afecta a la lectura. Se mantienen separadas las dos formas en el inventario.

## Cómo reproducir

Ejecutar desde la raíz de la rama de investigación con Node.js 24.14.0, sin dependencias externas. En una carpeta de datos colocar [tablets.json](https://raw.githubusercontent.com/jgregoriods/rongopy/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json) e [I.csv](https://raw.githubusercontent.com/jgregoriods/santiago-staff/ac2f977e5a2216f9dcff2699b19578f9e9ac85fc/data/I.csv). En una segunda carpeta colocar A.xml a F.xml de [RR-corpus, versión a347e3d](https://github.com/phspaelti/RR-corpus/tree/a347e3d04925395affdec928e26c22b64a26d1bf). Se verifican huellas de insumos. Las matrices D1 y D2 proceden del archivo ya incluido en el proyecto. Los trazos de terceros se leen localmente.

```sh
node variantes/verificar.cjs ruta/datos ruta/xml
node variantes/cruce.cjs ruta/datos --sitios > centros.tsv
node variantes/literal.cjs ruta/datos --campos > campos.tsv
node variantes/literal.cjs ruta/datos --sitios > sitios.tsv
node variantes/rasgos.cjs ruta/xml --tabla > medidas.tsv
```

El verificador coteja 14 archivos JSON, cinco tablas, los identificadores de 13.063 posiciones y los datos y filtros del visor. Con `--breve` omite la enumeración exacta de B646. El contraste de dibujos usa el mismo lugar en ambas vistas. La [prueba exacta](exactas.md) y los [controles locales](local.json) son análisis posteriores y se distinguen de los planes iniciales.

## Registro de avances

- [B634 · Qué debe sobrevivir al cambiar de pieza, estilo y edición](plan.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/92c98dd20f4a4901a835f693f5ec07bf6ea52ab1)
- [B635 · Inventario literal de catorce objetos antes de fundir variantes](literal.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/a24ff450aefd2b35593a56502d16a494bb6e819c)
- [B636 · Cómo contrastar dos dibujos sin reutilizar la etiqueta como prueba](planImagen.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/bc7e5e933621041bc4961b57338e56d6a74c091d)
- [B637 · Ocho contrastes atraviesan estilos y familias textuales](perfiles.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/64a82bb846b56f41a5b800292ab2dba651f3c9dc)
- [B638 · Veinticinco cambios de base en lugares de una misma pieza](cruce.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/d496bb9af555001806a15386815543bbf8565c70)
- [B639 · Qué puede comprobarse en 5.355 pares de dibujos](trazos.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/dcf587423cca342c8a45f2c5d1c0592b4b75c272)
- [B640 · Seis contrastes gráficos reconocibles al cambiar de pieza y dibujante](imagen.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/067272eefaa9ddbd6d37538cf71dec0418874c1e)
- [B641 · Predicción de 022f por sus vecinos en otras familias](planEntorno.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/19b140ac789e9e8fd5a4e06612e4e4b9331987e8)
- [B642 · Qué conservan H, P y Q en el mismo lugar del texto](copias.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/115dddb03b446853adbaa8b286d390c94ceafffd)
- [B643 · Los contornos distinguen 022f, sus vecinos no lo anticipan en otras familias](entorno.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/6e4d9b65ad932ddbec1f93b2dd645977c0db0174)
- [B644 · Qué rasgos físicos pueden explicar f y t en los dibujos](planRasgos.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/d07683451459515b0328f3038226a0dbecaed2e4)
- [B645 · El contorno de 022f y el límite de la explicación para 522f](rasgos.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/758e6d303d5db9d8740f29032af825a1ff4d72de)
- [B646 · Verificación exacta de los cuatro contrastes entre dos objetos](exactas.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/d03edb64de8493035d4e69e82ea0c28955e367d7)
- [B647 · 001 y 001t entre vecinos idénticos en una misma línea de P](posicion.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/760afe2936afeac8525bb02d4e1843747ab6115b)
- [B648 · Visor de 1.530 grafías y contraste de las dos series de dibujos](visor.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/517763b8b555e1ace6831953e1d6b05539cbd594)
- [B649 · ¿Coinciden los escribas más de lo esperable por frecuencia?](planFrecuencia.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/d9fb1e3565fcbf0ddd4e9ac85bf3f5d2f2a720df)
- [B650 · Los detalles coinciden en más pasajes de los esperados por frecuencia](frecuencia.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/d682073f6db7b53bd6f71a9e9e2a5e1c363f824d)
