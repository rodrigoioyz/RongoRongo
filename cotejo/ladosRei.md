# B426 · ¿Sigue *henua* a 001 cuando cambia de lado respecto de 007?

29 de diciembre de 2026 · Control exploratorio de [B425](reiHenua.md) · [Programa](ladosRei.js) · [Los ocho lugares y sus controles](ladosRei.json)

**Siete de ocho posiciones con 001 simple tienen *henua* del lado esperado de *Rei*. Ninguna lo tiene en el lado opuesto.** Entre las otras 92 posiciones distintas hay cinco menciones de *henua*. El segmento exacto de dos palabras *te henua* solo se cumple en cuatro de las ocho. Es una prueba de posición en una construcción concreta.

## Regla, sin ajustar distancias a cada caso

Dentro de las líneas que tienen el mismo número de grupos con 007 y de segmentos con el código oral 194 (*Rei*) se emparejan las marcas por orden. Un 001 inmediatamente antes predice *henua* en el segmento inmediatamente anterior a *Rei*. Si va después se toma el siguiente. Se examinan los dos lados de cada marca. Se omiten vecinos ausentes, 0 o 999. El sentido de los grupos es el del recitado. La presencia de *henua* no interviene al emparejar.

Se obtienen 106 lados evaluables, que corresponden a 100 segmentos distintos. Se comprueba que los reutilizados no cambien de clase al contarlos una sola vez. Las cuatro líneas con 007 y recuentos desiguales son Bv9, Ab1, Ab3 y Ab4. Ninguna tiene un 001 simple inmediatamente contiguo a un grupo con 007 en estas matrices.

| Línea | G de 001 en D1 / D2 | Grupo vecino | Lado de 001 | W examinado | Contenido |
|---|---|---|---|---:|---|
| Bv11 | 15 / 15 | 049.007 | Después | 16 | *kua oho ki te henua* |
| Ab8 | 57 / 59 | 600.007 | Antes | 64 | *o te manu rere*, falla |
| Cb4 | 4 / 4 | 007 | Antes | 5 | *te henua* |
| Ca3 | 24 / 27 | 007 | Antes | 27 | *te henua* |
| Ca1 | 11 / 10 | 007 | Antes | 10 | *te manu te henua* |
| Er4 | 28 / 29 | 007 | Después | 41 | *te henua* |
| Ev3 | 37 / 38 | 007 | Después | 47 | *te henua* |
| Ev5 | 32 / 31 | 007 | Después | 37 | *henua* |

Los códigos de la [capa corregida](../baston/notasRecitado.md) permiten comprobar las expresiones en la edición de Barthel, [Aruku Kurenga](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=13), [Tahua](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=18), [Mamari](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=23) y [Keiti](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=28).

## Qué resiste y qué se pierde

- Al apartar Bv11 y Er4, que motivaron la pregunta, quedan cinco de seis. No se seleccionaron líneas nuevas tras ver los fallos.
- Las seis posiciones contiguas a 007 simple aciertan. Todas pertenecen a C o E, abreviadas por Jaussen. En B y A quedan solo dos casos junto a 007 compuesto y uno acierta. No se puede separar la forma del registro de la del compuesto en estos ocho casos.
- Si se exige además que cada segmento con *Rei* tenga una sola mención, se pierde Ev5 y quedan seis de siete. La comparación principal usa segmentos, no tokens.
- Los dos 011 simples adyacentes, Aa2 y Aa8, también aciertan con *henua* en una oración mayor. Uno de los dos vecinos compuestos que incluyen 001 acierta. No deben sumarse como si fueran 001 simples.
- El único fallo, Ab8, se conserva como fallo de la regla de un paso. El signo vecino contiene además el ave 600. Antes de cambiar la distancia hace falta comprobar si el mismo comportamiento del ave se repite donde no hay un 001 que rescatar.

Los ocho lugares no son lecturas de ocho personas independientes. La prueba usa una asociación secundaria de Metoro y es retrospectiva. Muestra que la posición precisa de 001 aporta información a su recitado y que el artículo no es obligatorio en el registro. No establece una pronunciación convencional de la época de los escribas.

Verificación con `node cotejo/ladosRei.js --verificar`.
