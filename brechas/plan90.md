# B1068 · ¿Puede cambiar 005 por 001 en una misma posición?

1 de enero de 2027 · [Serie anterior](guia89.md)

Hipótesis de partida. Una sustitución entre 005 y 001 sería especialmente informativa si el resto de la secuencia y las uniones gráficas se mantuviesen. Si las dos formas se distinguen por sus vecinos fuera de las copias conocidas, habría evidencia de selección por contexto. Ninguno de los dos resultados determina una pronunciación por sí solo.

Se excluyen A, B, C y E, Metoro y las glosas derivadas. Se utilizan los tramos de [B1021](marcas85.cjs) y [las fuentes públicas de B1029](guia85.md#cómo-reproducir-la-serie). En los análisis por familia se reúnen H/P/Q y G/K. Se mantienen separadas las ediciones. Las pruebas previas de [retorno de una fórmula](../signo028/retorno.md), [posición baja de 001](../variantes/posicion.md), [inserción de 001](huecos87.md) y [vecino 099](vecino89.tsv) no se harán de nuevo.

## Comparación directa

- Prueba principal en RRC literal. Comparar componentes 001 y 005 entre objetos con dos vecinos idénticos a cada lado y el mismo patrón de uniones en la ventana. Se exigen al menos tres códigos distintos en los cuatro flancos. Se retira del marco todo soporte con más de una posición candidata. Contar también los marcos en los que el centro se conserva, para saber cuántas oportunidades hay de observar un cambio.
- Sensibilidad con uno y tres vecinos, sin uniones, con todos los casos incluso repetidos, y con los cortes asimétricos 1+3 y 3+1. Con un vecino por lado se exigen dos valores distintos. Revisar si los vecinos repetidos cambian el resultado. Comparar RRCn, T, D1 y D2. En T, separar las grafías bajas de las demás. Comprobar la longitud del entorno compartido y el punto donde se rompe.
- Comprobar por separado si se intercambian los signos bajos en la misma tablilla. Dos posiciones de un mismo renglón no son dos testimonios independientes.

## Prueba de transferencia

Se reserva cada familia completa por turno. Fuera de ella, para cada posible vecino inmediato, se pregunta si aparece proporcionalmente más con 001 o con 005. Se predice el centro en la familia reservada usando solo la izquierda, solo la derecha y ambos vecinos juntos. Se exige que el entorno figure en al menos dos familias de entrenamiento. Se enmascaran como una sola categoría los propios 001 y 005 cuando son vecinos. Los empates y entornos desconocidos quedan sin decisión. 

Se medirá la media de aciertos por clase, dando medio acierto a la abstención. Se publicará la cobertura aparte. Comparar con 999 permutaciones que conserven los recuentos por objeto y posición dentro del grupo (suelto, inicial, interior o final). En RRC literal se corregirá por las tres pruebas tomando en cada sorteo el máximo de sus tres resultados. Nivel de referencia de 0,05. Como control de dependencia, retirar H/P/Q por completo. Como control editorial, cotejar el sentido del resultado en las otras ediciones. No se interpretarán como réplicas independientes ni se supondrá que una diferencia de frecuencia entre posiciones equivale a gramática.

El análisis lingüístico exigirá documentación de la forma en rapanui independiente de su asociación a un glifo. Se comprobará si el valor del catálogo coincide con la etiqueta del autor antes de trasladar una lectura. Las exploraciones que surjan del cotejo se distinguirán de las pruebas previstas.
