# Qué queda de la correspondencia al prescindir de la posición

[Programa](replica/sin_posicion.py) · [Predicciones y distribuciones completas](analisis/sin_posicion.json) · [Análisis anterior](analisis/replica_complementos.json)

El contraste histórico que omite la posición al puntuar conserva una ventana posicional durante el ajuste. M21 elimina esas dos fuentes de información. Se utiliza el [recitado de análisis](analisis/recitado_98.json) en las 83 líneas. Se mantiene su asignación a las líneas y los objetos. Se descartan los ceros gráficos y se conservan las 227 apariciones del código verbal cero (*ka*).

## Comparación por línea

| Información disponible | D1 | D2 |
|---|---:|---:|
| Posición en ajuste y evaluación | 78 | 78 |
| Posición solo en ajuste | 55 | 53 |
| Frecuencias por línea | 35 | 33 |
| Presencia por línea | 30 | 30 |

Las dos primeras filas proceden de la réplica previa. En las dos últimas cada línea es una lista de recuentos de componentes y otra de palabras. En la última se sustituye todo recuento positivo por uno, también al ajustar.

| Pieza reservada | Líneas | Frecuencias D1 / D2 | Presencia D1 / D2 |
|---|---:|---:|---:|
| Tahua | 16 | 5 / 6 | 1 / 2 |
| Aruku-Kurenga | 22 | 9 / 8 | 7 / 8 |
| Mamari | 28 | 13 / 11 | 13 / 13 |
| Keiti | 17 | 8 / 8 | 9 / 7 |

En cada partición la tabla de probabilidades se estima con las otras tres piezas. Para cada palabra de una línea se reparte su recuento entre los componentes de esa línea en proporción a la frecuencia del componente multiplicada por su probabilidad actual de producir la palabra. Se normalizan los totales por componente. Se empieza con pesos iguales y se hacen ocho iteraciones. La interpolación, el fondo para códigos nuevos, la media por palabra y el centrado por columna siguen el [modelo de referencia](replica/pruebas_metoro.py). Cada línea elige su máximo de forma independiente. No hubo empates a 10⁻¹².

## Referencia condicional

Se permutan las etiquetas de los recitados de cada pieza 20.000 veces con las predicciones fijas. La esperanza es un acierto por pieza. En el conjunto de las cuatro se registraron máximos de 14 y 12 con frecuencias y 13 y 13 con presencia. Los ajustes comparten datos. La suma es una referencia descriptiva condicionada a las predicciones, sin reentrenar sobre corpus permutados. No es un contraste global de cuatro experimentos independientes.

En B, C y E ninguna permutación por pieza igualó el resultado de esa pieza en las dos variantes y ediciones. En A, con frecuencias, hubo 30 y 3 de 20.000. Con presencia hubo 12.871 y 5.189. Con corrección de una unidad estos dos últimos valores dan *p* = 0,644 y 0,259. Son contrastes exploratorios, sin ajuste por multiplicidad, bajo intercambiabilidad de las etiquetas dentro de cada pieza. El resultado agregado oculta esa diferencia.

La prueba prescinde de las rayas **dentro de las líneas**. Persisten los cortes de línea, la tokenización, la composición verbal de las fórmulas, las decisiones de registro y la clasificación de los signos. Una correspondencia que sobrevive no identifica la causa de la regularidad ni certifica lecturas.

## Reproducción

Desde la raíz ejecutar `python -B articulos/metoro/replica/sin_posicion.py` con NumPy. Se usó un hilo de OpenBLAS. El programa coteja cada iteración con una enumeración escalar, comprueba la puntuación de códigos inéditos y verifica que invertir el orden interno o reunir todos los grupos de cada línea deja intactas las matrices de recuentos. La semilla y las distribuciones nulas se guardan en el JSON.
