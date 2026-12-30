# B714 · Cuánto se solapan los textos de T

[Plan B712](plan.md) · [Matriz completa](red.tsv) · [Los 86 tramos centrales](tramos.tsv) · [Programa](red.cjs)

En 244 líneas de 14 piezas hay 91 parejas posibles. Con ventanas de cinco, seis y ocho números y al menos cuatro bases diferentes, 25, 12 y 6 parejas respectivamente tienen algún tramo. Los resultados son sensibles al largo exigido.

| Pareja | Tramos al exigir seis | Máximo | Posiciones de la primera | Posiciones de la segunda |
|---|---:|---:|---:|---:|
| AP | 1 | 7 | 7/1790 | 7/1464 |
| AR | 1 | 6 | 6/1790 | 6/417 |
| BG | 2 | 9 | 17/1258 | 12/680 |
| BH | 2 | 7 | 13/1258 | 13/1509 |
| BK | 2 | 9 | 17/1258 | 12/219 |
| BS | 1 | 6 | 6/1258 | 6/696 |
| ER | 1 | 6 | 6/804 | 6/417 |
| GK | 9 | 22 | 103/680 | 103/219 |
| GR | 1 | 6 | 6/680 | 6/417 |
| HP | 31 | 22 | 248/1509 | 248/1464 |
| HQ | 21 | 23 | 170/1509 | 170/727 |
| PQ | 14 | 15 | 112/1464 | 112/727 |

## Implicación para validar

Al subir a ocho sobreviven G/K, H/P, H/Q, P/Q y también B/G y B/K. En estos dos últimos reaparecen **las mismas 17 posiciones de B** en Bv8 y Bv9, frente a 12 posiciones distintas de G y 12 de K. Contar 34 posiciones independientes de B duplicaría el apoyo. Incluso después de agrupar G con K, entrenar en B todavía puede exponer pasajes del conjunto de prueba. Se excluirán del entrenamiento las posiciones que se solapen con cada reserva. La regla no elimina equivalencias con sustituciones, inversiones ni cambios de línea.

En B y H hay además dos tramos separados en Br10 y Hr9, uno con 430.076. A/Q no aparece a seis. Eso es compatible con [B690](../signo300/README.md), donde la coincidencia de partida abarca cuatro componentes antes de variar. Ni un cero certifica independencia ni un tramo común determina quién copió a quién. Las cifras no son pruebas de significación frente a un corpus aleatorio.

## Convenciones

Se expande cada campo a bases y se omiten letras al buscar. Se corta en cambio de línea, marca 999, campo excluido por el lector de T o componente 128. Cada semilla admisible se extiende en las dos direcciones mientras la identidad numérica continúe. Se cuentan por separado los comienzos diferentes de los dos testigos. Las coberturas usan la unión de posiciones de esos tramos en cada pieza. La cobertura conjunta divide la suma de las dos uniones por la suma de las dos longitudes. Los puntos en el texto reconstruido representan componentes del mismo campo. Los lugares indican línea, campo y componente, desde uno.

Desde la raíz de la rama, con las [entradas de B710](../signo028/metodo.md), ejecutar `node brechas/red.cjs DATOS --verificar`.
