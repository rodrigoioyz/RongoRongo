# Dos predicciones y una prueba fuera de los ejemplos

**R228 y R229 · 24 de diciembre de 2026**

[Protocolo previo](https://github.com/rodrigoioyz/RongoRongo/blob/d5119ee18750a8924ec6d1e7f250faeed59e3b34/inventario/protocolo430.md) · [Código](prueba430.js) · [Datos por intento](prueba430.json) · [Origen de las matrices](cotejo.md)

## R228

### P registra 420 en la posición reservada

La ventana exacta de ocho vecinos no aparece en P. Al ocultar el centro hay un único máximo de siete coincidencias en ambas ediciones. La discrepancia está dos componentes a la derecha. Los grupos se cuentan desde 1 y el punto en la coordenada indica el componente dentro del grupo.

| Línea D1 / D2 | Izquierda | Centro | Derecha | Grupo D1 / D2 |
|---|---|---|---|---|
| Hr3 / Ha3 | 551 003 600 003 | **430** | 381 072 450 052 | 43 / 43 |
| Pr3 / Pa3 | 551 003 600 003 | **420** | 381 **117** 450 052 | 36.2 / 35.2 |
| Qr3 / Qa3 | 551 003 600 003 | **630** | 381 072 450 052 | 31 / 31 |

El pronóstico 430 para P falla en el locus alineado. Si se exige literalmente la ventana de ocho vecinos, el blanco queda fuera del recuento. En P la matriz une 003 con 420, mientras H y Q unen 003 con 600. Es una diferencia de segmentación que se pierde al aplanar. El otro 072 anterior a la serie también corresponde a 117 en P. Se documentan ambas diferencias sin modificar el criterio.

### En Q falta la posición esperada

Se predijo 631 entre dos pares 065 001. El contexto completo no existe en Q. Al ordenar por el bloque de la derecha se advierte el peligro de aceptar el primer 631 visible.

| Copia | A | Separador | B buscado | Separador | C | Grupo con 244 | Tramo intermedio | D | Ancla |
|---|---|---|---|---|---|---|---|---|---|
| H, D2 | 430 | 065 001 | **631** | 065 001 | 630 | 720.244.381 | 002 | 631 | 099 721 022 |
| P, D2 | 431 | 065 001 | **431** | 065 001 | 431 | 076.244 | 430.430 002 | 431 | 099 721 022 |
| Q, D2 | — | — | **—** | 065 001 | 631 | 000.244 | 381 002 | 631 | 099 721 022 |

A–D son posiciones locales dentro de este tramo. En Q se propone la alineación que conserva el orden y la cercanía a 244 y 099 721 022. El inicio de Qa2 encaja a partir del segundo separador. Los centros g3 y g7 corresponden así a C y D. En D1 faltan incluso esos centros. La raya significa que no hay posición alineable en el renglón, 000 indica componente indeterminado. La alineación no prueba si el pasaje se perdió o fue omitido. El resultado para B es **no evaluable**. D vuelve a mostrar 431 frente a 631, pero está en la misma línea excluida y no cuenta como tercer pasaje.

## R229

### ¿Se puede anticipar un cambio en otro lugar?

Se excluyeron las líneas 2 y 3 del recto de H, P y Q tanto del origen como del destino. Cada componente elegible se compara con cada otra pieza de su familia. Se busca sobre todos los renglones permitidos de esa pieza, sin cruzar cortes. Se cuentan las coincidencias legibles en seis distancias fijas. Los márgenes y los huecos no puntúan. Se necesitan cuatro aciertos, al menos uno por lado y un máximo único. Solo entonces se revela el centro. Los dos sentidos de un mismo par de coordenadas se agrupan una vez.

| Etapa | D1 | D2 |
|---|---:|---:|
| Centros de partida | 51 | 55 |
| Intentos dirigidos | 90 | 98 |
| Apoyo insuficiente | 65 | 70 |
| Empate con apoyo suficiente | 1 | 1 |
| Mejor posición única | 24 | 27 |
| Pares de posiciones tras unir recíprocos | 16 | 17 |
| Con centro ilegible | 3 | 2 |
| **Pares legibles** | **13** | **15** |
| Aciertos al cambiar 4 ↔ 6 y conservar el final | **0** | **0** |
| Aciertos al copiar el mismo código | **9** | **10** |
| Otro código | 4 | 5 |

Son comparaciones entre copias. Por ejemplo, la misma posición de H, P y Q en la línea 6 produce tres pares. No se interpretan los recuentos como ensayos independientes ni se suman ediciones. Una coincidencia de cuatro flancos puede también ser accidental. En el subconjunto de centros legibles con seis coincidencias, tampoco hay un solo cambio previsto.

**432 ↔ 632 queda sin prueba.** 632 solo figura en el Bastón de Santiago (Ia06 g83 en D1 e Ia6 g79 en D2). En estas familias 432 figura en Gv6 / Gb6 g1, donde falta el flanco izquierdo. Un inventario sin oportunidad de contraste no refuta una correspondencia.

El resultado aconseja mantener separados los cuatro códigos. La regla automática pierde frente a conservar la identidad y falta demostrar que el cambio que sí se observa tenga un efecto lingüístico.

### Reproducción

Desde la raíz, con Node.js 18 o posterior, ejecutar `node inventario/prueba430.js --verificar`. Sin el argumento se imprime el JSON. El programa solo descomprime las matrices del archivo fuente tras revisar su huella. En `salidas` se conserva cada intento, en `lista` cada par con su pronóstico y en `tramos` los grupos antes de aplanarlos. Los vecinos más próximos sin una ventana exacta son una ayuda de lectura y quedan fuera del criterio estricto.
