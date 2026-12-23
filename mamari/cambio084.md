# R074 · El nombre de la tablilla no basta para elegir entre 084 y 056

[Predicciones](rangoHP.md) · [Programa](cambio084.js) · [Decisiones individuales](cambio084.json)

Se retiraron el recto 1 de H y P, el verso 4 de H y el verso 6 de P. El resultado contradice una sustitución obligatoria por tablilla.

| Matriz | H, prever 084 | P, prever 056 | Total | Elegir siempre 084 |
|---|---:|---:|---:|---:|
| D1 | 6/6 | 0/3 | 6/9 | 9/9 |
| D2 | 6/6 | 3/7 | 9/13 | 10/13 |

El control usa la frecuencia observada en la propia muestra restante. Mide el desequilibrio de la muestra. En ambas ediciones es más preciso que la regla por objeto. El denominador abarca solo los componentes identificados como 056 o 084. Las lagunas de P difieren mucho entre ediciones.

## Predicción de un centro sin restringir sus valores

Se buscó en la otra tablilla una posición única con el mismo vecino inmediato a cada lado. Los dos sentidos de una misma coincidencia se contabilizan una sola vez al describir los pasajes.

- **D1.** De seis salidas desde H, tres carecen de destino, una conduce a un cero y dos conducen a 078 y 162. Ninguna acierta. P carece de 056 en las líneas reservadas de D1.
- **D2.** De seis salidas desde H, dos carecen de destino, una tiene destinos múltiples, una falla con 078 y dos aciertan. De tres salidas desde P, una carece de destino y dos vuelven a las mismas dos posiciones. En total hay dos aciertos en tres parejas distintas con destino único legible. Con un vecino por lado se pueden emparejar pasajes no homólogos.

| Entorno | H | P | Límite |
|---|---|---|---|
| 020 _ 003 | Ha2, posición 71, 084 | Pa2, posición 65, 056 | El centro de P es 0 en D1. |
| 571 _ 730 | Hb9, posición 74, 084 | Pb11, posición 13, 056 | El inicio de Pv11 presenta una extensa laguna en D1. |

## Control en Q y otras tablillas

Solo D2 ofrece una ocasión adicional bajo los tres marcos completos de R073. En Qa1 posición 7 aparece `306 003 084 004 280`. El centro pertenece al par previsto. La [línea de Q](https://kohaumotu.org/Rongorongo_new/views/comp.php?item=Q#Qr01) muestra un cruce, rotulado 084!, rodeado de varios signos con marcas editoriales. El comienzo está incompleto en D1. Q pertenece a la misma tradición textual que H y P. Ninguna pieza ajena al trío ofrece una prueba con esos cuatro vecinos.

## Cotejo con el dibujo

Se usaron las dos filas del comparador de Spaelti (s. f.). En [Hr1](https://kohaumotu.org/Rongorongo_new/views/comp.php?item=H#Hr01) y [Pr1](https://kohaumotu.org/Rongorongo_new/views/comp.php?item=P#Pr01) se ven dos contrastes entre una forma cruzada 084a y una forma con tres trazos superiores y arco inferior 056. En el segundo, tras 009 244, D1 codifica el centro de P como 059. En [Hv4](https://kohaumotu.org/Rongorongo_new/views/comp.php?item=H#Hv04) y [Pv6](https://kohaumotu.org/Rongorongo_new/views/comp.php?item=P#Pv06) los rótulos entre 451 y 034 son 084a y 056a.

Hay un control conservado. En [Hv8](https://kohaumotu.org/Rongorongo_new/views/comp.php?item=H#Hv08) y [Pv9](https://kohaumotu.org/Rongorongo_new/views/comp.php?item=P#Pv09) las dos figuras cruzadas de 084 001 084 se mantienen. P también usa la forma cruzada. En [Pr2](https://kohaumotu.org/Rongorongo_new/views/comp.php?item=P#Pr02) y [Pv11](https://kohaumotu.org/Rongorongo_new/views/comp.php?item=P#Pv11) los tres 056 adicionales están rotulados 056a! y algunas partes de los dibujos difieren o faltan. El signo de exclamación se transcribe literalmente. Los aciertos computacionales dependen de la edición.

El sufijo de 084 en H podría distinguir los usos compartidos de aquellos que alternan. La idea surgió después de ver las imágenes. Se evaluará como descripción retrospectiva de los nueve lugares de H, manteniendo visibles las alternativas y las lagunas de D1.
