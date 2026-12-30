# B493 · Cuatro veces 710f frente a 700f con los mismos tres separadores

29 de diciembre de 2026 · [Programa](alternanciaIka.js) · [Series máximas](alternanciaIka.json) · [Archivo con letras](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json)

Al desglosar por variantes en [B488](formasIka.md), 710f se emparejaba con 700f en varios lugares. ¿Eran coincidencias dispersas o un cambio que se extendía a una serie entera? En dos tablillas se conservan **todos los signos intercalados con sus formas precisas**, mientras cambia el número de cuatro peces sucesivos.

| Fuente | Pez | Intermedio | Pez | Intermedio | Pez | Intermedio | Pez |
|---|---|---|---|---|---|---|---|
| Qv1 G24–30 | 710f | 020y | 710f | 001 | 710f | 090fj | 710f |
| Hr10 G40–46 | 700f | 020y | 700f | 001 | 700f | 090fj | 700f |

Se buscaron, entre objetos diferentes de la fuente de trece tablillas, pares de series en que 710f alternara con un grupo simple por vez, frente a 700f, 711 o 710. El grupo intercalado debía compartir su cifra y podía diferir en las letras. Se exigieron al menos dos peces por serie, sin cambiar de línea. No se admitieron lagunas. Solo resultaron dos emparejamientos, ambos entre Qv1 y Hr10. Uno empieza dos posiciones antes en Q y dura solo dos peces. La repetición de 020 explica ese solapamiento. No son dos pasajes independientes.

## La continuación redobla la cautela

Después de 020ay en Q y 020gy en H siguen estas formas en la misma fuente. Se informa el cambio de línea de H abiertamente, fuera de la búsqueda automática.

| Qv1 G32–35 | Hr10 G48 y Hr11 G1–3 |
|---|---|
| 710 – 710.062 – 710f – 755a | 700 – 700.062 – 700f – 755a |

[Davletshin 2017, tabla 3, tipo N](https://www.thepolynesiansociety.org/jps/index.php/JPS/article/download/249/226#page=24) ya sitúa la serie de peces espinosos entre los paralelos y distingue los detalles de las branquias. El resultado adicional es la longitud del tramo que conserva incluso las letras de los otros componentes. La *f* de la transcripción y los códigos con # del artículo son convenciones distintas.

## Consecuencia

Una misma sustitución gráfica sostenida en cuatro posiciones impide tratarlas como cuatro decisiones semánticas independientes. La variante inferior 710t de Pr4 se relaciona con 711, mientras esta serie con 710f se relaciona con 700f. Mezclar estos contextos bajo «710» oscurece el comportamiento de los dibujos. No se deduce que 700, 710 y 711 siempre suenen igual. Harían falta ejemplos distintos dentro de una sola tradición gráfica que además identifiquen el estado de los peces.

Ejecutar `node cotejo/alternanciaIka.js DATOS --verificar`.