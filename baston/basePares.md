# La misma base en el cierre simple y en el arranque con 076

**B92 · 27 de diciembre de 2026** · [Plan B90](planInverso.md) · [Código](basePares.js) · [Campos individuales y concordancia con el impreso](basePares.json)

**048 ofrece el contraste más limpio.** En I9 se lee 631 – 048, luego una barra y 690.076. En I6 e I8 una barra precede directamente a 048.076. Ninguno de esos tres 048 está en una pareja de dos campos 048 simples. La misma base puede cerrar sin 076 y ocupar el comienzo con 076. Esto apoya analizar la posición y la copia por separado.

**Para 280 la comparación queda incompleta.** I10 tiene 280 al final antes de una barra. Seis campos más tarde aparece 280.076. La marca inmediatamente anterior es la quinta barra del CSV de esa línea, pero el [impreso de Barthel, p. 73](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=83) tiene un 001. Es exactamente la discrepancia de [B70](conciliarBarras.md) que la [comparación del relieve de I10](controlBarrasI.md) no pudo resolver. No se cuenta ese arranque como confirmado por las dos fuentes.

![Calco de I10 con dos barras de control y el trazo central discutido, recorte de B71](marcas/I10-calco.png)

## Todas las bases de las seis parejas finales

Se contaron todos los campos con la base sola o con 076 como único añadido, conservando las letras. Las columnas de barras comunes cruzan cada marca con la misma posición y los mismos flancos en el registro de B70. Las cantidades de formas son las del [CSV de De Souza](https://github.com/jgregoriods/santiago-staff/blob/ac2f977e5a2216f9dcff2699b19578f9e9ac85fc/data/I.csv). Se cuentan copias individuales.

| Base | Sola | Con 076 | Sola antes de barra común | Con 076 después de barra común | Con 076 después de barra solo en CSV |
|---|---:|---:|---:|---:|---:|
| 048 | 9 | 4 | 1 | 2 | 0 |
| 280 | 10 | 6 | 1 | 0 | 1 |
| 023 | 10 | 4 | 1 | 1 | 0 |
| 631 | 5 | 0 | 1 | 0 | 0 |
| 724 | 3 | 0 | 0 | 0 | 0 |

Ninguna de estas cinco bases se encuentra con 076 inmediatamente antes de una barra del CSV o simple inmediatamente después. Al retirar las letras se añade un 048f en I10, campo 132, seguido de **076 separado**. No pasa a la cuenta de compuestos. No hay formas dudosas clasificadas dentro del conjunto definido. Esto no descarta dudas sobre el trazo de una barra vecina o sobre la agrupación de signos.

### El control más próximo a la propia duplicación

**023** termina por duplicado en I6, campos 61–62, justo antes de una barra. En I3, campo 68, **023.076** viene justo después de otra barra. Ambas fronteras constan en las dos fuentes. Esto muestra en una base de control una pareja final delimitada y la misma base como parte de un comienzo. Al cambiar la línea y los vecinos también pueden cambiar el sentido y la clase de palabra.

Al liberar los dos extremos y conservar únicamente cada Y y la base Z del par siguiente, se recuperan solo los seis pares originales. En ninguno se añade 076 a una de sus copias. Tampoco se recupera una versión con un único Z tras el mismo Y. En particular, 001V – 048 y 211s – 048 solo se observan con otra copia de 048, y 022f – 280 solo con otra copia de 280. El resultado es el mismo omitiendo las letras. Las seis secuencias se escogieron precisamente por su duplicación, por lo que no se puede calcular con ellas una probabilidad general de que Y imponga repetir Z.

### Alcance

La dirección observada en [B36](funcion076B.md) reaparece con 048 y con el control 023. Para 280 solo una parte es segura. La forma de la entrada y los límites escritos favorecen que el **compuesto que termina en 076** señale el comienzo de otra unidad cuando sigue a una pareja en estos pasajes. No se deriva que 076 sea una palabra concreta, una marca de plural ni el sonido de la repetición.

Ejecutar `node baston/basePares.js I.csv --verificar`. El programa comprueba el CSV con B70 y lee los seis modelos de B87. Las referencias a las páginas del recitado en B89 y B91 se ajustaron para distinguir la paginación del manuscrito de la del libro.