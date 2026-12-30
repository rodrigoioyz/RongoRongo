# B428 · Dos referencias locales para buscar *henua* sin usarla como ancla

29 de diciembre de 2026 · [Programa](dosReferencias.js) · [Predicciones y contraejemplos](dosReferencias.json) · [Primera prueba de lados](ladosRei.md)

Al combinar las referencias 007 con *Rei* y 002 con *maitaki* se obtienen **13 lugares distintos** en 12 líneas. El vecino oral previsto contiene *henua* en 12. Solo en siete el segmento consta exactamente de *te henua*. Dos de los doce aciertos carecen incluso de la secuencia contigua *te henua*. En ninguno de los trece lugares aparece la palabra en el lado opuesto de la referencia elegida.

Este es un resultado local y exploratorio. Se examinaron varias palabras candidatas, y se informa específicamente de 002 por la repetición de [Ev3](anclasHenua.md) y el contraste con 007. No se ha validado la regla en una nueva inscripción ni con un segundo recitador. No se debe convertir 12/13 en una tasa de traducción del corpus.

## De dieciséis comparaciones a trece lugares

Se empareja por orden cada grupo que incluye el signo de referencia con cada segmento de la misma línea que contiene su palabra de referencia. La condición de entrada es que coincidan los dos recuentos y que ambos grupos sean legibles. Si el 001 simple está antes o después del signo, se busca *henua* en el segmento inmediatamente anterior o posterior, sin ampliar el margen. No se usa la explicación de Ab8 de [B427](aveRei.md) para corregir aciertos.

| Selección | Posiciones | Con *henua* | Solo *te henua* |
|---|---:|---:|---:|
| Con 007 y *Rei* | 8 | 7 | 4 |
| Con 002 y *maitaki* | 8 | 8 | 5 |
| De estas últimas, nuevas respecto de 007 | 5 | 5 | 3 |
| Unión sin duplicados | 13 | 12 | 7 |

Las comparaciones con 002 dan 9 menciones de *henua* entre 96 posiciones de otros vecinos en D1, y 8 entre 95 en D2, contando una vez cada segmento oral. La identificación de 002 con *maitaki* no se toma como universal. Véase [el fallo de Br8](../baston/br8Centro.md).

## Tres lugares en que ambas referencias apuntan al mismo segmento

| Línea | G de 001 en D1 / D2 | Segmento entre las referencias | Qué se oye |
|---|---|---:|---|
| Ca3 | 24 / 27 | W27 | *te henua* |
| Ev3 | 37 / 38 | W47 | *te henua* |
| Ev5 | 32 / 31 | W37 | *henua* solo |

En Ca3 queda 002 a la izquierda y 007 a la derecha en orden del recitado. En Ev3 y Ev5 se invierte el orden. Tanto el 001 central como la posición central de la palabra se conservan. Son tres lugares, no seis. La secuencia de Ev5 es especialmente informativa para el artículo. Una mención doble de *Rei* en otro segmento de Ev5 cuenta aquí como un solo segmento, como se advirtió en B426.

Las cinco posiciones adicionales son Aa7 W99 y W108, Cb5 W18, Ca5 W13 y Ev4 W40. En Aa7 hay dos usos interiores distintos del código 6, con 33.3.6 y 5.36.6 respectivamente. Los dos códigos que preceden a *henua* no son iguales. A estos dos casos de Tahua se suman los dos de B426 en B y A. Así, **tres de los cuatro casos de la parte no abreviada** contienen la palabra y ninguno se reduce al segmento exacto de dos palabras. Los otros nueve son de C y E. En siete de esos nueve queda el segmento exacto.

## Lo que el filtro deja fuera

En seis líneas con 001 junto a 002 difieren los recuentos de 002 y *maitaki*. Se enumeraron emparejamientos de tamaño máximo respetando el orden y se minimizaron los cambios de desfase entre marcas y extremos sin consultar *henua*. Las soluciones de coste mínimo se conservan en el JSON. En las dos ediciones Ev1 admite una coincidencia, Cb8 una predicción fallida, Ab8 y Cb11 quedan sin asignación y en Aa8 y Ev6 hay opciones distintas. Ninguna se añade a la cuenta principal. Esta sensibilidad y las dependencias entre expresiones de una misma línea impiden generalizar la fracción observada.

Verificación desde la raíz con `node cotejo/dosReferencias.js --verificar`. El programa comprueba que el mismo centro gráfico no reciba dos segmentos distintos y que los mismos segmentos acertados no se reutilicen para dos centros.
