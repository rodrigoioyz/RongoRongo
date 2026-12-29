# B444 · Ninguna palabra distingue de forma reproducible a 011

29 de diciembre de 2026 · [Criterio registrado antes del cálculo](planVocabulario.md) · [Programa](vocabularioOnce.js) · [Desglose por pieza, palabra y centro](vocabularioOnce.json)

La comparación principal encontró **161 códigos orales distintos en D1 y 152 en D2** en los segmentos asignados. Ninguno superó el criterio para ser acompañante de 011. El código con mayor ventaja para 011 cambia de una matriz a otra. La voz de Metoro es la misma en las dos.

## Qué se comparó

Para cada palabra se resta en cada línea la proporción de centros 001 que la reciben de la proporción de centros 011 que la reciben. Se suman las diferencias dando igual peso a cada línea. El signo positivo favorece a 011 y el negativo a 001. El contraste es relativo entre los dos códigos y sus compuestos. No mide la asociación de cada uno con *henua* frente al resto de la inscripción.

| Selección | Líneas D1 / D2 | Códigos orales D1 / D2 | Mayor ventaja para 011, código D1 / D2 | Candidatos retenidos |
|---|---:|---:|---|---:|
| Simples y compuestos, ±1 | 14 / 13 | 161 / 152 | 66 / 7 | 0 / 0 |
| Solo simples, ±1 | 7 / 6 | 94 / 84 | 2 / 44 | 0 / 0 |
| Simples y compuestos, exacto | 14 / 13 | 90 / 88 | 66 / 98 | 0 / 0 |
| Solo simples, exacto | 7 / 6 | 48 / 48 | 13 / 6 | 0 / 0 |

Los identificadores de esta tabla son **palabras del recitado**, no números de glifo. Quedan fuera el código 0 y los términos que no aparecen en los segmentos aceptados.

## Cuánto cambia la preferencia

En la prueba principal el máximo positivo es +2,766 en D1 y +2,281 en D2. En el control por inversión del signo de cada renglón, un máximo absoluto igual o mayor se alcanza en el 68,9 % y el 80,4 % de las combinaciones, respectivamente. La comparación incluye 16.384 y 8.192 combinaciones de signos. Las palabras de una línea se mantienen juntas.

| Forma oral | Suma D1 / D2 | Fracción de máximos iguales o mayores D1 / D2 |
|---|---:|---:|
| *henua* (6) | −2,704 / −2,098 | 0,731 / 0,894 |
| *fenua* (344) | −0,273 / −0,250 | 1 / 1 |
| *mea* (41) | −0,167 / −0,667 | 1 / 1 |

El aparente predominio de *henua* en 001 pierde estabilidad. Al restringir a los simples y exigir posición exacta, en D2 incluso cambia de signo. [B434](vozOnce.md) contaba aciertos brutos por centro y condicionaba el intercambio al renglón. Aquí cada línea pesa igual, por numerosos que sean sus centros. La forma *mea* tampoco permite probar o refutar la propuesta del color *meamea*.

Las líneas paralelas, el registro abreviado y el escaso número de piezas limitan la comparación. Los resultados son compatibles con una variante local, con una marca que el recitador no verbalizaba o con un significado restringido a ciertos compuestos. No justifican combinar los dos números en una transcripción diplomática.

Comprobación con `node cotejo/vocabularioOnce.js --verificar`.
