# R208 · Encontrar los límites sin buscar 554 ni 553

23 de diciembre de 2026 · [Programa](limites022.js) · [Nueve intervalos de R199](intervalos.md) · [Dibujos del paralelo](formas.md)

**Las dos secuencias más largas de 022 se pueden localizar sin mirar 554, 553 ni el recitado.** Al recuperar los códigos ocultos, las dos empiezan inmediatamente después de 554. El último intervalo de las dos contiene solo 553. Esto permite situar los extremos de un pasaje compartido. La función lingüística de esos signos queda abierta.

## Qué cambia respecto de R199

En R199 se partía de 554 y se imponía un máximo de diez marcas por comparación con P. Aquí se recorren todos los renglones de D1 y D2 sin un tope de marcas ni una posición de partida. Se sustituyen todos los componentes conocidos por un mismo símbolo provisional excepto 015 y 022. Las posiciones desconocidas interrumpen la secuencia. No se consulta la voz.

Se busca una misma marca, 022 solo o 015 022, que vuelva después de uno a tres componentes. Las apariciones contiguas sin intervalo no cuentan como dos marcas de esa cadena. Se usa el orden de los componentes aunque pertenezcan a un grupo compuesto. Se conoce de antemano la forma del pasaje y por eso es una comprobación retrospectiva de los límites. Ocultar los códigos evita que el programa los use para decidir el corte.

## Resultado al retirar la máscara

| Texto | Marcas D1 / D2 | Antes de la primera | Último intervalo cerrado | Después de la última |
|---|---:|---|---|---|
| Aa1 | 10 / 10 | 554 | 553 | 065 |
| Pr5 / Pa5 | 10 / 10 | 554 | 553 | 067 |
| Hr5–6 / Ha5–6 | 6 / 8 | 554 | 005 con 082 / 008 004 064 | 008 / 005 |
| Qr5 / Qa5 | 4 / 4 | 554 | 551 200 | 008 |

Las dos primeras filas se recuperan sin unir ningún renglón. En H se ilustra además la unión conocida entre H5 y H6. Esta unión se hizo solo para la comparación de las copias. El fragmento más largo de H sin unir renglones alcanza tres marcas en D1 y cinco en D2. H no permite reponer un 553 con seguridad. Q5 se detiene tras 008. Los otros dos tramos de cuatro marcas, Ab3 y Q8, tienen antecedentes distintos de 554.

El intervalo de una a tres posiciones se eligió a partir de R199. Si el máximo sube a cuatro o seis, las dos series de diez siguen teniendo los mismos extremos. Si baja a dos, se dividen y la mayor conserva ocho marcas en A. La detección depende de admitir las expresiones de tres componentes.

## ¿Qué parte pertenece al marco?

| Supuesto | Efecto |
|---|---|
| Cada marca cierra la expresión anterior | 554 y 553 ocupan lugares simétricos. Cada uno está seguido de su marca y entre ellos quedan ocho expresiones. |
| Cada marca abre la expresión siguiente | 554 queda fuera de los intervalos. 553 puede ser una novena entrada. La última marca precede a 065 en A y a 067 en P. |
| Solo se cuentan los intervalos entre dos marcas | Se obtienen nueve intervalos cerrados. El recuento no obliga a escoger una de las dos direcciones. |

La primera lectura es económica para comparar las dos versiones. La segunda permite que la fórmula continúe con otra expresión. Hace falta reconocer el mismo comienzo o final en **otra familia textual** para demostrar una función general. La aparición adicional de 554 en Pb4 de D2 precede a 311.

## Control de otros códigos

Se dejó que cada componente de cada línea funcionara como marca simple, con uno a cuatro elementos intermedios, sin unir líneas. El máximo de cuatro permite que 015 quede dentro de los intervalos de 022 en P. En ambas ediciones, 003 alcanza 16 marcas en Ab5 y 076 alcanza 13 en Ia13. En P5 el propio 015 alcanza once porque incorpora el 015 posterior a 067. Por tanto, diez repeticiones no bastan para identificar el tipo de contenido. Lo que distingue a A y P en esta comparación es que conservan 022, los dos extremos y los cinco últimos intervalos en el mismo orden.

## Una interpretación histórica que conviene separar

[Barthel, 1958, p. 279, notas 3 y 11](https://kohaumotu.org/Rongorongo/Barthel/Barthel_259-291.pdf#page=21) propuso tentativamente la puesta del sol para 554. También relacionó 22f con *tapa* y con la acción de contar en un ejemplo de Aa7. Son propuestas distintas. La recuperación de los extremos por repetición no prueba una puesta de sol, un amanecer, una unidad de tiempo ni una lista de nombres. Tampoco proporciona una lectura para 551.

Ejecutar `node serie022/limites022.js`. La salida conserva los intervalos, los índices de componentes contados desde uno, las frecuencias por longitud y el control de todas las marcas con al menos ocho repeticiones.
