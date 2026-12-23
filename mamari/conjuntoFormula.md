# R109 · La variante de Londres compite con la forma de las otras tres piezas

[Regla de R108](retornoFormula.md) · [Programa](conjuntoFormula.js) · [Datos por consulta y por componente](conjuntoFormula.json)

Se reunieron todas las líneas de las matrices fuera de A, B, C y E. El modelo aprendido en Tahua y Mamari recibió, por separado, las cinco expresiones de B y las cinco de E en orden de inscripción. No se especificó tablilla de destino. Se conservó la búsqueda dentro de línea de R108. D1 comprende 6 436 ventanas y 6 023 cadenas distintas. D2 comprende 7 067 ventanas y 6 563 cadenas distintas, incluidos fragmentos X. Cambian tanto la cobertura como la transcripción.

| Consulta y matriz | G, H y R con 600 | K con 400 | G, H y R solo centro | K solo centro | Ambas solo extremos |
|---|---:|---:|---:|---:|---:|
| B · D1 | 1 | 2 | 1 | 39 | 46 (2) |
| E · D1 | 1 | 2 | 1 | 75 | 42 (96) |
| B · D2 | 1 | 3 | 1 | 26 | 48 (3) |
| E · D2 | 1 | 4 | 1 | 172 | 19 (3) |

Entre paréntesis figura el total de cadenas empatadas, incluidas las dos formas buscadas. Los demás rangos de las dos formas son únicos. La clasificación mantiene cinco posiciones y anula la contribución de las que no se evalúan. Las tres ocurrencias con 600 cuentan como una única cadena. La otra aparece en K.

## Qué cambia con el ave

La misma consulta favorece la grafía con 600 aunque también localice K. El peso de *manu* aprendido para 600 es mayor que para 400. El método de exceso absoluto es sensible al número de ejemplos. Las dos palabras de partida para el ave son idénticas. No hay información que distinga especies.

**Con el centro solo se recupera en primer lugar la forma con 600. Para recuperar bien K ayudan los extremos.** De esos dos puestos, 004 aporta entre 15,81 y 15,83 puntos y 059 entre 0 y 0,97 a la cadena de K. El 059 no explica por sí solo el aumento. Los rangos también dependen de los puntos que suman los competidores. En D2, desde B, la cadena de Pa10 que comienza en el componente 18 supera a K. Desde E, dos alternativas empatan en segundo lugar, entre ellas Hb8, componente 15.

## Límite de la transferencia

Los primeros puestos corresponden a la recuperación de cadenas previamente identificadas. Ni una puntuación ni un rango constituyen una traducción. Las variantes gráficas con letras y el contacto entre figuras se pierden al extraer los componentes numéricos. Los registros D1 y D2 y las dos expresiones de Metoro no son réplicas independientes. Para decidir si la versión con 400 cambia el referente se necesitaría una indicación semántica adicional que distinguiera ambas aves.
