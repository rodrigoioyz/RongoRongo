# B549 · Las manos de Tahua en seis posiciones fotografiadas

29 de diciembre de 2026 · [Localización por vecinos](sitiosEspacio.md) · [Cálculo](brazoA.js) · [Coordenadas](brazoA.json) · [Extracción de los recortes](recortesA.ps1)

**Las seis figuras levantan el brazo hacia la derecha al orientar los renglones.** En Aa1 las dos personas 384 están en una línea baja junto al borde de la pieza. Tienen menos píxeles hasta el signo vecino que los dos 386 de Aa6, pero más espacio en relación con su altura. Esa distinción resulta crucial para juzgar la hipótesis de abreviación.

## Dos 384 con un 015 entre ellos

![Aa1, se distinguen dos personas con un elemento vertical dentado en medio](espacio/Aa1.png)

Los grupos 63 y 65 de Aa1 están a ambos lados de 015, entre 063 y 066. La primera terminación es estrecha y la segunda se abre más. En la [edición con letras](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json) ambas llevan el mismo código. No se ha recatalogado la primera por el aspecto de una punta.

## Dos 386 sin pez

| Aa6 G53, entre 420 y 246 | Aa6 G66, entre 067 y 029 |
|---|---|
| ![Persona y figura adyacente de Aa6, panel central](espacio/Aa6-53.png) | ![Persona y forma curva de Aa6, panel izquierdo](espacio/Aa6-66.png) |

Las dos figuras están rotuladas 386V en la edición con letras. En la segunda la curva a la derecha dificulta saber dónde medir. La muñeca queda sin identificar. Ambas se muestran giradas 180°.

## Espacio de la mano a la altura del signo vecino

Las columnas x e y se refieren al panel original antes de girarlo. G corresponde a D1. D es la distancia horizontal del eje de cabeza al borde próximo del vecino en la zona de la mano. H es la diferencia de los límites verticales de la silueta humana. Los márgenes son pruebas de sensibilidad a la colocación de los puntos. No representan error de muestreo.

| Sitio y signo | Panel | x cabeza y vecino | y superior e inferior | D/H | D/H al mover cada punto 1 px | Con margen visual |
|---|---|---|---|---:|---|---|
| Aa1 G63 · 384 | Derecho | 574, 653 | 949, 1037 | 79/88 = 0,90 | 0,86–0,94 | ±5 px · 0,70–1,14 |
| Aa1 G65 · 384 | Derecho | 733, 812 | 952, 1038 | 79/86 = 0,92 | 0,88–0,96 | ±5 px · 0,72–1,17 |
| Aa6 G53 · 386V | Central | 625, 535 | 402, 535 | 90/133 = 0,68 | 0,65–0,70 | ±6 px · 0,54–0,84 |
| Aa6 G66 · 386V | Izquierdo | 2008, 1917 | 334, 470 | 91/136 = 0,67 | 0,64–0,69 | ±10 px · 0,46–0,96 |
| Aa7 G22 · 386.710 | Izquierdo | 2263, 2390 | 184, 311 | 127/127 = 1,00 | 0,97–1,03 | ±8 px · 0,78–1,29 |
| Aa7 G34 · 386.711 | Central | 412, 540 | 241, 381 | 128/140 = 0,91 | 0,89–0,94 | ±8 px · 0,72–1,16 |

Las cuatro comparaciones posibles entre Aa1 y Aa6 dan más D/H a 384, incluso admitiendo un píxel por punto. Con los márgenes amplios que admite el grano todas pueden invertir su orden. Los dos números de catálogo están separados por renglón, por lo que **altura del renglón y forma de la mano quedan confundidas**. Los valores de una línea tampoco son observaciones independientes.

Se marcaron tentativamente codo y estrechamiento de muñeca solo en las primeras tres personas. La inclinación aparente es de 56°, 63° y 70° sobre la horizontal de lectura. Los márgenes amplios dan 29–79°, 35–84° y 50–85°. La perspectiva y la curvatura introducen más incertidumbre. El lado del brazo se ve con mayor claridad que su ángulo.

## Control con los compuestos de Aa7

| G22, 386.710 | G34, 386.711 |
|---|---|
| ![Persona con un pez, seguida de 002](espacio/Aa7-22.png) | ![Persona con un pez, seguida de dos 002](espacio/Aa7-34.png) |

Aquí el pez ocupa la parte inferior del grupo. A la altura de la mano se mide hasta el 002 que sigue. Cambia el tipo de vecino, por lo que se muestran estos casos aparte. G34 vuelve a verse [en la otra toma](espacio/Aa7-34bis.png). No se suma dos veces.

## Dos exclusiones

- [Aa6 G88](espacio/Aa6-88.png) queda en el margen. El posible centro está a unos 52 píxeles del borde de la pieza. Falta un signo vecino y es dudosa la propia atribución a 386. No se usa el borde como vecino.
- [Aa8 G8](espacio/Aa8.png) está en sombra. No se fijó el eje de la cabeza. La secuencia abreviada con 011 tampoco basta para localizarlo sin la posición en la línea.

## Reproducir y atribuir

Fotografías del Museo del Trocadéro, publicadas por Stéphen-Charles Chauvet en 1935, edición en línea de Ann Altman, 2004, vía Wikimedia Commons. Paneles [izquierdo](https://commons.wikimedia.org/wiki/File:Rongorongo_A-a_Tahua_left.jpg), [central](https://commons.wikimedia.org/wiki/File:Rongorongo_A-a_Tahua_center.jpg) y [derecho](https://commons.wikimedia.org/wiki/File:Rongorongo_A-a_Tahua_right.jpg). Derivados de 2026 bajo [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Recortes a escala nativa y giro de 180° en Aa6 y Aa8. No se reconstruyeron trazos. La ficha histórica no certifica por sí sola el estado de la superficie al tomar las fotografías.

Desde la raíz, `node cotejo/brazoA.js --verificar` reproduce los cálculos a partir de las marcas manuales. Para las ocho imágenes ejecutar `./cotejo/recortesA.ps1 DATOS carpeta_nueva` en PowerShell con System.Drawing en Windows. Se requiere una copia completa de cada uno de los tres JPEG enlazados con su nombre en Commons. El script verifica las huellas SHA-256.
