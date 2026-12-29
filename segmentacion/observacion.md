# B631 · Panel para revisar el calco sin etiquetas de la edición

29 de diciembre de 2026 · [Auditoría](../auditoria/README.md) · [Protocolo](plan.md)

**Estado pendiente de dos registros humanos independientes.** Están fijados el material, los órdenes de presentación y el procedimiento de comparación. No se ha contado una prueba informática como dictamen de un lector.

## Para quien coordina la revisión

1. Descargue [panel.html](panel.html) como archivo y el [PNG original](https://upload.wikimedia.org/wikipedia/commons/5/54/Barthel_I.png) de [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Barthel_I.png). Entregue solo estos dos archivos a cada persona, sin la transcripción ni las predicciones. Asigne el turno A a una y B a la otra. El panel se abre localmente y verifica la huella del PNG. No transmite las respuestas.
2. Hay 63 ventanas de 45 columnas por cada una de las 14 líneas. Cada vista ocupa 41 filas de píxeles y se amplía nueve veces sin suavizado. El inicio vertical se sitúa veinte píxeles por encima del centro de B628, salvo en la última línea donde se desplaza un píxel hacia arriba para quedar dentro de la imagen. La presentación oculta las coordenadas globales. Las semillas 628 y 629 barajan las mismas 882 ventanas. El comando de posiciones devuelve los dos órdenes, que deben conservarse fuera de la vista del observador.
3. Cada persona registra el eje de una o varias rayas claras o dudosas, una ausencia o una ventana no evaluable. Al cambiar de fragmento se conserva la respuesta confirmada en memoria. Para hacer una pausa se descarga el registro y luego se carga con el mismo turno. No se debe compartir entre participantes. Las posiciones recortadas por los bordes pueden generar dudas. Se conservarán en lugar de atribuirles ausencia.
4. Con los dos archivos completos se contrasta la presencia de posibles rayas en cada ventana. El resultado guarda cada columna y la confianza individual. Una coincidencia de ventana no implica la misma raya. Revisar las posiciones, los ejes próximos a bordes y los desacuerdos antes de confrontar el resultado con los registros de B620. El gran número de ventanas sin trazo puede inflar el porcentaje bruto de acuerdo.

```sh
node segmentacion/observadores.cjs --posiciones > posiciones.json
node segmentacion/observadores.cjs trazos-A.json trazos-B.json > cotejo.json
node segmentacion/observadores.cjs --prueba
node segmentacion/probarPanel.cjs ruta/Barthel_I.png
```

[Comparador](observadores.cjs) · [Prueba de la lógica del panel](probarPanel.cjs) · [Diseño anterior al barrido](planCalco.md)

Se probaron los dos órdenes, la detección de entradas incompletas, la asignación de coordenadas, 882 pasos del primer turno y la reanudación con datos sintéticos en memoria. Queda pendiente la prueba de uso con personas. La pantalla no revela posiciones de la edición, aunque un especialista podría reconocer un dibujo. Un acuerdo sobre el calco seguirá siendo un acuerdo sobre una representación de Barthel.
