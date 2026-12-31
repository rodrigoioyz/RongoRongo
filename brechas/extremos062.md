# B838 · Localizar el verbo por los vecinos de ambos lados

31 de diciembre de 2026 · [Programa](extremos062.cjs) · [Todos los candidatos para las formas de atar](extremos062.tsv) · [Controles](controlesVoz062.tsv)

[B835](voz062.md) dejaba abierta la distancia dentro de cada línea. Se parte ahora de cada uno de los ocho segmentos con 81. Para cada componente gráfico posible se exige por lo menos un vecino de referencia a cada lado, a la misma distancia que en la voz, dentro de cuatro posiciones. Se conserva cada solución y se detiene la búsqueda al encontrar un cero. Se invierten los grupos de Ev. El diccionario de [B829](fueraB3.md) no usa 059, 062, 010 ni 003 como referencias. Una segunda pasada añade cuatro posibilidades exploratorias, 002 con *inoino*, 095 con *nuku*, 040 con *marama* y 522 con *ariki*.

| Segmento | Referencias originales, D1 y D2 | Al ampliar las referencias |
|---|---|---|
| Br2 W35 | Solo 059 entre 002 en W34 y 006 en W38 | Otra solución con 073. Solo 059 obtiene tres apoyos |
| Bv10 W22 | 022 con dos apoyos o 059 con tres | Tres soluciones. Solo 059 obtiene cuatro apoyos |
| Ab3 W10, Cb10 W10 y W12, Bv11 W43, Bv12 W30 y W32 | Ningún centro cumple | Ningún centro cumple |

En Br2 es G31 de D1 o G32 de D2. En Bv10 G19 lo apoyan W20, W23 y W25. La segunda pasada agrega W21. El 001.062 de Bv10 en G22 de las matrices cambia a 1.10 en RRC Bb10-022. En la versión ampliada hay una alternativa en G22, pero cae en 001. **Ninguna de las soluciones para 81 cae en 062.** Las dos con más apoyos favorecen 059. Que haya más apoyos no descarta las demás por sí solo.

El control *mau* tiene 90 segmentos, de los que el método básico sitúa de manera única 14 en D1 y 13 en D2, ninguno en 062. De los 72 segmentos con *hua*, solo nueve quedan situados de modo único en cada matriz. El único en 062 es [Aa7 W101](posicion062.md). Cb12 necesita agrupar componentes. El control *maro* con la misma ventana da 9 de 16 y 10 de 18 centros únicos en 003. Las tres secuencias 66.72 quedan sin centro. Este método se abstiene a menudo y la falta de centro no refuta una correspondencia.

La propuesta de [Valério, tabla 10.2](https://academic.oup.com/view-large/485388548) y la [transcripción de Barthel](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf) dependen del mismo testimonio. Aquí se mide la compatibilidad con posiciones gráficas, sin asumir que Metoro haya leído el texto antiguo.

Reproducir con `node brechas/extremos062.cjs cotejo --verificar`.
