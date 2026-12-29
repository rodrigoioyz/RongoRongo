# B512 · ¿Se repite la palabra a la distancia que separa los peces?

29 de diciembre de 2026 · [Plan](planCantidad386.md) · [Programa](distancia386.js) · [Casos y fallos](distancia386.json)

En Keiti hay otro par con *kahi* separado por un solo segmento. **Ev2 conserva la distancia de Ca5 cuando cambia de tres peces a uno antes de la interrupción.** La palabra que se repite sigue siendo *kahi*, pero ya no aparece *etoru*. Hay muy pocos casos para extrapolar la regla.

## Comparación con el numeral oculto

Se toman series máximas de los tres números positivos 700, 710 y 711. Para dos series consecutivas se cuentan los componentes intermedios, rechazando huecos, ceros, negativos y 999. En la voz se consideran las menciones consecutivas de *ika* o *kahi*, con al menos un segmento en medio. Hay coincidencia si el número de componentes intermedios es el número de segmentos intermedios de la misma línea. No se exige que las dos palabras sean iguales. Se contrasta también contar grupos editoriales completos entre los dos extremos, en lugar de componentes.

| Línea | Secuencia en orden de recitado | Interrupción en la voz | Extremos orales |
|---|---|---|---|
| [Ca5](manos386.md) | G26–30, 700 × 3, 408, 700 | W26, *e manu* | W25 y 27, *etoru kahi* y *te kahi* |
| [Ev2](https://kohaumotu.org/rongorongo_org/metoro/ev02.html) | G10–12, 700, 004, 700 | W14, *hokohuki* | W13 y 15, ambos con *kahi*, sin dos ni tres |
| [Cb8](../mamari/lecturaCb.md#cb8) | G26–30, 700, 069, 006.074, 755, 700 | W27–29 | W26 y 30 con *kahi*, sin dos ni tres. Solo cuadra si se cuentan grupos |

En Ev2 se respeta el orden de la voz en el reverso. Se ven 380.001 en G9 y G15, con *henua* y *kiore* en W10–11 y W20–21, y dos grupos con 400 en G13–14 antes del segundo límite, con *manu* en W17–18. Los dos *kahi* están dentro. No se puede imponer que uno de los dos *hokohuki* de W14 y W16 sea la traducción de 004. [Los controles del sentido de lectura](../baston/sentidoKeiti.md) son relevantes para este caso.

## Todos los resultados

| Unidad | Pares gráficos admisibles | Con alguna distancia oral igual | Combinaciones posibles | Líneas con coincidencia |
|---|---:|---:|---:|---:|
| Componentes D1 | 32 | 7 | 8 | 7 |
| Componentes D2 | 39 | 8 | 9 | 8 |
| Grupos D1 | 30 | 7 | 8 | 7 |
| Grupos D2 | 35 | 9 | 10 | 8 |

El universo oral tiene 56 pares. Ya en 51 se repite la misma palabra. Todas las coincidencias de distancia resultan con la misma palabra, pero no es una prueba sólida de que las figuras permitan elegirla. Con componentes coinciden en ambas matrices Br7, Bv8, Ab4, Ab5, Ca5, Ev2 y Ev3. Solo D2 añade Ab6. En Ab4 el par gráfico admite W92–94 o W94–96. La frase *kia tui te ika* de W94 puede caer en el primer pez o en el segundo según la opción. En Ev3 hay dos expresiones de suspensión con 711, separadas por un segmento.

**Control negativo.** Con grupos editoriales, Aa7 G46–56 coincide en distancia con W21–31. [Las seis repeticiones que fijan el pasaje](anclasSerieHP.md) muestran que esos G corresponden a otras posiciones. La distancia sola genera falsos emparejamientos. Ningún recuento de la tabla debe leerse como tasa de traducciones acertadas.

Solo Bv8, Cb14 y Ca5 ofrecen pares gráficos evaluables aquí con una serie múltiple en alguno de los extremos. Cb14 no empata. Bv8 tiene una serie mixta y no hay numeral en los extremos. Fuera de Ca5 no se repite el contraste de tres 700 frente a uno con la misma palabra oral. Ev2 permite comprobar la mitad simple y la separación, no una predicción nueva del tres.

Ejecutar `node cotejo/distancia386.js --verificar`.
