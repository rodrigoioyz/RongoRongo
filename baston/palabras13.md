# Qué palabra distingue las líneas y cuál sobrevive cerca de la figura

**B338–B340 · 28 de diciembre de 2026** · [Inventario y glosas](variantes13.md) · [Programa](variantes13.js) · [Datos por posición](variantes13.json)

## B338 · Líneas completas y asignaciones alternativas

La unidad es la línea con recitado. Se usan las cinco líneas de [B335](variantes13.md) y la [capa principal de B333](notasRecitado.md). Se buscan, entre todos los códigos orales, los presentes en **cada línea de una serie y en ninguna de la otra**. Se conserva Cb2 entera para no tratar sus dos finales como dos líneas. Luego se compara la posición de cada candidato con el centro proporcional de cada signo, calculado desde uno como 1 + piso((G − 0,5) × longitud del recitado / número de grupos). Se da la distancia mínima absoluta, en segmentos, sin mover la correspondencia para mejorarla.

| Serie | Única forma que la separa por línea | Posiciones W | Distancia D1 | Distancia D2 |
|---|---|---|---:|---:|
| V13 · Br5 | *rima* (70) | 20, 29, 31 | 17 | 17 |
| V13 · Er4 | *rima* | 27 | 14 | 12 |
| V13 · Ev6 | *rima* | 2, 3, 15, 26, 38 | 3 | 3 |
| 13 · Bv3 | *pua* (121) | 24 | 25 | 24 |
| 13 · Cb2 | *pua* | 17 | 16 | 16 |

Las palabras se identifican en [Br5](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=7), [Er4](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=28), [Bv3](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=10) y [Cb2](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=23). Los códigos orales 70 y 121 no tienen relación numérica con los signos. *Pua* no es una reconstrucción de *puku*.

**Ningún acierto queda a dos segmentos o menos del signo.** Nueve de los diez repartos posibles de las cinco líneas en grupos de dos y tres dan al menos una palabra exclusiva para cada lado. El único reparto sin dos respuestas agrupa Bv3 con Ev6. Encontrar dos palabras exclusivas al nivel de línea es fácil con esta muestra. No se ofrece una prueba de significación.

## B339 · La única diferencia local que se repite depende de dos frases

Se cambia la condición. Ahora solo importa lo que hay a distancia 0, 1, 2 o 3 del centro. Se admite que una palabra aparezca en otro lugar de la línea rival. Se conserva una vez cada palabra por línea en la unión de las ventanas.

| Radio | Solo en todas las líneas de V13 en D1 / D2 | Solo en todas las líneas de 13 en D1 / D2 |
|---|---|---|
| 0 | Ninguna / ninguna | Ninguna / ninguna |
| 1 | Ninguna / *kua* | *ki* / *ki* |
| 2 | Ninguna / ninguna | *ki* / *ki* |
| 3 | Ninguna / ninguna | Ninguna / ninguna |

A radio dos, *te* y *henua* son comunes a las dos series en las dos matrices. El candidato adicional para 13, **ki**, aparece junto a *henua* en Bv3 W48 y Cb2 W34. Estos son todos los apoyos a radio uno. En D1 las dos ventanas de Cb2 usan el mismo W34. En D2 el grupo final ya no tiene 13 y el anterior alcanza W34. Si se exige que cada aparición tenga su propio segmento, la cobertura total de D1 se pierde. En la terminación paralela de Cb2, W32 tiene *te henua* sin *ki*.

**Control de final de línea.** Los tres grupos de D1 con 13 sin V son dobles y están entre los tres últimos. Se retiran las cinco líneas de interés y se conservan grupos de dos componentes positivos en esas mismas posiciones. En D1, 15 de 56 tienen *henua* a distancia de uno y en cinco de esos 15 aparece junto con *ki* en el mismo segmento. En D2 son 13 de 41 y cinco de 13. Las ventanas pueden compartir segmentos. Sin proyección ni grupos gráficos, 30 de los otros 78 renglones contienen *henua* en sus últimos cuatro segmentos y en 11 también se encuentra *ki* en uno de esos mismos segmentos. Los cuatro segmentos cubren las dos terminaciones observadas. Este control se eligió después de identificar el candidato.

La proximidad de *ki* describe las terminaciones de dos pasajes. No diferencia el valor léxico de un signo suelto de otro suelto. El [diseño por variantes](variantes13.md) explica por qué.

## B340 · Una regularidad de 13.6 sin usar palabras

Se eligió 1.63 al observar los paralelos de [H, P y Q](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=71). Se buscan **todos** los grupos exactamente 1.63, y se verifica qué vecino inmediato legible, de cualquier lado, contiene 6 como componente. No se exige de antemano que contenga 13. Se preserva también la prueba inversa.

| Inventario | Casos de 1.63 | Con vecino que contiene 6 | De estos, vecino con 13 y 6 | Grupos con 13 y 6 que tocan 1.63 |
|---|---:|---:|---:|---:|
| Con letras | 11 | 4 | 4 | 4/5 |
| D1 | 13 | 4 | 4 | 4/5 |
| D2 | 12 | 4 | 4 | 4/4 |

En Hr4, Pr4 y Qr4 el orden es 1.63 seguido de 13.6, con 13b en Pr4 del archivo con letras. Las tres piezas transmiten un mismo pasaje. En [Db3, p. 54](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=64) el primer 1.63 de dos contiguos va **después** de 13.6.74. Eliminar H/P/Q deja un solo caso, de orientación contraria y con un componente más. Solo H/P/Q se ajusta al orden y tamaño exactos. Es una pista de composición, no una lectura confirmada en cuatro testimonios independientes.

El quinto caso de D1, Kr2 #12, lleva 13.6 entre 203 y 666. En D2, Ka2 #12 lleva 73.6 y a continuación 670, igual que en el [sinóptico de G y K, p. 57](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=67). Dos diferencias simultáneas impiden deducir una sustitución exclusiva de 13 por 73. [B341–B342](serieK.md) cotejan los contornos y corrigen la coordenada de D2, indicada antes como #11.

Los cuatro 1.63 de la matriz con voz aparecen en Bv5, Aa3, Er2 y Ev5. En ninguno de esos renglones hay 13. En todos se proyecta *henua* a un segmento o menos de 1.63 en ambas ediciones. Por eso ni siquiera encontrar esa palabra junto al par permitiría atribuirla directamente a 13.6. El control gráfico tiene valor aunque se descarte la lectura oral.
