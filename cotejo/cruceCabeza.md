# B609 · Qué aporta 003 cuando ya está presente 670 o 671

29 de diciembre de 2026 · [Índice](../INDICE.md) · [Criterios](planCabeza.md)

[Programa](cruceCabeza.js) · [Resultados](cruceCabeza.json) · Ejecutar `node cotejo/cruceCabeza.js --verificar`

**La mayor concentración de 099 se da al combinar los rasgos.** Si sabemos de antemano que la figura será 099 o 522, los pocos ejemplos exclusivos favorecen 099 con cualquiera de ellos. Si queremos anticipar qué sigue entre todos los signos, la combinación es bastante más selectiva.

A indica que cada uno de los dos grupos precedentes contiene 003. B indica que el inmediato anterior incluye 670 o 671, con o sin otros elementos. Se exige lectura numérica completa de los tres grupos, sin cruzar renglones. Se eligen solo figuras simples para las columnas 099 y 522, admitiendo letras. El total de posiciones incluye todas las continuaciones legibles, simples o compuestas.

| Contexto previo | Posiciones en el registro con letras | 099 | 522 | Otras | Frecuencia de 099 |
|---|---:|---:|---:|---:|---:|
| Ambos | 7 | 5 | 0 | 2 | 71,4 % |
| A sin B | 98 | 1 | 0 | 97 | 1,0 % |
| B sin A | 76 | 2 | 0 | 74 | 2,6 % |
| Ninguno | 6886 | 17 | 62 | 6807 | 0,25 % |

**Qué separa las hipótesis.** En Bv8 G6 aparece 099 tras dos grupos con 003 sin 670 ni 671. En Aa2 G51 y Hr3 G51 aparece 099 tras 011.670 y 670 respectivamente, sin 003 en el grupo inmediato. Pr3 G44 conserva 099 sin cumplir ninguna de las dos condiciones, aunque su vecino inmediato sí contiene 003. Estos contrastes impiden exigir uno u otro rasgo. En los tres registros el cruce conserva los mismos cinco, uno y dos aciertos, en los mismos objetos.

**Qué no se puede separar.** Los cinco casos conjuntos son Ab3, Ab5, Cb8, Cb12 y Qr3. El otro 670.003 de Ab3 precede a 736.003 y el de Db2 precede a 095f.095f. Los dos de Tahua no son independientes. Los resultados se eligieron después de ver estas fórmulas [en la serie anterior](antesDeAspa.md). No se atribuye una probabilidad de desciframiento a la proporción.

## Si solo se inspecciona el grupo inmediato

| Grupo anterior | Continuaciones legibles | 099 | 522 |
|---|---:|---:|---:|
| 670 con 003 en cualquier orden | 7 | 5 | 0 |
| 670 sin 003 | 76 | 2 | 0 |
| 671 con 003 | 1 | 1 | 0 |
| 671 sin 003 | 2 | 0 | 0 |
| 003 sin 670 ni 671 | 351 | 2 | 2 |

Con un solo vecino entra Cb11, que comienza con 003.670 y sigue con 099. El grupo conjunto inmediato recupera por tanto seis de ocho, incluyendo ese comienzo. La serie larga anterior deja de ser indispensable. El único 671.003 viene de Cb8. Al separarlo, el contraste se mantiene para 670. Aún no hay base para asegurar que 671 desempeñe exactamente la misma función.

## Auditoría

El registro tiene 95 figuras simples de las dos familias. La primera tabla admite 87. Se excluyen Ab8 G6, Cb11 G2, Cb13 G1, Pr2 G30, Hv12 G36, Kr1 G3 y G14 y Na3 G13 por frontera o duda en alguno de los dos grupos anteriores. Por eso no se divide por los mismos totales de [B607](antesDeAspa.md). Los términos *anterior* y *siguiente* se refieren al orden de la transcripción, no a distancias físicas.

En el JSON, cada tripleta contiene el número de posiciones legibles y los dos recuentos de 099 y 522. En *dos* y *uno*, el primer dígito codifica la presencia de 003 en ambos grupos o en el inmediato, respectivamente, y el segundo la del conjunto 670/671 en el inmediato. El archivo permite examinar también los seis grupos posteriores dudosos que quedan fuera de la tabla de un vecino. Se usan [las mismas fuentes gráficas que en B606](tramo450.md).
