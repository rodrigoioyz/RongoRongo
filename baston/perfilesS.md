# ¿Se ve en el calco el contraste entre 021f y 090f?

**B343 · 28 de diciembre de 2026** · [Descubrimiento y control de la posición](sustituir021.md) · [Medición](perfilesS.js) · [Dos ventanas de comprobación](perfilesS.json)

En la [Gran Washington, A129774-0](https://collections.si.edu/search/detail/edanmdm:nmnhanthropology_8010185), se confrontan dos lugares de la línea Sb7. Se conserva el primer 090f, el 090f de arriba y el 070 siguiente. Cambia la clasificación del componente de abajo. Es una oportunidad de verificar cuánto de la diferencia de código se observa en el propio dibujo. La predicción de B331 sobre el estado de la madera sigue abierta.

En el [calco de Barthel](https://upload.wikimedia.org/wikipedia/commons/a/a8/Barthel_Sb.png) se contó la séptima fila desde arriba. En la copia de consulta de 1000 × 273, el signo entero anterior está en x ≈ 238–247 y 604–613, respectivamente. A la derecha de los pares se ven los 070 en x ≈ 267–278 y 627–640. Se cuentan píxeles desde cero y desde la esquina superior izquierda.

| Posición según Sb7 | Componente | x con tinta | y con tinta | Ancho × alto |
|---|---|---|---|---|
| #14 arriba | 090f | 254–262 | 209–221 | 9 × 13 |
| #14 abajo | 021f | 253–259 | 225–233 | **7 × 9** |
| #30 arriba | 090f | 618–624 | 211–220 | 7 × 10 |
| #30 abajo | 090f | 619–624 | 224–232 | **6 × 9** |

Se midió el rectángulo que contiene los píxeles con canal rojo inferior a 128, separando las dos zonas después de y = 222. El contorno inferior del #14 es proporcionalmente menos alargado que el del #30 con los siete umbrales de 96 a 192 separados por 16. A 128 solo hay un píxel de diferencia en ancho. Los dos superiores también difieren en tamaño y sus perfiles no son idénticos pese a tener la misma etiqueta. Las siete mediciones se hicieron sobre los mismos trazos.

**Alcance.** El calco muestra una diferencia de proporciones compatible con la distinción editorial. Calco y catálogo pertenecen al mismo trabajo. No constituyen una confirmación independiente de dos signos discretos. La [lámina publicada por Thomson, 1891](https://commons.wikimedia.org/wiki/File:Rongorongo_S-b_Great_Washington.jpg) permite localizar porciones de la fila, pero en la copia de 1000 × 244 no se distinguieron con seguridad ambos contornos inferiores. No se le asignó un voto a ninguna de las lecturas.

El [estudio de Horley, 2013](https://doczz.net/doc/2709033/the-large-rongorongo-tablet-from-the-collections-of-the-s...) describe la conservación del objeto y la documentación fotográfica de Donald E. Hurlbert. El daño de Sa7 no se puede trasladar automáticamente a Sb7. Hace falta comprobar en un registro del relieve si están cerrados los dos perfiles inferiores y si presentan los mismos trazos internos. Aunque se confirmara una diferencia, aquí el 021f está **abajo**, mientras que en 021:090.076 del Bastón el 021 está **arriba**.

Para consultar las 28 mediciones basta ejecutar `node baston/perfilesS.js`. [La extracción opcional](perfilesS.ps1) requiere la misma rasterización. El JSON incluye la huella de la copia consultada y los valores de las dos ventanas. No se distribuye la lámina.
