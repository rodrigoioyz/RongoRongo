# ¿A qué noche correspondería el ave en cada modelo?

R245–R246 · 24 de diciembre de 2026 · [Plan de control](https://github.com/rodrigoioyz/RongoRongo/blob/3ef858e4790d378380ae2b37f7e6272c9118b45c/mamari/control600.md) · [Cálculo](contraste600.js) · [Datos](contraste600.json) · [Estudio principal](ave600.md)

**El nombre que se asigna a 600 no separa las dos hipótesis de cómputo.** El ave ocupa el lugar de Rongo Tane tanto si se le da una noche propia como si se interpreta junto al siguiente creciente. Lo que sí cambia es qué se debe encontrar en los cinco 040, especialmente al final.

## R245 · El marco gráfico con el ave tapada

Se compararon los dos componentes a cada lado de cada 600 anterior a 040. Se permiten fronteras entre grupos dentro de la misma línea. En D1 y D2 la ventana de Ca8 ofrece estos resultados.

| Entorno en la matriz numérica | Ubicación | Observación |
|---|---|---|
| 078 711 **600** 040 040 | VII, Ca8 G13 / G17 | 600 está solo en su grupo. |
| 078 711 **044** 040 040 | IV, Ca7 G21 / G22 | 044 está dentro de 044.040. |
| 078 711 040 040 | V, Ca7 G31 / G32 | Sigue la cuenta al cambiar de línea. |
| 078 711 040 040 | VI, Ca8 G5 / G9 | El tercer creciente lleva 003. |

La situación de 044 ofrece una analogía para la hipótesis de un modificador del primer 040, con una diferencia importante en la unión gráfica. Ninguna de las tres alternativas conserva los tres vecinos por lado dentro de la misma línea. El límite de línea excluye el comienzo de Ca8 tras V. No se presenta como una sustitución demostrada.

Fuera de Mamari todos los contactos en este orden vienen precedidos por 004. Son [Br10](https://www.kohaumotu.org/rongorongo_org/b/br0910.html), Aa4, Pr8 y Nb5 en D1, con los nombres Ba10, Aa4, Pa8 y Nb5 en D2. En Br10 los tres grupos son simples. En los otros tres 004 y 600 están juntos. El signo siguiente también puede pertenecer a un compuesto. De los cuatro lugares, solo Aa4 encuentra una versión sin 600 con dos vecinos por lado. Está en Ab7 de la misma pieza. El radio de tres no lo confirma en D1 y falta el flanco completo de Aa4 en D2. Con un vecino por lado hay tres contactos directos 004 040 en D1 y cuatro en D2, insuficientes para elegir entre los modelos de Ca8.

| 004 seguido por 600 | D1, cuántos siguen con 040 entre los legibles | D2 |
|---|---:|---:|
| Dentro de un grupo | 3/11 | 3/12 |
| En grupos distintos | 1/11 | 1/12 |

Los cuatro casos se conocían al plantear el contraste. No hay un paralelo fuera de C que permita sustituir el entorno 711 por 004 conservando el resto del pasaje lunar.

## R246 · Predicciones que sí separan las hipótesis

Todas las soluciones exactas del [intervalo de vuelta de R241](ave600.md) asignan los tres primeros puestos a Tapume, Matua y Rongo. A partir de ahí se obtienen dos particiones posibles. Se usan los nombres normalizados de las tres listas como etiquetas condicionadas al ajuste.

| Alcance de 600 | Lugar que ocupa 600 | Primer 040 | Segundo | Tercero | Cuarto | Quinto |
|---|---|---|---|---|---|---|
| Sin noche adicional | Inicio de la serie | Rongo Tane | Mauri Nui | Mauri Kero | Mutu | Tireo |
| Con noche adicional | Rongo Tane | Mauri Nui | Mauri Kero | Mutu | Tireo | Hiro en RPN2 o Ata en RPN3 |

En el primer renglón solo se atribuiría Rongo Tane al ave si modifica la primera luna. Si anuncia la serie, no se le está atribuyendo un nombre de noche. En el segundo renglón queda agotado el único puesto adicional. Esta opción no encaja con RPN1. La [tabla escolar de R240](ordenFinalCa8.md) queda fuera del cálculo por sus diferencias de orden y vocabulario.

### La restricción al comienzo del ciclo

Son nueve combinaciones de supuestos y lista, no nueve observaciones. [Valério (2024, apartados sobre 30 y 40.10)](https://academic.oup.com/book/58672/chapter/485388496) discute las lecturas que motivan las siguientes restricciones. Se comprueban por separado.

- Si 600 añade una noche y los primeros dos grupos de I deben representar Ata y Ari, solo queda RPN2. Se requiere que 030 no consuma otro puesto. En RPN3, Ata sería ya el último creciente de VII y en I quedarían Ari e Hiro.
- Si además se exige que 030 ocupe una noche propia llamada Hiro después de Ata y Ari, la única solución de la vuelta es RPN3 sin noche adicional para 600. La otra mitad de esa lista plantea un problema, porque tiene siete nombres para los ocho grupos de III y IV.
- Si se exigen simultáneamente Ata y Ari en los dos primeros grupos, Hiro en el tercero y ocho noches en III y IV, **no hay una solución exacta en ninguna de las tres listas**. Dar valor de noche a 600 no resuelve esa incompatibilidad.

De ahí se sigue una prueba más selectiva para otra fuente. El dato que separaría mejor las hipótesis sería localizar **Mauri Nui en el primero o en el segundo creciente** o **Mutu en el tercero o cuarto** mediante una referencia independiente. Encontrar otra lista que comience igual o repetir el nombre Rongo Tane por orden no discrimina entre esos modelos.

Para reproducir los cálculos, ejecutar `node mamari/contraste600.js --verificar` desde la raíz, después de verificar `ave600.js`. El campo `puestoAve` del JSON es la etiqueta del primer lugar del tramo, no una traducción. En las coincidencias sin ave, la coordenada indica el primer componente del flanco derecho.
