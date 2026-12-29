# B623 · De dónde sale la ventaja al anticipar barras

29 de diciembre de 2026 · [Auditoría](../auditoria/README.md) · [Protocolo](plan.md)

En las [predicciones ya publicadas](sitios.tsv), **el 90,6 % de la ventaja sobre 0,5** proviene de enfrentar sitios que difieren en la presencia de 076 en el grupo derecho. Es una descomposición aritmética posterior, sin volver a ajustar el modelo. No significa que se haya explicado el 90,6 % de las barras.

Para cada línea con p sitios marcados y n sin marca, cada pareja pesa 1/(13 × p × n). Una victoria suma la mitad de ese peso sobre el azar, una derrota lo resta y un empate aporta cero. Se usan las 6.063 comparaciones internas. Muchas comparten lugares, así que no son 6.063 observaciones independientes.

| 076 a la derecha del sitio con barra | 076 a la derecha del sitio sin barra | Parejas | Peso total | Aporte sobre 0,5 |
|---|---|---:|---:|---:|
| Sí | Sí | 1.535 | 26,78 % | +0,00758 |
| Sí | No | 4.282 | 70,66 % | +0,09826 |
| No | Sí | 66 | 0,69 % | +0,00094 |
| No | No | 180 | 1,88 % | +0,00271 |

Los dos cruces suman 0,09919 de 0,10948. Al retirar I6 de la evaluación conservando las puntuaciones, la fracción es 93,4 %. Si se distingue 076 final de cualquier otro caso, es 90,3 %. El peso de cada línea dentro de la primera fila depende de cuántas parejas aportaba al total. B622 vuelve a igualar las líneas dentro del subconjunto.

## Un control en lugares sin ninguna barra registrada

En los 1.224 sitios sin barra, la misma puntuación distingue dónde reaparecerá 076 al devolverlo al grupo derecho. Hay 340 de esos grupos, con AUC media de 0,6358 en las 14 líneas, incluida I11. Para 076 final hay 332 y AUC de 0,6373. La pauta es compatible con una asociación entre los signos conservados y la composición del grupo. No establece qué significa esa composición ni una relación causal.

## Cuatro pares de grupos completos con resultados opuestos

En 71 tipos repetidos con letras, puntuación interna de los grupos y 076 restituidos, cuatro tipos aparecen con y sin marca intermedia. Los ordinales cuentan el campo derecho del CSV.

| Grupos contiguos | Con barra | Sin barra |
|---|---|---|
| 631 / 499.076 | I8#36 | I8#31 |
| 090 / 090.076 | I14#99 | I5#101, I14#74, I12#29 |
| 700 / 071.076 | I4#6 | I14#95 |
| 499 / 090.076 | I3#52 | I2#11 |

En I8 sigue **532a** en ambos casos. Incluso conocer esos tres grupos completos no basta para decidir si se anotó una barra después de 631. Es compatible con una diferencia de contexto más amplio, con variación al marcar o con problemas de registro. Los datos no eligen entre esas causas. El inventario se limita a los flancos elegibles.

[Programa](descomponer.cjs) · [Detalle por tipo, línea y condición](descomponer.json)
