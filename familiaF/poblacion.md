# B653 · Qué bases permiten aislar la f en catorce objetos

29 de diciembre de 2026 · [Inventario anterior](../variantes/README.md) · [Diseño](plan.md)

Amplié el censo de las 33 bases de B645 a los 244 renglones de la capa con letras de B635. La [tabla de las 33](bases.tsv) separa las piezas que contienen f, las que ofrecen las dos opciones dentro del mismo objeto, las que permiten igualar forma simple o compuesta y las que conservan además ambos grupos exteriores. “Lisa” significa sin letras en la transcripción. No presupone que la madera esté lisa.

|Filtro|Componentes|Con f exacta|Bases|
|---|---:|---:|---:|
|Dos formas admisibles|3246|413|33|
|Alternancia en el mismo objeto|1789|353|33|
|También igual condición simple o compuesta|1387|302|31|
|También con ambos vecinos y alternancia todavía observable|1090|252|29|

De los 4022 componentes de estos números, 154 llevan f junto a otra letra y 622 solo otras letras. Las marcas combinadas se conservan en el recuento de excluidos. Entre los 110 estratos finales, **088 y 523** carecen de contraste ya al igualar la unión. **005 y 520** lo pierden al exigir ambos vecinos. Once bases de las 29 restantes solo se comparan en una familia de textos. Para una repetición entre familias quedan 18, algunas con muy pocos ejemplos. Una fila con ceros en la prueba queda sin evaluar.

B645 proporciona las columnas finales de cada fila (número de piezas con los dos dibujos y puntuaciones geométricas por versión). Son antecedentes de forma y se mantienen separados de la prueba de contexto. [Código](base.cjs) · [Desglose y exclusiones](base.json).

## Precisión de las tres pruebas secundarias antes de calcularlas

Medir la diferencia en proporción de una propiedad entre marcados y lisos. Promediar por igual las condiciones de unión si se distinguen, luego las piezas dentro de familia, las familias dentro de base y las bases. Para pertenencia a compuesto barajar dentro de pieza y base. Para duplicación numérica y contacto con otra base marcada, conservar además simple o compuesto y exigir un componente visible a cada lado del centro, incluso dentro de un grupo. En duplicación cuenta la misma base numérica independientemente de las letras. En contacto cuenta f sola en otra de las 33 bases. Reasignar también las letras vecinas en cada barajado dentro de pieza, base, condición de unión y disponibilidad de los dos vecinos. Cada propiedad es binaria, aunque se observe en ambos lados. Usar 4999 barajados con semilla 653 para cada contraste y dos veces la cola menor con corrección de una unidad, acotada en 1. Ajustar por Holm las tres probabilidades. Las posiciones de un pasaje repetido podrían no ser intercambiables.
