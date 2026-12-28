# El retorno observado con 070 no se traslada a las demás ventanas

**B169 · 27 de diciembre de 2026** · [Predicción fijada antes de ampliar](retornoAccion.md) · [Código](retornoSetenta.js) · [Pasajes](retornoSetenta.json)

Se conservaron los tres inicios completos, el intervalo exacto y el requisito de cambio intermedio. Las entradas pueden variar en longitud. Solo se pide que la primera conserve un segundo grupo legible sin 076. La selección apartada no comparte ninguna entrada con las 61 ventanas de origen. Sus integrantes sí pueden solaparse entre ellos.

| Muestra | Ventanas | Retorno con 070 en la primera Y | Retorno con otro grupo |
|---|---:|---:|---:|
| Origen | 61 | 3/6 | 0/55 |
| Solapadas parcialmente con las de origen | 82 | 1/4 | 4/78 |
| Sin entradas compartidas con las de origen | 138 | **0/4** | **5/134** |
| Otras piezas D1 | 11 | 0/1 | 0/10 |
| Otras piezas D2 | 13 | 0/1 | 0/12 |

Los cuatro casos apartados que permiten evaluar la predicción son I5#46, I2#8, I2#88 e I14#99. I2#8 tiene dos comienzos 090.076 sucesivos, sin retorno en el tercero. Al exigir también que todos los grupos posteriores de las tres entradas estén limpios y libres de 076 quedan 57 ventanas apartadas y ninguna con 070. El contraste suplementario pierde así toda oportunidad de comprobar la predicción positiva.

La única ocasión exterior con 070 es el mismo pasaje, Gv4#1 en D1 y Gb4#1 en D2. La serie de comienzos es 470.076, 430.076, 650.076. El retorno en I14#69 comparte material con la muestra inicial y la división de la forma breve difiere en D2, como documenta [B144](tresPuestos.md).

**Decisión.** No usar 070 para predecir que el mismo inicio volverá dos entradas más tarde. El resultado negativo se guarda para no reutilizar esos tres aciertos como confirmación.

## Siguiente control gráfico

La diferencia entre el par de I1 y el de Gv3 sugiere examinar la letra f antes de inferir movimiento de una palabra. En I.csv se localizarán todos los grupos independientes 090 o 090f, incluso si están entre signos inciertos o al final de línea. Se distinguirá si el vecino inmediato de la izquierda termina en .076 y si la letra f aparece también en él. Se hará lo mismo con los componentes de otras formas de 090 por separado. Comparar con las demás parejas de un solo número con y sin f, conservando las líneas y sin mover grupos entre posiciones. Consultar también T y Gv3 para saber si una regla descubierta en I admite excepciones físicas externas.

`node baston/retornoSetenta.js I.csv --verificar`
