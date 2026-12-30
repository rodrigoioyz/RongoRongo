# B627 · La predicción de 076 no supera el control entre familias

29 de diciembre de 2026 · [Auditoría](../auditoria/README.md) · [Protocolo](plan.md)

La prueba [fijada antes del cálculo](planExterno.md) da **0,5767** de AUC entre familias. De 4.999 rotaciones, 608 igualan o superan ese valor, con cola corregida **0,1218**. El resultado no alcanza el umbral de 0,05. El diagnóstico interno de I no permite proponer una regla general para restaurar 076.

## Cobertura real

En D2 fuera del Bastón hay 9.015 intervalos. Se retiran 1.064 por calidad o código excluido, 17 por un flanco vacío tras ocultar 076 y 10 por un 076 interno, inicial o múltiple en el grupo derecho. De los 7.924 sitios elegibles solo 69 son positivos. Hay 1.123 sitios en 34 líneas con las dos clases, repartidas entre nueve objetos y siete familias operativas. Las líneas restantes no aportan comparaciones. Un objeto sin contraste no recibe una AUC ficticia de 0,5.

| Familia operativa | Finales en sitios elegibles | Líneas con contraste | AUC |
|---|---:|---:|---:|
| A | 4 | 3 | 0,8023 |
| T | 16 | 8 | 0,7347 |
| B | 7 | 3 | 0,6689 |
| S | 1 | 1 | 0,5909 |
| H/P/Q | 12 | 8 | 0,5191 |
| G/K | 27 | 9 | 0,4367 |
| E | 2 | 2 | 0,2843 |

Las puntuaciones extremas de A, E y S descansan en muy pocos ejemplos. K no tiene contraste y en H/P/Q se promedian primero los objetos. El intervalo central de la referencia es 0,3749–0,6274. Es una distribución de rotaciones, no un intervalo de confianza para la lengua.

## Controles publicados aun cuando discrepan

| Condición | AUC |
|---|---:|
| Solo lado izquierdo | 0,5113 |
| Solo lado derecho | 0,5849 |
| Sin G/K ni T | 0,5731 |
| Vecinos nunca vistos juntos en I | 0,5716 |
| Una base a la derecha al retirar 076 | 0,5630 |
| D1, seis familias con contraste | 0,4731 |

D2 Gb da 0,4792 y Tb da 0,7347. Retirando las ventanas en disputa fijadas de antemano quedan 0,4812 y 0,7365. En D1, Gv da 0,4360 y T no está disponible. El contraste entre T y el reverso de G merece conservarse como observación exploratoria. **No** basta para proclamar dos gramáticas, una lectura de T o una excepción confirmada. D1 difiere en cobertura y codificación, y ambas matrices comparten material.

[Programa](externo.cjs) · [Resultados con todas las líneas y objetos](externo.json) · [Casos en que la edición cambia la pregunta](ediciones.md)

Para exportar las 15.392 filas de ambas matrices, ejecutar desde la raíz `node segmentacion/externo.cjs ruta/I.csv --sitios`. El ordinal g es el del grupo derecho dentro de su propia matriz. Las columnas a y b conservan las secuencias numéricas previas al enmascaramiento. Los códigos de las dos matrices no se igualan por ordinal.
