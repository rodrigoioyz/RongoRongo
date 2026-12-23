# R055 · ¿Explica rima el signo 078?

[Predicción de R054](especificidad.md) · [Programa](rima.js) · [Salida por pasaje](rima.json)

**La evidencia externa es insuficiente.** El mínimo fijado era cinco grupos en dos tablillas. En las 55 líneas recitadas de A, B y E solo aparecen tres grupos con 078, todos de Tahua. Los tres sobreviven al excluir uniones con 670, 008 o 711. La estimación con filtro coincide con la original.

| Línea | Grupos con 078 | Segmentos con *rima* | Pareja en D1 | Pareja en D2 |
|---|---:|---:|---|---|
| Ab1 | 1 | 1 | G29 y W31 | G31 y W31 |
| Ab7 | 1 | 1 | Ninguna | Ninguna |
| Aa8 | 1 | 1 | Ninguna | Ninguna |

Las tres líneas contienen la palabra. Solo en una queda lo suficientemente cerca del grupo para cumplir el criterio. En total hubo un par frente a 0,485 esperados en D1 y 0,475 en D2. Para *moe* y *ahi* hubo cero pares, y para *ika*, uno. Las dos ediciones registran el mismo pasaje positivo.

En Ca7 el 078 está en los tres cierres, mientras que *rima* aparece dos veces, en diferentes posiciones. **Se conserva el hueco** entre *ahi* e *ika* en la reconstrucción. Sería prematuro traducir 078 como «mano» o identificarlo como un numeral. Los resultados tampoco excluyen que aporte información sin una palabra separada en el recitado.

Ejecutar `node mamari/rima.js`. El programa aplica el método de R053 y en el control enmascara 078 dentro de ciertos grupos, conservando su posición y la longitud de la línea. Para avanzar se necesita un contraste que no dependa de otra localización aproximada de las mismas tres menciones. Una opción es cotejar en imágenes si los trazos clasificados como 078 pertenecen al mismo signo en Ab1, Ab7, Aa8 y los cierres de Ca7.
