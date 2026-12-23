# R060 · Ocho cierres y una excepción en el canto de Mamari

[Lectura de Ca7](README.md) · [Cotejo de dibujos](calcos078.md) · [Programa](canto.js) · [Datos y todos los cortes](canto.json)

**El cambio de orientación de los peces permite situar una transición entre los cierres IV y V.** El intervalo contiene cuatro grupos en la transcripción D1 de Ca7. La orientación por sí sola no permite escoger entre el creciente grueso 143 y la figura dentro de un círculo 152 para dar nombre a la noche de luna llena.

## La excepción que desaparece al contar solo la transcripción

[Horley (2009, figura 3 y pp. 254–255)](https://kohaumotu.org/Rongorongo/Papers/Horley_2009.pdf#page=7) documentó al examinar la tablilla un cierre en el canto entre Ca6 y Ca7. Había sido advertido en parte por Fischer (1997). Según Horley, el pez mira hacia abajo y la curva 078 queda después del pez. Horley (2011) mantiene la excepción. Es una observación publicada que se incorpora al contraste del proyecto. No se ha examinado físicamente la tablilla.

La unidad de esta tabla es el cierre del calendario completo. Los números romanos de [la lectura de la línea](README.md) vuelven a empezar en Ca7. Los tres cierres de Ca7 son III, IV y V en la numeración global. La columna G indica el grupo de 078 en D1 y D2. Las flechas representan la cabeza del pez.

| Cierre | Lugar | G en D1 / D2 | Orden de los tres elementos | Cabeza de 711 | Respecto de 152 |
|---|---|---|---|---|---|
| I | Ca6 | 23 / 24 | 008 078 711 | ↑ | Antes |
| II | Canto Ca6/7 | Sin grupo | 008 711 078 | **↓** | Antes |
| III | Ca7 I | 11 / 11 | 008 078 711 | ↑ | Antes |
| IV | Ca7 II | 20 / 21 | 008 078 711 | ↑ | Antes |
| V | Ca7 III | 30 / 31 | 008 078 711 | ↓ | Después |
| VI | Ca8 I | 4 / 8 | 008 078 711 | ↓ | Después |
| VII | Ca8 II | 12 / 16 | 008 078 711 | ↓ | Después |
| VIII | Ca8 III | 23 / 27 | 008 078 711 | ↓ | Después |

En II el orden expresa la disposición descrita por Horley, no una decisión sobre el orden hablado. La estrella está simplificada. La propuesta de que la incisión se añadió más tarde explica las dos anomalías, pero su cronología es una inferencia. El caso se conserva en el total. Es el único de los ocho que presenta a la vez un orden diferente y una orientación inesperada. No hay réplica suficiente para proponer una regla que relacione ambos cambios.

## Prueba de localización

Se fijó la dirección de la oposición a partir de Guy (1990) y Horley (2011). Para localizar la transición se recorrieron las nueve posibilidades de dividir la secuencia en un tramo con la cabeza hacia arriba y otro con la cabeza hacia abajo, incluidos los extremos. El algoritmo de corte solo utiliza las orientaciones en orden. No consulta los códigos 143 y 152 ni los nombres de noches. El contraste es retrospectivo. La interpretación lunar ya era conocida.

| Corte después de | Ninguno | I | II | III | **IV** | V | VI | VII | VIII |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Orientaciones concordantes sobre ocho | 5 | 6 | 5 | 6 | **7** | 6 | 5 | 4 | 3 |

- El mejor corte único está después de IV. Acertaría en siete cierres. El modelo constante más favorable acierta en cinco.
- Si se omite solo el canto, el corte da siete de siete. Ignorarlo ocultaría precisamente el caso más informativo sobre el orden de 078.
- Al retirar un cierre por vez, seis de las ocho eliminaciones mantienen el máximo único tras IV. Si se omite III hay empate entre I y IV. Si se omite IV hay empate entre I y III.
- El tramo entre IV y V es **G21–G24 de Ca7** en D1, con 044.040, 040, 143 y 152. Toda colocación del límite en ese tramo produce exactamente las mismas observaciones. La prueba no da preferencia entre los cuatro grupos.

## Qué significa para la reconstrucción

La paráfrasis mínima compatible con la lectura lunar es «las noches se suceden hasta el cambio de fase y la cuenta continúa al otro lado del plenilunio». En esa interpretación, el pez puede indicar de qué lado del cambio se está. El recitado *ika* es compatible con reconocer una imagen de pez. No demuestra que el pasaje ordene pescar. Tampoco hay base para traducir 078 como «entre», «con» o «rayo». Un componente curvo de la fórmula se mantiene incluso cuando cambia de posición en el canto.

Ejecutar `node mamari/canto.js`. El programa comprueba las posiciones de los siete 078 en los resultados de R057 y separa el dato bibliográfico del canto. Las orientaciones son anotaciones del cotejo y la bibliografía. No se deducen del número 711. Los resultados miden ajuste descriptivo en una sola tablilla, sin validación independiente.
