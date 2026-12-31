# B809 · Qué se puede predecir ocultando los cuatro resultados conocidos

31 de diciembre de 2026 · [Plan, punto 3](plan450.md) · [Programa](precedentes450.cjs) · [Vecinos](precedentes450.tsv) · [Líneas](lineas450.tsv) · [Control fuera de las líneas](control450.tsv)

**Ninguno de los dos grupos izquierdos permite volver a elegir entre 004 y 050 fuera de los cuatro casos originales.** Una vez ocultos los cuatro centros a la vez, 606.074 no deja otro sucesor legible. El único 206.074 restante lleva 204.074f en [N](comparar74.md). No hay una segunda muestra para evaluar el acierto de una regla aprendida en los cuatro.

## Mirar el grupo siguiente

Se busca en T el mismo vecino derecho completo en los demás lugares con un predecesor legible. Se respetan los cortes y se normalizan los números, incluidas las letras de variante. La tabla cuenta qué había antes de cada vecino.

| Centro oculto | Vecino derecho | 004 | 050 | Otro grupo | Al retirar además la familia de la pieza |
|---|---|---:|---:|---:|---|
| Ab7#12 | 600f | 7 | 2 | 180 | 7 y 2 |
| Bv3#5 | 381 | 1 | 1 | 61 | 0 y 0 |
| Ra4#19 | dudoso | — | — | — | sin evaluar |
| Rb7#27 | 771 | 0 | 0 | 3 | 0 y 0 |

Si ya sabemos que el centro es uno de los dos, hay mayoría para 004 ante 600. Solo 9 de 189 lugares con ese vecino contienen uno de los dos candidatos. Ante 381 empatan y ambos precedentes están en B. D2 une 381 y 3 en el pasaje de B y ya no encuentra ningún otro predecesor del grupo completo. R requiere [un examen de la forma](revision74.md). La falta de texto fiable no se contabiliza como ausencia de un componente.

## ¿Se repite el signo por estar en esa línea?

Esta alternativa se añadió tras observar las líneas. En Ab7 y Rb7 hay otros dos 004 y un 050 por línea. Bv3 tiene otro 050 y ningún 004. Ra4 conserva uno de cada tipo. Así se aciertan tres casos y hay un empate. La mayoría en el resto de cada pieza diría siempre 004 y fallaría en Bv3 y Ra4.

Se excluyeron **las cuatro líneas completas** para comprobar si esa ventaja se sostiene. Para cada centro aislado de otra línea, se lo oculta y se elige el signo más frecuente entre los otros de esa línea. Se compara con la mayoría de la misma pieza excluida la línea entera. Se evalúan los mismos centros solo cuando ambas reglas tienen una mayoría estricta. En esta prueba se cuentan también posiciones sin vecinos legibles. No se reconstruye ninguna secuencia atravesando una laguna.

| T | Disponibles | Comparables | Aciertos por línea | Por pieza | Siempre 004 |
|---|---:|---:|---:|---:|---:|
| Números | 233 | 162 | 129 | 117 | 121 |
| Sin letras en los centros | 199 | 136 | 108 | 112 | 110 |

Al admitir variantes, la línea acierta en 22 de 41 casos de 050 y la pieza en 9. Sin letras todavía hay una mejora para 050, de 4 a 12 sobre 26, pero se pierden doce aciertos para 004. **La mejora total cambia de signo**. Las decisiones dentro de una línea se influyen mutuamente. Son 57 líneas en la primera comparación, no 162 ensayos independientes.

Ejecutar `node brechas/precedentes450.cjs cotejo --verificar`. El filtro sinLetras se aplica a los centros 004 y 050. El vecino se compara por su composición numérica en ambos modos. NA distingue un dato ausente o una falta de candidatos de un empate entre frecuencias positivas.
