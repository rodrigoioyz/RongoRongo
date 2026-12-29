# Si 076 abre lo siguiente, ¿dónde estarían los nombres?

**B130 · 27 de diciembre de 2026** · [Predicciones y diagrama verbal](planCorteAlterno.md) · [Código](corteAlterno.js) · [Casos por dirección](corteAlterno.json)

Desplazar la frontera al interior del compuesto cambia la interpretación. La base X pasa al final de la entrada previa. La unidad que se compara ahora sería **076 – Y – Z – X de la entrada siguiente**. Se conjetura que Y introduce una función o título y Z una persona. La última X sería su ascendiente. Se ensaya también la asignación inversa de Y y Z. No se ha identificado ninguna de esas palabras.

En las dos genealogías históricas empleadas como control en [B128](sucesion.md) hay seis y cinco ventanas, respectivamente, en que se pueden seguir dos enlaces consecutivos entre tres personas distintas. Las ventanas se solapan. La pauta es detectable por identidad de nombres anotados, sin necesidad de reconocer un verbo.

| Lectura de los grupos | Pares de entradas desplazadas | El ascendiente pasa a persona presentada | La persona pasa a ascendiente | Cadenas de dos enlaces |
|---|---:|---:|---:|---:|
| Persona en Z, sin cruzar barras | 73 | 0 | 0 | 0 |
| Persona en Y, sin cruzar barras | 73 | 0 | 2 | 0 |
| Persona en Z, admitiendo barras | 115 | 0 | 2 | 0 |
| Persona en Y, admitiendo barras | 115 | 0 | 2 | 0 |

El primer control de 73 omite los pares si cualquiera de las dos unidades nuevas requeriría cruzar una barra. Cada una de las dos lleva su X de cierre. Si también se requiere que el grupo que presta el último X sea el comienzo de otro trío completo quedan **34**. En esos 34 no hay un solo enlace literal en ninguna dirección ni asignación. En los 73 tampoco se mantiene idéntico el supuesto título de una entrada a la siguiente. Esto restringe una lista con título fijo escrito en cada entrada, no una lista que lo omite.

### Dónde se producen las excepciones

* Los dos enlaces de Z al admitir barras ocurren en I10 #107 e I12 #26. El caso I10 termina en 280 y dos comienzos más tarde se encuentra 280.076. [B92](basePares.md) documenta el desacuerdo sobre la barra de I10. En I12 cambia además la variante de 090 en el segundo final.
* Con Y como persona, ambos enlaces literales están en I14, inicios #13 y #74. Las bases son 386 y 071. Ninguno prosigue en otro enlace.
* Si se borran las letras y se evitan las barras, la asignación Z da 0 y 1 y la asignación Y da 1 y 2. Aun permitiendo todos los cruces y la simplificación numérica no se forma una cadena de dos enlaces con personas distintas.

El resultado va contra extender una pauta genealógica de personas contiguas y nombres invariables a toda la serie de tríos. La restricción de no cruzar barras es un control y no una propiedad demostrada de las barras. Un corte alternativo sin sucesión familiar, o una enumeración de resultados de distintas uniones, sigue siendo posible. **El fallo de esta genealogía no convierte automáticamente X.076 en verbo.**

Ejecutar `node baston/corteAlterno.js I.csv --verificar` después de B128. El JSON llama «asciende» al caso donde el ascendiente pasa a persona presentada, y «desciende» al otro. En la prueba con Y, los campos internos llamados Zi y Zj contienen las posiciones de persona ensayadas, es decir, Y.