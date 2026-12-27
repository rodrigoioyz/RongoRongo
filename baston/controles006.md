# Seis secuencias en cada matriz, solo cinco lugares compartidos

**B75 · 27 de diciembre de 2026** · [Del CSV a las estrofas](pasajeI.md) · [Programa](controles006.js) · [Coordenadas y vecinos](controles006.json)

Al seguir el hallazgo de B74 se buscaron los componentes **430, 076, 006**, contiguos y en ese orden. Se conservaron los ceros y se prohibió cruzar líneas. Se permitió la unión de componentes dentro de un grupo para no decidir de antemano la segmentación.

En las 244 líneas de D1 y las 338 de D2 hay seis resultados por matriz. Todos son del Bastón. **Coinciden cinco lugares, ninguno fuera de la pieza.** La cifra seis oculta el intercambio de I6 e I12. Las líneas de las dos matrices no deben emparejarse por su número.

| Línea de Barthel | D1 · grupo | D2 · grupo | Diferencia relevante |
|---|---|---|---|
| I1 | Ia01 · 98 | Ia11 · 98 | Después de 006 ambas matrices tienen 000. El grupo posterior cambia de 000.000 a 076. |
| I4, comienzo | Ia04 · 2 | Ia8 · 2 | Ambas dan 006 seguido de 700. |
| I4, tras dos 048 | Ia04 · 98 | Ia8 · 94 | D1 da 006 – 000. D2 los reúne como 006.000. |
| I6 | Ia06 · 30 | Ia6 · 28 | Solo D2 tiene la secuencia, dentro de 430.076.006.022.076. D1 tiene 430 – 006.022.076. |
| I9 | Ia09 · 54 | Ia3 · 53 | Ambas dan 006.006 y luego 040. |
| I12 | Ia12 · 98 | Ia14 · 96 | Solo D1 tiene 430.076 – 006.071 – 382. En D2 se lee 000.076 – 071 – 006.382. |
| I14 | Ia14 · 116 | Ia12 · 114 | Ambas dan 006 – 000.076 – 071.076. |

Los grupos se cuentan desde uno. El cruce se comprobó por los vecinos, incluidos los componentes de 440 y 011 antes de la zona difícil de I12. Los números 000 marcan límites de la información codificada. La causa de cada cero no se deduce de la matriz.

## ¿Se puede completar con el 700 de I4?

En el [calco de Barthel](https://commons.wikimedia.org/wiki/File:Barthel_I.png) el comienzo de I4 permite ver la sucesión del cuerpo de 430 con 076, la mano 006, el perfil de 700 y la barra de cierre. Es el único caso con esa continuación clara después de 006 simple en las dos matrices.

![I4 al principio, hasta después de la barra](marcas/I4-inicio.png)

**I1.** Entre la mano y la curva siguiente se ven un punto arriba y dos trazos cruzados abajo. No se conserva en el dibujo un perfil entero equiparable al modelo de 700.

![I1, el punto y el cruce hacia el centro derecho](marcas/I1-despues.png)

**I4, segundo lugar.** Los dos 048 a la izquierda orientan el recorte. Junto a la mano se ve un apéndice estrecho. La franja de rayas inclinadas más a la derecha se encuentra después de otras figuras. No se debe desplazar esa zona de daño hasta la posición inmediatamente posterior a 006.

![I4, pareja de 048 y nuevo inicio](marcas/I4-despues.png)

**I14.** Tras la mano hay un pequeño elemento alto y otro curvo debajo. Se distingue luego el grupo 071.076. El [impreso, p. 74](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=82) indica incertidumbre en esa posición.

![I14, mano seguida de una figura pequeña sobre una curva](marcas/I14-despues.png)

**I12.** La cuestión cambia. Aquí se discuten el propio 430 y la distribución de 006, 071 y 382. Se muestra el extremo con el brazo de dedos extendidos. No se emplea como confirmación de una lectura de 430.

![Tramo final de I12](marcas/I12-final.png)

**Decisión.** Se conservan las tres incógnitas de I1, I4 e I14. Ni la coincidencia de los dos primeros grupos ni la falta de una transcripción completa identifican el tercero. En I4 los dos 048 preceden a 430 y ambos códigos conviven en las dos matrices. Este contacto es distinto de la alternancia Gv3/T2 de [B37](relevo430.md).

## Reproducción

Ejecutar `node baston/controles006.js --verificar` desde la raíz. Para generar además los cinco recortes, añadir `Barthel_I.png carpeta_salida`. Se verifica la huella de [Viento_lluvia.js](../experimentos/Viento_lluvia.js) y, cuando se proporciona, la del [PNG](https://upload.wikimedia.org/wikipedia/commons/5/54/Barthel_I.png) de T. S. Barthel, 1958, reproducido en Wikimedia Commons. Recortes por coordenadas y ampliación por vecino más próximo. Las observaciones visuales son manuales y todas proceden de la misma lámina.