# B741 · Un acierto aislado y una confusión de fila

30 de diciembre de 2026 · [Foto de referencia](fuenteE.md) · [70 resultados](filasE.tsv) · [Perfiles](perfilesE.json) · [Código](filasE.cjs)

**Se descarta usar la máxima semejanza de pequeñas cuadrículas como criterio para atribuir una copia.** La prueba acertó en un caso que se puede revisar a ojo. Falló en otro cuya posición conocemos por un elemento poco común, el óvalo con cuatro salientes junto a un trazo vertical. No se usa la puntuación para decidir si la escritura procede de Jaussen.

## Prueba exploratoria

Se diseñó sobre la [primera reproducción recuperada](fotoTori4.md), antes de disponer de la [versión de eVols](fuenteE.md). No repite la búsqueda de números de B738. Parte de siete zonas de los dibujos de [Rjabchikov, *Ten Papers*](https://www.researchgate.net/profile/Sergei-Rjabchikov/publication/359342057_The_Rongorongo_Script_Ten_Papers/links/6235f9efbe72d414daccc768/The-Rongorongo-Script-Ten-Papers.pdf). Son fragmentos solapados de un mismo autor, elegidos a la vista de la imagen. No son muestras independientes ni una prueba ciega.

Cada región se divide en cinco bandas de alto y un número proporcional de columnas. Se resta la media de oscuridad y se normaliza la longitud del vector. Para cada fila de la foto se prueban alturas de 16, 18, 20 y 22 píxeles, cinco factores de anchura de 0,75 a 1,25 y todos los orígenes enteros en la banda. La comparación a 180° invierte el orden de las celdas. Se guarda la mayor correlación de cada fila y orientación. Son 7 × 5 × 2 máximos. Una correlación entre promedios por celda no es una probabilidad de copia.

| Región del dibujo | Mejor fila | Giro | Correlación | Comprobación |
|---|---|---:|---:|---|
| R36, p. 36, fig. 7 | F4 | 180° | 0,73890 | El grupo con dos puntos y arco sí encaja. La siguiente puntuación es 0,71801 en otra fila. |
| R40, p. 40, fig. 3 | F4 | 0° | 0,55238 | Falla. La raya y el óvalo con cuatro salientes están en F3. |
| R45a, R45b, p. 45, fig. 1 | F4 y F5 | 180° y 180° | 0,52288 y 0,58982 | No recuperan de forma consistente la serie inicial de F5 en posición normal. |
| R47a, R47b, R47c, p. 47, fig. 5 | F2, F2 y F1 | 180°, 180° y 180° | 0,65711, 0,67160 y 0,61813 | No sitúan juntos en F4 los fragmentos del dibujo. R47b comparte parte del motivo de R36. |

Los fragmentos de un dibujo no conservan siempre las distancias del original. Con tan poca resolución, dos manchas oscuras pesan más que un pequeño detalle de contorno. Buscar el máximo entre muchas ubicaciones da además numerosas oportunidades para obtener coincidencias casuales. Sobrevive la exigencia de examinar el orden, la orientación y los rasgos de los dibujos vecinos.

## Reproducción

Desde la raíz del proyecto, con Node.js 20 o posterior, sharp y el JPEG de [B739](fotoTori4.md).

```sh
node brechas/filasE.cjs i-5.jpg --verificar
```

El ensayo conserva los siete vectores numéricos y las coordenadas del material de referencia. Para recalcular también los vectores, usar `node brechas/filasE.cjs i-5.jpg PAGINAS --verificar` con las reproducciones JPEG de 724 × 1024 usadas en la prueba, denominadas p36.jpg, p40.jpg, p45.jpg y p47.jpg. Cada entrada de [perfilesE.json](perfilesE.json) incluye el SHA-256 de la página renderizada y su caja. Otros renderizadores pueden cambiar píxeles y, por tanto, coeficientes. Sin la opción de verificación se regeneran las tablas locales. Los valores x e y en el TSV se refieren al JPEG reducido de 610 × 823, nunca a las coordenadas de eVols.
