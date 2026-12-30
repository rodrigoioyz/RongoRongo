# B420 · La palabra, el artículo y el lugar donde se cortó el recitado

29 de diciembre de 2026 · [Plan](planHenua.md) · [Programa](articulo.js) · [Tablas por línea](articulo.json)

**La asociación más consistente de 001 se da con la palabra *henua*.** El recitado conserva esa señal al retirar todos los segmentos formados únicamente por *te henua*. En cambio, saber que hay 001 cerca no basta para predecir si *henua* llevará *te* ni dónde acaba el segmento. Esto limita la lectura fija de ambas palabras. Deja abiertas una asociación léxica convencional y una denominación aprendida por Metoro.

## El dato editorial que altera la interpretación

De las 358 expresiones conservadas que contienen *henua*, 80 son exactamente *te henua*. De estas, **79 proceden del tramo de registro abreviado**. En las primeras dos tablillas hay 190 expresiones con *henua*, de las que solo una, en Aa6, se reduce a *te henua*. En Cb1 hay dos con la palabra y ninguna de esas dos es un segmento de solo dos palabras. En el resto de C y en E son 79 de 166. Esta división sigue [R217](../mamari/registroJaussen.md) y la advertencia de [Jaussen recogida por Guy, p. 128](https://doi.org/10.3406/jso.1999.2083). No se separa el efecto del anotador de la tablilla, del orden de recitación o de cambios en la actuación de Metoro.

Por eso los 41 y 40 aciertos de [B416](posicion.md) no demuestran que el texto anterior al contacto incluyera una expresión fija de dos palabras. En la primera parte del registro no hay una sola línea que permita comparar esa forma exacta cerca y lejos de 001 entre segmentos con *henua*.

## Conservar la palabra y cambiar la pregunta

Se toma cada expresión oral una vez. Se define como cercana si queda a un segmento o menos de alguna cabeza 001 según la proyección de B416. La referencia fija dentro de cada línea el número de expresiones admisibles, el número de cercanas y las que cumplen la propiedad examinada. La columna esperada suma esos productos de proporciones por línea. Se informa D1 / D2.

| Qué se busca y entre qué expresiones | Cerca | Lejos | Aciertos cercanos esperados | Líneas informativas |
|---|---:|---:|---:|---:|
| *te* inmediatamente antes de *henua*, entre las que contienen *henua* | 114/135 y 110/132 | 180/223 y 184/226 | 109,45 y 107,66 | 26 y 26 |
| Solo *te henua*, entre las que contienen *henua* | 41/135 y 40/132 | 39/223 y 40/226 | 36,52 y 34,93 | 16 y 16 |
| Solo *te henua*, entre las que ya incluyen esa secuencia | 41/114 y 40/110 | 39/180 y 40/184 | 40,04 y 38,29 | 11 y 11 |
| *henua* como segunda palabra, entre las de dos palabras que empiezan por *te* | 41/95 y 40/94 | 39/342 y 40/343 | 29,76 y 29,76 | 20 y 21 |
| *henua* al retirar la expresión exacta de dos palabras | **94/523 y 92/528** | 184/3.618 y 186/3.613 | **46,03 y 46,34** | 55 y 56 |

En el último control, el exceso se ve en 38 líneas frente a 17 en la dirección contraria en D1, y 40 frente a 16 en D2. **Solo con B y A**, fuera del registro abreviado, quedan 66 casos cercanos en cada edición frente a 26,88 y 27,41 esperados. Por tanto la asociación con el vocablo no depende de contar los segmentos breves de C y E.

La secuencia exacta entre todas las expresiones con la palabra ofrece un indicio modesto a distancia uno en D2 (cola bilateral 0,027 frente a 0,072 en D1). Desaparece al exigir la posición exacta o al ampliar a dos. Al condicionar a que las dos palabras ya estén juntas, las colas son 0,766 y 0,379. Para la presencia de *te* ante *henua* dan 0,115 y 0,483. Se han examinado varios contrastes.

**Control adicional.** Al retirar incluso las frases largas que contienen la secuencia *te henua*, quedan 21 y 22 aciertos de *henua* frente a 9,89 y 10,38 esperados. El exceso se concentra en pocas líneas. Hay 14 líneas a favor y 16 en contra en ambas ediciones, así que este último resultado agregado no es uniforme. Ausencia de la secuencia no implica que falte todo determinante.

## Comprobación y límites

Los identificadores orales 3 y 6 son *te* y *henua*. La prueba usa la [capa principal](../baston/notasRecitado.md). Cuando una expresión contiene varias menciones se pregunta si al menos una cumple la condición. Se combinan distribuciones hipergeométricas por línea y se suman probabilidades de valores al menos tan distantes de la media como el observado. Esta referencia supone intercambiabilidad dentro de la línea y no reproduce la dependencia de los estribillos. Las colas son exploratorias. Las dos ediciones comparten material.

En la raíz del repositorio ejecutar `node cotejo/articulo.js --verificar`. En el JSON cada tabla por línea contiene aciertos cercanos, fallos cercanos, aciertos lejanos y fallos lejanos. El campo sustantivo designa la segunda palabra de la prueba, sin clasificar gramaticalmente todas las alternativas.
