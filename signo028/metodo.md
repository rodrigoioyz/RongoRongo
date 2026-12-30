# B710 · Datos, reproducción y lámina del contraste

![Pasajes y alineamiento comparado](lamina.svg)

[Generador del esquema](lamina.cjs) · [Verificación](verificar.cjs) · [Base de consultas](base.cjs)

La figura representa números de catálogo, no pretende reproducir incisiones. Se ha corregido el rótulo del enlace a la tabla de B703. Son 72 configuraciones (3 capas × 3 tramos × 2 testigos × 2 márgenes × 2 tamaños de ancla). Las filas y sus resultados no cambian.

## Cómo reproducir la serie

En esta revisión de la rama investigacion/baston-y, desde la raíz del proyecto, usar Node.js 18 o posterior sin bibliotecas externas. La ruta DATOS debe contener estos dos archivos con sus nombres originales.

- [tablets.json, versión f7f6e80](https://raw.githubusercontent.com/jgregoriods/rongopy/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json)
- [I.csv, versión ac2f977](https://raw.githubusercontent.com/jgregoriods/santiago-staff/ac2f977e5a2216f9dcff2699b19578f9e9ac85fc/data/I.csv)

```sh
node signo028/verificar.cjs DATOS
```

El comando verifica las sumas de entrada mediante [cotejo/base.js](../cotejo/base.js) y [segmentacion/matrices.cjs](../segmentacion/matrices.cjs), recalcula las 28 tablas y el SVG y compara los contenidos, incluyendo comprobaciones de resultados. Para generar de nuevo un bloque, ejecutar su programa con la misma ruta, por ejemplo `node signo028/entrada.cjs DATOS`. La opción final `--verificar` evita reescribir las salidas de ese bloque.

### Unidades y exclusiones

T usa [variantes/literal.cjs](../variantes/literal.cjs) y conserva las letras de las etiquetas en 244 líneas. Un campo con duda, fallo de sintaxis, paréntesis o laguna se marca como desconocido en su totalidad. Se conservan los números de campo de T. D1 y D2 son las matrices numéricas de 244 y 338 líneas en orden de catálogo. El lector utiliza exclusivamente las dos matrices de glifos. Los tres registros contienen muchas de las mismas inscripciones, por lo que no se agregan sus totales. Los resultados escritos con T en las tablas se refieren a la capa con letras y no a la tablilla T.

La referencia Qr8#36.2 indica línea, grupo 36 y componente 2, contando desde 1. En el contexto normalizado un punto separa componentes de un grupo, un espacio separa grupos y el signo de interrogación conserva incertidumbre. El original de T puede usar dos puntos en vez del punto. D2 usa a/b en H, P y Q, y Ra1 para la secuencia de Rb1. Las posiciones entre capas pueden diferir. En D2 no se recuperan detalles dudosos de otra capa.

Se comparan sitios dentro de la línea salvo cuando se rastrean explícitamente los extremos y los saltos. Las frecuencias de las tablas se refieren a componentes, intervalos o pares, según indica cada informe. Las filas que comparten el mismo ejemplar no son pruebas independientes. La búsqueda retrospectiva limita la inferencia. No se infieren significación estadística, palabras, sonidos ni dirección de copia a partir de estos recuentos.
