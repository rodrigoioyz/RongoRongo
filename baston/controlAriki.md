# Qué queda si cada mención de ariki se cuenta una sola vez

**B14 · 26 de diciembre de 2026** · [Contrastes fijados en B12](ariki530.md#pruebas-de-especificidad-fijadas-antes-de-su-cálculo) · [Programa](controlAriki.js) · [Datos](controlAriki.json)

El bloque Aa2 que incluye 530 y 539 solo tiene **una** mención cercana de *ariki*. Las otras dos de la familia amplia están en Aa3 y Aa4 y caen justo en el borde de la ventana. Al evitar el doble uso de una misma mención, la coincidencia se vuelve bastante menos excepcional.

### Unidades de recitado distintas alcanzadas por 530–539

Para cada renglón se tomó la unión de las ventanas y se contó cada segmento oral con el índice 48 una sola vez. La variable medida cambia respecto de B12. Una ventana puede incluir dos segmentos y dos ventanas pueden apuntar al mismo. Se conservó la rotación exacta por línea.

| Margen | Segmentos en D1 y D2 | Media rotada en D1 / D2 | Fracción de rotaciones con al menos ese resultado en D1 / D2 |
|---|---:|---:|---:|
| Centro | 0 | 0,24 / 0,25 | 100 % / 100 % |
| Uno a cada lado | 1 | 0,70 / 0,73 | 48,67 % / 50,20 % |
| Dos a cada lado, prueba principal | 3 | 1,05 / 1,10 | 10,88 % / 11,90 % |

### Al retirar Tahua por completo

| Selección | Grupos D1 / D2 | Segmentos distintos alcanzados D1 / D2 | Media rotada D1 / D2 |
|---|---:|---:|---:|
| 530–539 | 1 / 1 | 0 / 0 | 0 / 0 |
| 025 solo | 1 / 1 | 0 / 0 | 0,12 / 0,12 |
| Cualquier 025 | 1 / 1 | 0 / 0 | 0,12 / 0,12 |
| 522 | 19 / 20 | 19 / 20 | 4,45 / 4,62 |

El único 530–539 es 530.070 de Cb14. Como la palabra no está en la línea, no se puede probar allí su localización. El único 025 es Ev1 g9, centro W9 y palabra en W30. La ausencia de más ejemplos impide concluir que 025 nunca se correspondiera con *ariki*. En cambio, 522 conserva una asociación fuera de Tahua. **19 y 20 son segmentos orales y no tasas perfectas.** Hay tres lugares de 522 sin coincidencia en cada edición (Bv2, Er7 y Ev2) y algunos grupos alcanzan dos menciones.

### Vecinos que compiten por las mismas palabras

- En Aa2, W19 es el centro proyectado de **022.678**. También lo alcanzan 047, 530, 539 y 027. Los dos miembros de la familia quedan uno a cada lado del centro.
- En Aa3, el grupo con centro W77 es **002**. También lo alcanzan g69, 025 y 535.020. Si en g69 se anota 522 en vez de 197, como prueba de la diferencia con el 522y de la p. 44, el centro queda en W75. Llega a W77 con el mismo margen de dos que 535.020 desde W79. En el conjunto de todas las líneas el total de segmentos distintos junto a 522 sube de 25 a 26 en D1 y de 26 a 27 en D2. No se alteró la matriz original.
- En Aa4 el 025 de g6 queda a un segmento de W6 y el 535.020 de g7 a dos. El 025 de g12 queda a dos de W12, sin un 535 contiguo. No se obtuvo otra línea de fuera de Tahua que valide la propuesta para 025.

La ubicación proporcional ayuda a comparar hipótesis. No alinea cada trazo con una palabra. En particular, **no se puede trasladar la lectura ariki a 430.076 – 530 en el Bastón ni en Honolulu**. La evidencia disponible distingue mejor la proximidad de 522 al recitado que la de 530. Las dos cifras proceden de la misma voz y una asociación de recitado no es una traducción epigráfica.

Verificación desde la raíz con `node baston/controlAriki.js --verificar`.
