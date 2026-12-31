# B735 · Dos pares cambian de orden en el manuscrito C

30 de diciembre de 2026 · [Datos](ordenC.tsv) · [Programa](ordenC.cjs) · [Jaussen, pp. 20–22](jaussen.md) · [Índice](../INDICE.md)

[Continuación en B736 · Cómo distinguir el entorno candidato de E 97 de un pasaje similar](vakaE.md)

**En el dibujo publicado de C se reconocen las ocho figuras 16 a 23 de Jaussen, con dos pares intercambiados.** En la página impresa, el lazo alto precede al peine y la figura dentada precede a la de arcos oblicuos. En el dibujo atribuido a C sucede al revés en ambos casos. Los otros cuatro elementos conservan sus posiciones. Esta combinación permite examinar si otra copia comparte las dos modificaciones.

![Detalle de la segunda fila de Jaussen. Cambian de lugar el 16 con el 17 y el 20 con el 21.](ordenC.jpg)

[Ampliar](ordenC.jpg) · [Ver el dibujo comparativo publicado, fig. 34](https://figures.academia-assets.com/64228832/figure_022.jpg) · [Ver el impreso completo en el repositorio](../articulos/metoro/Jaussen_1893_CSIC.pdf#page=24)

## Qué se comparó

La dependencia de parte de C, p. 229, ya está en la bibliografía. Kondratov señaló el paralelo y [Horley, Davletshin y Wieczorek, pp. 440–443, fig. 34, notas 316–321](https://www.academia.edu/43898597/How_Many_Scripts_Were_There_On_Easter_Island) numeraron las correspondencias sobre un dibujo basado en Heyerdahl, fig. 151. Aquí se cotejó esa numeración con el impreso y se midió el orden. **Los números son rótulos de esa figura**, sin relación con los códigos de las tablillas, las cifras escritas en E o valores fonéticos.

- En la p. 20 del [ejemplar del CSIC](https://simurg.csic.es/view/2116694) los grupos numerados ocupan tres hileras, **1–11, 12–24 y 25–37**. La cruz acodada con rayado al final de la primera queda fuera de la numeración. En la fig. 34 los autores reorganizaron el modelo en dos hileras, 1–19 y 20–37. Un salto de línea después del 19 pertenece al montaje moderno.
- La [ficha de la imagen](https://www.academia.edu/figures/6990650/figure-33-inscription-of-barcelona-reimiro-private) está rotulada como fig. 33. Se identificó por su contenido y por el pie de la **34** en el artículo. El recorte corta la base de los números. Se ven 24 posiciones atribuidas a C. No se infiere dónde terminaban los renglones originales ni se tratan las ausencias del recorte como omisiones del escriba.
- En el [registro de las 24 posiciones](ordenC.tsv) se preserva el rótulo múltiple `8/10` y se dejan aparte `13?`, `24?` y `30?`. Los 20 restantes tienen una atribución simple en el dibujo. Ello no certifica cada forma por fotografía. Los autores llaman a los modelos posibles firmas maoríes. Aquí no se verificó su origen contra los ejemplares del tratado de Waitangi.

## Resultado reproducible

Se recorrieron todos los tramos contiguos visibles de C. Para cada tramo se exigió una sola hilera de Jaussen, sin asignaciones múltiples, dudosas ni duplicadas y sin huecos en el conjunto de números del impreso. Se permitió que cambiara el orden interno. El máximo fue único.

| Modelo | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Jaussen, p. 20, hilera 2 | **16** | **17** | 18 | 19 | **20** | **21** | 22 | 23 |
| C, posiciones visibles 11–18 | **17** | **16** | 18 | 19 | **21** | **20** | 22 | 23 |

Se comparó qué elemento va antes en cada una de las 28 parejas posibles. **26 parejas conservan su orden y 2 lo invierten.** La inversión completa de la hilera cambiaría las 28. Si se retira una forma por vez del tramo fijado, en cuatro de los ocho ensayos queda una inversión y en los otros cuatro quedan ambas. Fuera del tramo se observa también 7 antes de 6 y la posición tardía de 12, que abre la segunda hilera en el impreso y ocupa el puesto visible 20 en C.

La prueba identifica una diferencia entre dos órdenes publicados. Se eligió el tramo tras examinar las correspondencias. El recuento no estima una probabilidad de copia ni valida de manera independiente las asignaciones del artículo. Incluso dos inversiones compartidas podrían venir de un intermediario común.

## Cómo aplicarlo a E, p. 97

Primero registrar formas, giros y límites de línea sin forzar equivalencias con C. Después, si la serie es reconocible por la forma de sus miembros, comparar las dos parejas con el entorno 18–19 y 22–23. Anotar también si 12 está al principio de la segunda hilera o desplazado.

| Qué muestra la hoja si se recupera | Interpretación permitida |
|---|---|
| El bloque completo en orden ascendente | Coincide con la disposición de Jaussen. También podría proceder de una copia fiel. |
| Las dos inversiones en el mismo entorno | Comparte dos variantes con el dibujo de C. Comprobar el original de C antes de atribuirlas al copista, pues una reproducción intermedia pudo introducirlas. |
| Hay un solo parecido, faltan formas o se corta el borde | Cotejo insuficiente para atribuir la fuente o afirmar independencia. |

El pasaje de C queda excluido como confirmación independiente de una lectura de las tablillas. Tampoco hay glosas adyacentes en la p. 20 que asignen sonidos a esas figuras. La hipótesis sobre E 97 sigue sin puntuarse.

## Reproducción y crédito

Desde la raíz del repositorio, con Node.js 20 o posterior, ejecutar `node brechas/ordenC.cjs`. El programa comprueba empates, límites de fila, exclusiones y el efecto de retirar cada elemento. Para generar la lámina con `sharp`, ejecutar `node brechas/ordenC.cjs control.jpg`. Se verifican las huellas del PDF y del JPEG antes de extraer la caja de píxeles (1226, 1913, 717, 296) de la imagen 24. Los rótulos y la compresión pueden variar según el sistema.

Lámina de RongoRongo a partir de T. Jaussen, redacción de I. Alazard (1893), p. 20, Biblioteca Tomás Navarro Tomás, CSIC, Simurg 2116694. Recorte ampliado con numeración y esquema de orden añadidos, [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). [Procedencia del PDF](../articulos/metoro/fuentes/JAUSSEN.md). Los dibujos de C se consultan en la publicación enlazada.
