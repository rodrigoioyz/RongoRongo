# ¿Se puede decidir por el relieve si 298 toca a 076 en I3?

**B28 · 26 de diciembre de 2026** · [Ubicación B26](relieveIT.md) · [Código](contactoIT.js) · [Coordenadas y resultados](contactoIT.json)

**El modelo no permite decidirlo.** Es más fácil unir las zonas asignadas a 298 y 076 que los otros dos pares de vecinos de esta ventana. Sin embargo, en las doce configuraciones también hay un tramo interior de un mismo signo que se ve más interrumpido que el espacio entre dos signos diferentes. La propia medición falla al intentar separar esas dos clases.

![De izquierda a derecha, final de D530, 298, 076 y V071 en el relieve del Bastón](relieve/I3-final-r4.png)

[Modelo original del Museo Nacional de Historia Natural de Chile](https://doi.org/10.5281/zenodo.10291413). Adaptación de B26, [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).

## Qué se midió

Los tonos oscuros representan depresiones relativas. Se mide el menor nivel de gris necesario para trazar un camino continuo entre dos zonas de la imagen. Si solo se aceptaran valores por debajo de ese nivel, el camino quedaría cortado. Una barrera menor indica que es más fácil conectar los dos sectores por píxeles oscuros. No es una medida de profundidad o de distancia en milímetros.

Se trabaja con la ventana original de 168 × 68 muestras, invertida horizontalmente como en B26, antes del zoom. Los centros se eligieron manualmente a la vista del relieve y del dibujo. Se comparan los siguientes pares.

- Cuatro controles de continuidad esperada según el dibujo, en la base y la rama derecha de 298, en 076 y en la horquilla de V071.
- Dos controles de separación esperada, entre D530 y 298 y entre 076 y V071.
- El punto dudoso, entre el extremo inferior derecho de 298 y la parte inferior de 076.

Se comparan ambos radios de B26 con y sin pasos diagonales y con discos de 2, 3 o 4 muestras alrededor de cada centro. El camino debe quedar en la franja vertical y = 5–62 y entre las abscisas de los centros, con cinco columnas extra a cada lado. Esto permite rodeos dentro de la franja. La regla exige que la mayor barrera interior sea inferior a la menor barrera entre signos antes de interpretar el punto dudoso. Los controles proceden de un calco, no son mediciones físicas independientes. La prueba es exploratoria.

| Radio del relieve | Vecinos por paso | Mayor barrera interior | Menor barrera entre signos | 298 a 076 | ¿Se separan los controles? |
|---|---:|---:|---:|---:|---|
| 4 | 4 | 174 | 151–152 | 135 | No |
| 4 | 8 | 172 | 150–151 | 134 | No |
| 8 | 4 | 164 | 160–161 | 157 | No |
| 8 | 8 | 163 | 160 | 156 | No |

Cada fila reúne los tres tamaños de disco. Las doce configuraciones derivan del mismo objeto y del mismo modelo. **No son doce testimonios.** En todas, la barrera interior más alta corresponde a 076. Para conectar 298 y 076 siempre hubo que admitir niveles superiores al gris neutro 128. Por tanto, la ventaja relativa no prueba una incisión continua. Tampoco se puede descartar que una incisión fina se haya perdido.

## Consecuencia para la lectura

Mantener las dos posibilidades al segmentar I3. El orden de los trazos es compatible con el dibujo de Barthel. Sigue pendiente establecer si corresponde escribir 298 – 076 o 298.076 a partir de los surcos. La comparación de posición entre 298, 381 y 020 depende de la segmentación editorial. El siguiente dato discriminante es una toma más detallada de este lugar con luz lateral. Variar de nuevo los umbrales sobre la misma malla carece de justificación sin una referencia externa mejor.

Para reproducir el cálculo, generar primero los PGM de B26 y ejecutar `node baston/contactoIT.js salida_nueva` desde la raíz del repositorio.
