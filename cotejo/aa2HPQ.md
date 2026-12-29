# B602 · La barra y el ave se unen en el calco de Tahua

29 de diciembre de 2026 · [Índice](../INDICE.md) · [Criterios](planEntre.md)

![Tahua Aa2 en el calco y la fotografía histórica](espacio/aa2HPQ.png)

[Lámina a tamaño completo](espacio/aa2HPQ.png) · [Programa y coordenadas](aa2HPQ.ps1) · [Contraste de las tres copias](laminaHPQ.md)

En Aa2 G81 el dibujo de Barthel une 004 a 600. Dos recorridos horizontales del calco tienen tinta continua hasta la barra. En y = 64 se recorren las columnas 2000–2008 y en y = 68 las columnas 2001–2007. En ambos el máximo del canal rojo es 120, por debajo de 128. La fotografía confirma la proximidad de las formas, aunque falta nitidez para certificar el contacto entre los surcos. En la cabeza de G78 tampoco se distingue con seguridad el detalle que separaría los sufijos de 522.

En H, P y Q los cuatro componentes ocupan cuatro grupos sucesivos. En Tahua ocupan tres. El contacto del calco permite justificar el punto de 004.600 en la transcripción de Aa2, sin convertirlo en un límite obligatorio del recitado. En [Aa4](dobleEntre.md) el mismo tipo de unión se corresponde con dos segmentos consecutivos en la propuesta examinada.

## Cómo reproducir la comparación

Descargar desde Wikimedia Commons el [calco de Barthel de la cara a](https://commons.wikimedia.org/wiki/File:Barthel_Aa.png) y la [fotografía del Museo del Trocadéro publicada por S.-C. Chauvet en 1935](https://commons.wikimedia.org/wiki/File:Rongorongo_A-a_Tahua_left.jpg) a resolución original. En PowerShell 7 sobre Windows ejecutar desde la raíz, indicando una ruta de salida nueva.

```powershell
./cotejo/aa2HPQ.ps1 Barthel_Aa.png Rongorongo_A-a_Tahua_left.jpg comparacion.png
```

El calco se recorta desde (1915,45), 150 × 44, y el detalle desde (1994,58), 17 × 17. La foto se recorta desde (850,812), 580 × 148, y el detalle desde (1060,859), 58 × 60. Los recortes de la foto se giran 180°. Coordenadas de origen cero. Para reproducir la lámina depositada se usó una copia PNG de la fotografía a tamaño natural. El script acepta ambos formatos. Calco de dominio público. Fotografía y lámina derivada con recortes, giro y rótulos bajo [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).
