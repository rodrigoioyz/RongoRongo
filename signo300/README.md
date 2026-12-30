# B695 · Función de 300.V71 y comparación con 073f

29 de diciembre de 2026 · [Estudio de 073f](../signo073/README.md) · [Diseño](plan.md)

**300.V71 ocupa el último puesto de una serie de tres grupos en I1. Se puede identificar el puesto y describir sus componentes. Sigue sin conocerse qué palabra o palabras representa.** El parecido de posición con 073f no basta para traducirlos igual. No se recurrió a recitados.

[Comparación gráfica del Bastón](lamina.md) · [Control con los dos casos retirados](marcos.md) · [Fotografía de Tahua](tahua.md) · [Prueba lingüística](lectura.md)

## El dato que permite separar las dos preguntas

|Lugar|Inicio|Segundo grupo|Tercero|Grupo que abre el tramo siguiente|Después|
|---|---|---|---|---|---|
|I1 #92–96|386.076|011|**300.071**|027V.076|093|
|I13 #24–28|072.076|011|**073f**|027.076|daño|
|I6 #108–112|430.076|055a|**300**|067.076|149|

Se utiliza la transcripción con letras T en la tabla. En el [impreso](impreso.md) hay que conservar 300.V71 en I1, V72 en I13 y V300 en I6. En I13 D2 deja el 076 final sin identificar. No se restaura. La secuencia 027.076 – 093 de I1, con variación en 027, [vuelve a empezar tras 498](derecha.md). El grupo que la precede no es fijo.

### Función de 300.V71

1. **En el pasaje**, cierra la serie iniciada por 386.076. Esa es una función de posición bajo el corte documentado. El cierre no identifica una persona, un nombre, un resultado o un verbo.
2. **En el dibujo**, la figura humana de perfil se combina con un remate a la derecha en la zona del brazo. En [cinco ejemplos](lamina.png) cambia la cabeza o la postura mientras se mantiene la clase de remate. En [I6](puestos.md) se alcanza el mismo puesto sin V71. En [I3](marcas.md) conviven los trazos f y V71 sobre 049. No se sostiene que V71 siempre marque un final ni que toda f lo reemplace.
3. **En rapanui antiguo**, falta una relación demostrable entre el remate y una palabra. Ni la presencia de *tapu* en los diccionarios ni el uso ritual de una rama identifican lo escrito en I1. La adscripción de 300 a una persona de determinada edad o rango queda abierta.

![Comparación en siete lugares del calco del Bastón](lamina.png)

### Qué comparte con 073f

Al retirar las dos series, otros trece pares numéricos conservan el centro y el comienzo siguiente pese a cambiar el inicio. Solo uno repite lo que hay en tercer lugar. Al exigir la misma agrupación en ambas matrices sobreviven diez pares y ninguno repite el final. Son trece pasajes diferentes en este último control, agrupados en cinco marcos. No se infiere una tasa de sinonimia a partir de estas frecuencias.

[El segundo entorno, tras 028.095](serie.md), lleva en Tahua una figura con un brazo prolongado y en Q tres formas marcadas de 073. La cifra del remate en Tahua es disputada. La [fotografía](Ab2.png) y las posiciones de los [contornos](tahua.md) no validan un 071. El segundo entorno es una pista sobre una clase de dibujos, sin una segunda sustitución del compuesto exacto.

**Criterio de transcripción.** Mantener separados 300.V71 y 73f, guardar la marca V de los originales y contrastar por separado cada caso de 073af. No usar esta pareja para llenar huecos o entrenar equivalencias. Una prueba decisiva requeriría otro pasaje con el mismo inicio y la misma continuación legible al ocultar únicamente el grupo central, además de una referencia externa para traducirlo. Recontar las posiciones de I1 e I13 no puede proporcionarla.

## Reproducción

Desde la raíz de esta rama, con Node.js y sin módulos externos. En DATOS deben estar [tablets.json](https://raw.githubusercontent.com/jgregoriods/rongopy/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json) e [I.csv](https://raw.githubusercontent.com/jgregoriods/santiago-staff/ac2f977e5a2216f9dcff2699b19578f9e9ac85fc/data/I.csv). En XML, los seis archivos A.xml a F.xml de [RR-corpus a347e3d](https://github.com/phspaelti/RR-corpus/tree/a347e3d04925395affdec928e26c22b64a26d1bf). D1 y D2 se leen mediante [matrices.cjs](../segmentacion/matrices.cjs) y los intervalos se cotejan con [B676](../signo073/puestos.tsv). Las coincidencias de las tres capas son controles de edición.

```sh
node signo300/verificar.cjs DATOS XML
node signo300/tahua.cjs DATOS XML --svg > Ab2.svg
```

El [verificador](verificar.cjs) coteja nueve resultados JSON, trece tablas TSV, las 18 rutas de la salida SVG y la identidad de los dos PNG. La [lámina](lamina.md) y el [recorte fotográfico](tahua.md) incluyen fuente, atribución y coordenadas. El recorte de Tahua conserva la licencia [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).

## Registro de avances

- [B682 · Cómo separar la función de 300.071 de su parecido de posición con 073f](plan.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/694338533493262deb973645dbf89a7750ee39bd)
- [B683 · El impreso distingue 300.V71 y una serie con 220 y 320](impreso.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/bb9411083c91e69135e5ea06f392962687ba2549)
- [B684 · Qué sucede cuando se busca la misma base sin el 071 final](uniones.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/520228c6fe196dc2d66c9bdcdc172ba4ecc622b9)
- [B685 · Qué distingue a 300 de las dos figuras que también llevan V71](postura.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/d92e566fdf5bc987bb2e0046e8972afcd3a4fd91)
- [B686 · Conservar el medio y el comienzo siguiente rara vez fija el final del trío](marcos.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/667734ad7d89fbe111aa41557acf212f85b61db8)
- [B687 · El 300 de I6 puede ocupar el mismo puesto sin 071](puestos.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/180ceb5dff1325a5cffd8baf1aaeb1368eef9144)
- [B688 · Dónde se une V71 en cinco figuras del Bastón](lamina.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/05cfcef2e7583717a36ab7eaabd472dcc914421a)
- [B689 · En dos tablillas cambia el centro entre figuras que llevan 077](externos.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/a4a464051eeec6156a08d99e0ede4a788245b029)
- [B690 · Después de 028.095 hay tres continuaciones, una de ellas con una figura de perfil](serie.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/690c94406f11d275189f31c6f09ea60228db774f)
- [B691 · La fotografía de Tahua y el intercambio de etiquetas en los dibujos](tahua.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/506390f69ff1017d0afa82363cd7c128adb04db8)
- [B692 · El Bastón permite escribir f y V71 en la misma figura](marcas.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/c060896ee24f46b11a9e28c77e583d7a0d88561a)
- [B693 · Qué respaldo tiene una lectura ritual de la figura y del remate](lectura.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/4297cfe51dd37ea76c1307ff6a1d9aeb952e55da)
- [B694 · En I1 se repite 027.076 seguido de 093 después de dos finales distintos](derecha.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/de443f2d7a6b7c9575961491dc5b603f7f4d01fc)
