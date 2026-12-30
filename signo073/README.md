# B681 · Qué distingue a 073f de las dos construcciones con mano

29 de diciembre de 2026 · [Familia f](../familiaF/README.md) · [Diseño](plan.md)

**No hay base para sustituir automáticamente los trazos de 073f por 006 ni por 064.** Las dos manos alternan en construcciones comparables. En los dibujos, ambas manos se despliegan a un lado del cuerpo y los salientes de 073f aparecen a los dos lados. Los grupos pueden ocupar un mismo puesto sin que las palabras sean necesariamente equivalentes. No se identificó un valor léxico ni gramatical en rapanui antiguo. Se trabajó sin recitados.

[Ver los siete recortes](lamina.png) · [16 lugares del Bastón](baston.tsv) · [Control decisivo de los paralelos](margen.md) · [Alcance lingüístico](lectura.md)

## Lo que sí podemos leer en la disposición

|Hipótesis|Evidencia|Veredicto|
|---|---|---|
|006 y 064 pueden desempeñar el mismo papel gráfico|Las alternancias de Da4 e I2/I10 documentadas antes y el paralelo con 004 en G/K.|Hipótesis apoyada, sin extenderla a cualquier contexto ni asegurar igualdad de pronunciación.|
|Los trazos son la mano en pequeño en el mismo lugar|En los 15 pares con mano el centro de esta queda a la derecha. En los cuatro 073f seguros de la muestra de dibujos dobles A–F los dos bordes presentan salientes.|La geometría no favorece esa explicación literal.|
|La f es una abreviación convencional de la mano|No hay sustitución directa en un pasaje largo. Los dos pares que alcanzan el umbral carecen de variación posible al respetar las frecuencias por objeto.|La cuestión queda abierta. El cero de la búsqueda no refuta la abreviación.|
|La f identifica una posición única|Con barra final pueden cerrar una serie 073.006, 073.064 y 073f:490. En otros pasajes 073f aparece solo en segunda o tercera posición de un trío.|No hay una correspondencia obligatoria entre f y una única posición.|
|073 representa un tambor y la mano marca la acción de tocar|Los antecedentes léxicos admiten más de un sentido y no identifican un episodio concreto.|No se valida esa traducción.|

## El resultado más útil para descifrar

La regularidad previa de [B662](../familiaF/puesto.md) es una exclusión en la escritura. Los casos de 073f exacto nunca llevan 006 o 064 inmediatamente después en el grupo. De ahí no se sigue que f escriba la mano. Los dos pasajes de control en otras bases de [B672](huecos.md) pierden 006 sin ganar f. El mismo estudio encontró un marco del Bastón que no exigía conocer el contenido central.

|Pasaje|Extremo inicial|Anterior|Centro|Extremo final|
|---|---|---|---|---|
|I1 #92–95|386.076|011|**300.071**|027V.076|
|I13 #24–27|072.076|011|**073f**|027.076|

El marco reducido desde 076 hasta 027 sobrevive en las dos matrices. D2 deja sin identificar el 076 final de I13 y ambas omiten las letras. El ejemplo muestra que el grupo 073f puede ocupar el espacio estructural de un compuesto en ese pasaje. Tampoco autoriza leer 073f como 300.071. La explicación por sustitución léxica necesita otro par de textos identificable al ocultar el centro y un control independiente de contenido.

![Siete regiones del calco de Barthel con los grupos comparados subrayados](lamina.png)

Los colores se superponen al margen del [calco de Barthel](https://commons.wikimedia.org/wiki/File:Barthel_I.png). [Coordenadas, límites y reproducción de la lámina](lamina.md). Los números son componentes de catálogo, las letras describen variantes y los separadores registran la agrupación de cada edición. Los dibujos y las matrices de una pieza no son testigos históricos adicionales. La f de una forma como 073f es una etiqueta moderna.

## Criterio de continuidad

Para el inventario diplomático se conservan los tres códigos. En búsquedas de paralelos se puede permitir 006 o 064 en el puesto de la mano, guardando el resultado sin normalizar. Una prueba nueva con capacidad para decidir sería otro testigo de la secuencia de Qr8 y Qv3 que conserve 003a–028x.095j a un lado y 001–057c–001 al otro. Si en ese lugar apareciese 073 con una de las dos manos, sería un primer argumento directo en favor de la abreviación. Tendrían que verificarse el dibujo y los componentes adyacentes. Volver a contar las dos repeticiones de Q no aporta un testigo nuevo.

## Reproducción

Desde la raíz de esta rama, con Node.js 24.14.0 sin dependencias añadidas. En la carpeta de datos usar [tablets.json](https://raw.githubusercontent.com/jgregoriods/rongopy/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json) e [I.csv](https://raw.githubusercontent.com/jgregoriods/santiago-staff/ac2f977e5a2216f9dcff2699b19578f9e9ac85fc/data/I.csv). En la carpeta XML usar A.xml a F.xml de [RR-corpus, revisión a347e3d](https://github.com/phspaelti/RR-corpus/tree/a347e3d04925395affdec928e26c22b64a26d1bf). Las otras fuentes computables ya están en el repositorio.

```sh
node signo073/verificar.cjs ruta/datos ruta/xml
```

Se reprodujeron los siete archivos JSON y las seis tablas. [El verificador](verificar.cjs) coteja también la identidad de la imagen publicada. Se distinguen los dos diseños registrados, los diagnósticos posteriores y las observaciones ya publicadas.

## Registro de avances

- [B670 · Qué distinguiría una abreviación de dos construcciones de 073](plan.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/537a3605d4001c630c3cd81b1c6761179519244d)
- [B671 · Incluso admitiendo variaciones, los paralelos largos conservan la clase de 073](alinear.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/013c8e02a9c68dc5f4be243bfde8082f599d7980)
- [B672 · Qué ocupa el hueco al ocultar 073 y la mano en todo el corpus](huecos.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/db4faba54ee53a93144e238e3c8bfefc7af3c276)
- [B673 · La mano ocupa un lado y alcanza toda la altura. Los trazos de 073f ocupan los dos costados](espacio.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/9556cb6763dc48599959d8d634d07cfedddacfa6)
- [B674 · Cómo comprobar si 073f y las manos desempeñan el mismo papel entre marcas de 076](planBaston.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/ca11459d7f7aee422f3fbb75846a4095a92c6acf)
- [B675 · En el Bastón 073f ocupa un grupo interior donde también aparece 300.071](baston.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/c8867dbd9428fcb7e59eeac1cbb1056e6c18df95)
- [B676 · Las tres construcciones pueden cerrar una serie de tres grupos](puestos.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/dffcb9eda84e5086a93cf439bf7d6f4bcd04fd6e)
- [B677 · Siete recortes para comparar 073 en el Bastón de Santiago](lamina.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/1211efe9792d1399c1fdb308ffa0ff72bebbac20)
- [B678 · Por qué desaparecen cuatro uniones con 006 al cambiar de matriz](ediciones.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/3768b3e59c334e3a176ffb2d842838a2543d8544)
- [B679 · Los paralelos largos no tenían margen para demostrar el cambio](margen.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/8765294ffb9f24752b4a7dd75d44b139e0800012)
- [B680 · Qué se puede decir en rapanui sin atribuirle palabras a un dibujo](lectura.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/e8428abe6472258f0d04a06aee6cfdb223e1ecc9)
