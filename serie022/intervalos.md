# R199 · Qué se repite en la serie de 022

23 de diciembre de 2026 · [Criterios](plan.md) · [Cálculo](graficos.js) · [Matrices archivadas](../experimentos/Viento_lluvia.js)

**Tahua (A) y la Gran San Petersburgo (P) conservan el mismo tramo final de cinco intervalos en ambas ediciones.** El último contiene 553. Los ocho anteriores constituyen una hipótesis de enumeración. Que sean ocho nombres y que 553 sea su cierre todavía requiere demostración.

## Cómo se hizo el corte

Se busca 554 en Aa1, Pr5, Hr5–6 y Qr5. En D2 las siglas de las tres últimas son Pa5, Ha5–6 y Qa5. Se toma 022 en A y el par contiguo 015 022 en P, H y Q. «Intervalo» designa todo lo situado entre dos marcas consecutivas. No se asigna a la marca el valor de inicio ni el de final de palabra. La inspección se detiene en el primer componente desconocido, el fin de las líneas elegidas o la décima marca, que es la última en P. El siguiente 022 de Aa1, ya entre grupos con 065, queda fuera del tramo comparable. Es G43 en D1 y G45 en D2.

| Pasaje | Marcas D1 / D2 | Intervalos cerrados D1 / D2 | Límite de la comparación |
|---|---:|---:|---|
| A | 10 / 10 | 9 / 9 | 553 entre las marcas 9 y 10 |
| P | 10 / 10 | 9 / 9 | Mismo cierre gráfico que A |
| H | 6 / 8 | 5 / 7 | D1 pierde el 022 tras 008 006 015. D2 ofrece una restitución más larga |
| Q | 4 / 4 | 3 / 3 | Queda 008 al final del renglón, sin otro delimitador en la ventana |

En D1 el corte en Pr5 pasa por el interior de G58, `008.006.015`. En D2 son dos grupos. Si se prohíbe dividir grupos, D1 pierde esa marca y une los intervalos 7 y 8. Las matrices son dos ediciones, no dos testimonios físicos nuevos.

## Comparación por orden

Cada celda enumera componentes. Se omiten las uniones gráficas para comparar secuencias, con el cambio de orden de D2 tras la barra. El emparejamiento de las cuatro primeras filas es provisional.

| Intervalo | P | A | Coincidencia de todos los componentes |
|---:|---|---|---|
| 1 | 386 008 110 / 008 386 110 | 551 061 | No |
| 2 | 081 061 027 | 552 | No |
| 3 | 081 061 013 | 551 | No |
| 4 | 008 061 200 | 301 082 | No |
| 5 | 008 451 | 008 451 | Sí |
| 6 | 005 008 / 008 005 | 005 008 / 008 005 | Sí |
| 7 | 008 006 | 008 006 | Sí |
| 8 | 008 004 064 | 008 004 064 | Sí |
| 9 | 553 | 553 | Sí |

El intervalo 5 ilustra la diferencia de agrupación. En A los dos componentes forman un grupo y en P están separados. El 553 de A y el de P son las dos únicas apariciones de ese código en cada matriz. También hay un 554 en Pb4 de D2, seguido de 311. Un 554 aislado no basta para reconocer la serie.

## La racha de ocho

| Criterio en las primeras ocho posiciones | P, presencia D1 / D2 | P, al inicio D1 / D2 | A, presencia D1 / D2 |
|---|---:|---:|---:|
| Solo 008 | 6 / 6 | 4 / 6 | 4 / 4 |
| 008 u 081 | 8 / 8 | 6 / 8 | 4 / 4 |
| Añadir 082 | 8 / 8 | 6 / 8 | 5 / 5 |
| Añadir también 551 | 8 / 8 | 6 / 8 | 7 / 7 |
| Añadir además 552 | 8 / 8 | 6 / 8 | 8 / 8 |

En P, 008 está en 1 y 4–8. La racha literal más larga es de cinco. Para cubrir los ocho basta admitir 081. La posición inicial depende del orden que cada editor asigna al interior de los compuestos. En A, fusionar cinco códigos solo para obtener ocho aciertos sería circular.

## Control en las demás líneas

Se buscaron secuencias contiguas en el orden de cada matriz, dentro de cada renglón, sin saltar daños. De 286 apariciones de 022 en las 244 líneas de D1, solo 20 tienen 015 inmediatamente antes. En D2 son 22 de 301 en 338 líneas. **Todos esos pares pertenecen al pasaje paralelo de P, H y Q**. La diferencia de dos está en H. La secuencia es útil para localizar esta familia. La muestra no aporta otra familia independiente que defina su significado.

Para repetir los recuentos, ejecutar `node serie022/graficos.js` desde la raíz con Node.js. La salida incluye los límites de cada intervalo y las ubicaciones de las coincidencias. G58.3 significa tercer componente del grupo 58. Se preservan los límites entre renglones en las búsquedas generales. Solo se concatena H5–H6 al extraer los intervalos.
