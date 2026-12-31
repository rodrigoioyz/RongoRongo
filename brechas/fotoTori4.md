# B739 · Fotografía del segundo Tori 4

30 de diciembre de 2026 · [Abrir la lámina fotográfica](https://www.readkong.com/static/21/42/21424504af331f41658fdc8bb34fd3ba/i-5.jpg) · [Artículo con pies de foto](https://www.readkong.com/page/correspondence-between-thor-heyerdahl-and-max-puelma-8619469) · [Extraer la foto y las filas](fotoTori4.cjs) · [Índice](../INDICE.md)

**Mejor fuente.** [B740](fuenteE.md) recupera la fotografía completa de 934 × 1199 del PDF de la Universidad de Hawái. Conservar este registro para localizar la copia web más pequeña.

**La fotografía publicada está en el cuadrante superior derecho de la lámina.** Se recuperó a través del visor de R. Solsvik, [*Rapa Nui Journal* 30(2), 2016, pp. 85–94](https://doi.org/10.1353/rnj.2016.0022), p. 92, figura 7. El panel reproduce la página Tori 4 completa tal como se publicó. No se dispone de la diapositiva original de Max Puelma Bunster. El recorte mide 292 × 378 píxeles, con unos veinte píxeles útiles de alto por renglón de signos.

## Identificación de la fotografía

- **Arriba a la izquierda**, figura 6, se ve Tori 3 con texto en alfabeto latino. Las dos páginas pertenecen a la misma abertura del cuaderno según Solsvik.
- **Arriba a la derecha**, figura 7, coinciden el encabezado de Tori 4, el bloque de cinco renglones y el rótulo que se distingue como *Vaka a Teatea* debajo. No aparece traducción española interlineal. Se confirma la ubicación propuesta para el n.º 8 de [B736](vakaE.md). El membrete del fondo se identifica por el pie de Solsvik. No se intenta leer cada letra de esa zona tenue.
- **Abajo**, figura 8, está la abertura con Tori 10 y siete líneas comentadas. Se excluye de la fotografía y de los recuentos de Tori 4.

Solsvik relaciona la página con Barthel (1978, p. 355). En la p. 91 habla de signos de las dos primeras líneas también presentes en los manuscritos A y H. El texto no establece por sí solo si cuenta desde arriba o desde abajo. Se llaman **F1 a F5** las filas físicas, desde arriba y con el texto en alfabeto latino derecho. Cuando un autor numera líneas, se conserva por separado su referencia. Girar una fila no cambia su número físico.

## Reproducción local

Descargar [el JPEG de la lámina](https://www.readkong.com/static/21/42/21424504af331f41658fdc8bb34fd3ba/i-5.jpg) desde la reproducción del artículo. Para localizarlo en el visor, ir a la p. 92, entre la abertura de las páginas 94–95 y la de Tori 8. En el ejemplar consultado es el quinto JPEG. Con Node.js 20 o posterior y el paquete sharp instalado, desde la raíz del repositorio ejecutar lo siguiente.

```sh
node brechas/fotoTori4.cjs i-5.jpg SALIDA
```

Se verifica el SHA-256 `725c24b018cd90c9d0a2e340cfccadc7c0e286bc03f71a58e899648be2d835b3` de la lámina de 610 × 823 píxeles. Después se comprueba la igualdad de los píxeles decodificados del original y de cada PNG extraído. La caja de la figura 7 empieza en (318, 0). Las franjas de trabajo empiezan en x = 324, terminan antes de x = 602 y se solapan levemente en los márgenes para no cortar los extremos inclinados. Origen arriba a la izquierda y final excluido.

| Fila | Intervalo vertical en la lámina | Hito de control sin asignar un valor |
|---|---|---|
| F1 | 158–191 | En el extremo derecho se distinguen una curva sinuosa y un lazo cruzado. |
| F2 | 187–218 | Retícula a la izquierda. Forma angular abierta a la derecha junto al margen derecho. |
| F3 | 214–246 | Cerca del centro derecho, un trazo vertical y un óvalo con salientes. |
| F4 | 241–274 | Extremo derecho con una forma angular abierta a la izquierda. Más adentro, una curva en U y dos puntos oscuros bajos. |
| F5 | 268–302 | El renglón inmediatamente superior al rótulo latino. Varias figuras del inicio izquierdo están desvaídas. |

La foto permite cotejar orientación y agrupaciones. No permite resolver todos los trazos que se tocan. No se añadió tinta, se retocaron glifos ni se interpolaron detalles. El repositorio enlaza el original y contiene el programa de extracción. No redistribuye la lámina bajo la licencia del código.

## Rectificación documental

En [B737](tori4.md) solo se conocía el artículo que pasa de Tori 4 a Tori 8. Esa distinción sigue siendo válida. En otro trabajo, [S. Rjabchikov, *Polynesia Newsletter* 27, 2021, pp. 7–22, fig. 7](https://www.academia.edu/53709113/The_Voyage_of_King_Hotu_Matua_from_the_Marquesas_Islands_to_Mangareva_and_Afterwards_to_Easter_Island_A_School_Exercise_on_the_Tahua_Tablet), el autor sí atribuye a las líneas 4–5 del segundo Tori 4 un pasaje conjunto. El texto accesible no da un corte inequívoco entre ellas. La figura 7 de Solsvik es la fotografía de la página. La figura 7 del trabajo de 2021 es una referencia diferente.
