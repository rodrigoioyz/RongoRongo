# Un ajuste completo en Gv7 y una coincidencia parcial en el Bastón

**B119 · 27 de diciembre de 2026** · [Predicción](planDosNombres.md) · [Ejemplo lingüístico](dosNacidos.md) · [Código](dosNombres.js) · [Intervalos y diez comparaciones](dosNombres.json)

A partir de la construcción rapanui con dos nombres de B118 se buscó en los últimos cinco campos C – A – L – C – B. El introductor C debe reaparecer en la cuarta posición, con una conjunción intermedia L y dos nombres diferentes A y B. La versión estricta pide cuatro tipos diferentes. Se buscó cualquier código que cumpliera cada función, sin asignar valores de antemano.

| Conjunto | Ocasiones | C en primero y cuarto | Cuatro tipos distintos |
|---|---:|---:|---:|
| Bastón, con letras o sin ellas | 11 | 1 | 0 |
| Otras piezas D1 | 9 | 1 | 1 |
| Otras piezas D2 | 10 | 1 | 1 |

En I, siete intervalos tienen seis campos, tres tienen siete y uno tiene ocho. Dos de los once acaban en barra compartida. En I4 #28 acaba ante barra la serie **071 – 129 – 129 – 071 – 381.052hx**. El supuesto enlace coincide con un supuesto nombre. El mismo caso ya daba el ajuste aparente de longitud en [B111](puestoLocal.md).

### Una sola coincidencia externa

En **la Pequeña de Santiago, Gv7 #12**, se encuentra **430.076 – 730 – 005 – 700 – 730 – 022** y luego 515.076. D2 lo llama Gb7 #12. Es un solo pasaje. La transcripción de [Barthel, p. 59, Gv7](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=69) y la [vista por renglón](https://kohaumotu.org/rongorongo_org/translit/g.html) conservan los códigos. Los inicios son inferidos. El impreso no pone una barra delante de 515.076.

Para leer este pasaje según la plantilla, 730 debería introducir dos términos diferentes y 700 debería unirlos. Esa asignación se obtuvo al ver el resultado, por lo que **no valida** ni el sonido de 730 ni el de 700. En D1 dos de las otras nueve parejas de puestos muestran dos coincidencias cada una (puestos 2 y 4, 4 y 5), frente a una para 1 y 4. No se trata de una regularidad que destaque por su frecuencia. El JSON presenta los diez recuentos brutos.

El único ajuste exige ahora una predicción a códigos fijos y con nombres nuevos. [Criterio de transferencia](planGv7.md). Ejecutar `node baston/dosNombres.js I.csv --verificar`.