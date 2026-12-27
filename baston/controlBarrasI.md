# Tres lugares donde la raya cambia de categoría

**B71 · 27 de diciembre de 2026** · [Plan](planBarrasI.md) · [Cotejo de ediciones](conciliarBarras.md) · [Código](controlBarrasI.js) · [Todas las medidas](controlBarrasI.json)

El [impreso de Barthel, pp. 72–73](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=82) y [su calco](https://commons.wikimedia.org/wiki/File:Barthel_I.png) son dos representaciones de una misma fuente. Al confrontarlos con las tres diferencias de B70, **en I7 se ve una raya clara en el dibujo, en I8 solo queda un punto y en I10 el dibujo no basta para separar el signo 001 de las barras vecinas**. La malla no resolvió estos tres lugares.

## Qué se puede observar en el calco

Los números de barra remiten al impreso en [B31](barras076.json). Las coordenadas del PNG de 2835 × 617 se cuentan desde cero en la esquina superior izquierda, antes de ampliar. Para distinguir una marca puntual de un trazo largo se cuenta cuántos píxeles tienen gris menor que 128 en la columna más oscura de cada ventana. No se ha medido profundidad ni longitud física. Se probaron también 96 y 160. Las ventanas se escogieron después de mirar el dibujo.

| Lugar | Control a la izquierda | Marca en discusión | Control a la derecha |
|---|---|---|---|
| I7 | #9 en x ≈ 1920, 20 píxeles | #11 en x ≈ 2337, **21** | #12 en x ≈ 2379, 21 |
| I8 | #8 en x ≈ 1476, 22 | #9 en x ≈ 1583, **1** | #10 en x ≈ 1822, 15 |
| I10 | #4 en x ≈ 2234, 14 | 001 en x ≈ 2295, **18** | #5 en x ≈ 2355, 19 |

**I7.** La pareja de la derecha enmarca 090 – 002 – 010.700. Las dos rayas ocupan además 28 píxeles oscuros cada una sumando todas las columnas de su ventana. El límite izquierdo tiene apoyo gráfico dentro de la obra de Barthel. La otra edición tiene 000! en ese punto. El control anterior inmediato #10 lleva la variante 999h y está entre figuras que se acercan por debajo. Se incluyó la zona, pero se midió #9 como comparación de altura completa.

![I7. Los dos trazos en discusión están hacia la derecha, aproximadamente en las columnas 1372 y 1498 del recorte ampliado.](marcas/I7-calco.png)

**I8.** Tras el segundo 607 y antes de 090.076 hay un punto hacia x = 489 del recorte. Incluso subiendo el umbral a 160 la mayor columna tiene dos píxeles. En el texto tipográfico se imprimió una barra. El punto del PNG no permite decidir qué se vio en el objeto ni qué detalle se perdió al copiarlo.

![I8. Punto tras la figura incompleta y antes del nuevo grupo.](marcas/I8-calco.png)

**I10.** El trazo central, entre 059f y 280.076, tiene un perfil compatible con los dos controles. Las tres marcas aparecen cerca de las columnas 237, 603 y 963 de la ampliación. El centro se imprime como 1 y se codifica 999 en I.csv. La altura sola no permite cambiar el 1 por una barra. Los contornos de un signo estrecho podrían confundirse al reducir la imagen.

![I10. El trazo central corresponde al 001 del impreso.](marcas/I10-calco.png)

## Qué se pudo comprobar en la madera

Se usó como control general el [tramo de I3 ya localizado](relieve/I3-control.png). Para las tres líneas se recorrieron áreas amplias en los dos radios de la misma proyección de B26. Se exploró el orden de las figuras vecinas, no solo la presencia de un surco vertical. Las zonas se eligieron de forma aproximada por el sentido alterno de los renglones, la posición relativa en el calco y las distancias entre franjas en la malla. **Son zonas de búsqueda. Ninguna es una localización confirmada del signo.** No se trasladó la coordenada x por regla de tres.

| Sector aproximado | Origen UV y tamaño en muestras | Qué impide la decisión |
|---|---|---|
| [I7 radio 4](marcas/I7-busqueda-r4.png) · [radio 8](marcas/I7-busqueda-r8.png) | 50, 395 · 1390 × 203 | No se pudo seguir con seguridad 384 y 372 hasta el trío y la doble forma 076. |
| [I8 radio 4](marcas/I8-busqueda-r4.png) · [radio 8](marcas/I8-busqueda-r8.png) | 2220, 355 · 1600 × 188 | Se ve un surco curvo prominente. No se pudo colocar el par de 607 y el grupo 090.076 con respecto a él. |
| [I10 radio 4](marcas/I10-busqueda-r4.png) · [radio 8](marcas/I10-busqueda-r8.png) | 3420, 226 · 1400 × 206 | Hay trazos verticales pero no se recuperaron los dos flancos y las barras de control en una única alineación. |

El control de los dos flancos y una referencia próxima de B69 no se superó en ninguna ventana. Eso impide también usar las barras adyacentes como patrón de resolución en la malla. Para verificar la madera, el caso de mayor interés sigue siendo I7 desde 024.076 – 384 – 372 hasta 076.076t – 068. Una toma que muestre únicamente una raya sin estos vecinos seguiría siendo ambigua.

## Reproducir

Descargar el [PNG original](https://upload.wikimedia.org/wikipedia/commons/5/54/Barthel_I.png) y generar los PGM de [B26](relieveIT.md). Ejecutar con Node 18 o posterior desde la raíz.

```
node baston/controlBarrasI.js Barthel_I.png --verificar
node baston/controlBarrasI.js Barthel_I.png carpeta_PGM salida --verificar
```

La primera orden verifica las medidas. La segunda genera también las nueve imágenes. Se comprueban las huellas del calco y de ambos PGM. Los calcos se ampliaron por vecino más próximo, sin completar trazos. En los relieves se invierte x para I7 e y para I8 e I10.

Calcos de T. S. Barthel, 1958, reproducción de Wikimedia Commons, recortes y ampliaciones. Los seis relieves derivan de *Baston Rongo Rongo*, [MNHNcl, inventario 5499](https://sketchfab.com/3d-models/baston-rongo-rongo-99b909306182444d82ebcbd9f04ec8af), 2021, [copia en Zenodo](https://doi.org/10.5281/zenodo.10291413). Proyección, contraste, orientación y recortes de este proyecto, 2026. Licencia de los relieves [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).