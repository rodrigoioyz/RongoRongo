# El otro par que invierte el orden también lleva 071

**B156 · 27 de diciembre de 2026** · [Criterio y par conocido](calcosIdentidad.md) · [Cálculo](invertirYZ.js) · [Inventario](invertirYZ.json) · [Reconstrucción de los ocho recortes](calcosIdentidad.js)

Entre los 218 tríos estrictos, solo dos parejas reaparecen en el orden inverso, en otra línea y con otro X.076. Las cinco entradas implicadas se conservan completas hasta el inicio siguiente en D1 y D2. Eliminar letras no añade ninguna pareja. Ninguna de las inversiones conserva el mismo comienzo de la entrada posterior.

| Par | Entrada en un sentido | En el otro |
|---|---|---|
| 071 y 600, visto en B154 | I14#74 y I2#73 | I1#70 |
| **071 y 700, caso nuevo** | I13#37 | I10#66 |

### I10#66 · 020f.076 – 700 – 071

![I10 con el perfil cerrado de 700 antes de 071 y otro perfil con marca a continuación](marcas/I10-700-071.png)

### I13#37 · 007.076 – 071 – 700

![I13 con 071 seguido de una forma con trazos interiores](marcas/I13-071-700.png)

Recortes del [calco de Barthel I](https://commons.wikimedia.org/wiki/File:Barthel_I.png), con la misma fuente y verificación de [B154](calcosIdentidad.md). En I10 el contorno del cuerpo de 700 es cerrado y relativamente liso. En I13 se ven trazos interiores oblicuos y una organización diferente del contorno. Las variantes de 071 tampoco son idénticas. La inversión se sostiene a escala de transcripción. No basta para asegurar que las palabras se hayan intercambiado sin otro cambio.

## ¿Sorprende encontrar otra pareja?

Se reconstruyeron con la misma semilla las asignaciones de Z de B150. Solo se calculó aquí el nuevo estadístico de pares invertidos por tipo con cambio de inicio y de línea. Dos o más pares aparecen en 236 de 999 reorganizaciones, media 0,944 y p unilateral corregida 0,237. Excluidos en datos y control los dos órdenes de la pareja ya conocida 071 y 600, al menos un par aparece en 616 de 999, media 0,874 y p corregida 0,617. Esta exclusión no vuelve ciega la elección de la pregunta.

Ambas parejas contienen 071, un grupo frecuente y elegido tras inspeccionar el primer caso. La inversión no acredita una construcción de nombre y título. Tampoco demuestra que 071 represente un participante por sí solo.

## Prueba siguiente

Hay una posibilidad distinta de la inversión. Si Y y Z forman una sola designación, alguna representación podría agruparlos aun conservando todas las cifras y los vecinos. En las 218 entradas de I.csv conservar los componentes desde X hasta el inicio siguiente, sin cruzar ceros salvo la barra común de B149. Buscar una localización única en la misma línea de cada matriz. Distinguir las tres uniones internas X con 076, 076 con Y e Y con Z. Contrastar qué frontera se pierde al cambiar la edición y cotejar los casos con la lámina. El acuerdo de los números no convierte la unión gráfica en identidad de referente.

`node baston/invertirYZ.js I.csv --verificar`
