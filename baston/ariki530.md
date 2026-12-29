# La prueba de ariki cambia al ampliar la familia

**B12 · 26 de diciembre de 2026** · [Plan](plan430.md) · [Extensión fijada](orden430.md#precisiones-para-el-contraste-de-títulos-de-b08) · [Programa](ariki530.js) · [Desplazamientos exactos](ariki530.json)

**El 530 estricto no identifica la palabra.** El grupo suelto en Tahua Aa2 queda cerca de *ariki*, y los tres grupos compuestos no. Si se cuentan los cuatro, una de cada tres rotaciones posibles de las líneas produce al menos un acierto. La señal mejora al ampliar la familia, pero se concentra en tres pasajes de la misma tablilla.

[Davletshin, 2012, pp. 100–102, nota 3 y adenda 4](https://doi.org/10.4000/jso.6658) sugirió la lectura de un título y propuso *ariki* tentativamente. Distinguió variantes de uniones en la serie 530–539 y revisó su propuesta para 021. La prueba amplia detecta la presencia de alguno de esos números. No convierte todas las formas en 530 sueltos.

### Resultados sobre las 83 líneas de la matriz oral

| Edición y selección | Grupos en línea con ariki / total | Aciertos locales | Media al desplazar | Fracción con al menos tantos aciertos |
|---|---:|---:|---:|---:|
| D1 y D2 por separado, 530 suelto | 1/1 | 1/1 | 0,13 | 12/90 |
| D1 y D2 por separado, 530 unido | 2/3 | 0/3 | 0,27 | 1 |
| D1 y D2 por separado, todos los 530 | 3/4 | 1/4 | 0,40 | 630/1.890 |
| D1, familia 530–539 | 8/9 | 4/9 | 1,02 | 1,13 % |
| D2, familia 530–539 | 9/10 | 4/10 | 1,07 | 1,51 % |
| D1, control 522 | 24/25 | 21/25 | 4,86 | 5,06 × 10⁻¹³ |
| D2, control 522 | 26/27 | 23/27 | 5,17 | 4,40 × 10⁻¹⁴ |

El control 522 se eligió por el antecedente de [R040](../iteraciones/hitos.md#r040). Sirve para comprobar la capacidad del método. No constituye un descubrimiento nuevo. El valor de la última columna es condicional al conjunto elegido, sin ajuste para todas las hipótesis de lectura del proyecto. Las ediciones reutilizan la misma voz.

Para cada línea se gira la lista oral de todas las maneras posibles, dejando fijos los signos y las ventanas recortadas en los extremos. Un grupo acierta si hay al menos un índice 48 en su ventana. Se combinan las distribuciones exactas de las líneas por convolución con enteros de precisión arbitraria. Una misma palabra puede acertar en más de una ventana. Se usa el margen fijado de dos segmentos y el centro de [B05](voz530.md), no la distancia más favorable de cada pasaje.

### Las cuatro coincidencias corresponden a tres expresiones

| Lugar gráfico | Centro previsto | Segmento que contiene ariki | Diferencia |
|---|---:|---:|---:|
| Aa2 g17 · 530 | 18 | 19 | +1 |
| Aa2 g19 · 539 | 20 | **el mismo 19** | −1 |
| Aa3 g72 · 535.020 | 79 | 77 | −2 |
| Aa4 g7 · 535.020 | 8 | 6 | −2 |

Ningún centro coincide exactamente. Las otras dos apariciones de 530 en Aa2 no aciertan. En Mamari Cb14 no aparece la palabra en toda la línea. Las tres expresiones de Tahua constan en los tramos X, XI y XII del [recitado impreso, pp. 186–187](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf). Las tres contienen *ko te ariki*. Los índices de los segmentos proceden de la matriz O, no de numerales del manuscrito.

**Discrepancia que afecta a la interpretación.** La [p. 44 del impreso](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf) da 530 – 022.678 – 539c’071 en Aa2. En Aa3 se lee 522y – 025 – 002 – 535’020, donde ambas matrices orales tienen 197 – 025 – 002 – 535.020. En Aa4 se lee 025 – 535 – 254.077, donde las matrices tienen 025 – 535.020 – 254.077. Además, Aa4 comienza con una lectura dudosa 535s que las matrices dejan ilegible. No es seguro asignar el mismo 535.020 a ambos pasajes. Debe preservarse el 522y de Aa3 como explicación rival, sin sustituir números en los datos publicados.

### Pruebas de especificidad fijadas antes de su cálculo

1. Contar una sola vez cada segmento de *ariki*, aunque lo alcancen varias ventanas, con los mismos desplazamientos para la familia. Mostrar los resultados al quitar Tahua completa y, como diagnóstico de localización, con márgenes cero y uno. No seleccionar el margen por el resultado.
2. En Aa3 y Aa4, 025 aparece cerca de los dos 535. Además, en Aa4 g12 hay otro 025 cerca de la expresión con *ariki* de W12. Reservar **toda Tahua** y buscar fuera de ella la palabra cerca de 025 frente a 530–539 y 522, sin variar el margen dos. Informar por separado los 025 sueltos y cualquier 025. No deducir la lectura de una ausencia de casos.
3. Comparar la proyección de los vecinos inmediatos en los tres pasajes. Mantener los grupos originales de O y medir por separado la lectura alternativa de 522y en la posición de 197 de Aa3, sin cambiar la longitud. La corrección hipotética solo prueba sensibilidad al catálogo.

Reproducción con `node baston/ariki530.js --verificar`. El archivo de resultados guarda las distribuciones grandes como cadenas decimales.
