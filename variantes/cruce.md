# B638 · Veinticinco cambios de base en lugares de una misma pieza

29 de diciembre de 2026 · [Serie de segmentación](../segmentacion/README.md) · [Protocolo](plan.md)

Al comparar la fuente literal con D2 se aceptan **230 de 244 líneas** mediante correspondencia recíproca por secuencia. Dentro de ellas se localizan 9.176 centros por sus dos vecinos de cada lado. Para identificar cada línea se usa su secuencia completa, incluido el centro. Para ubicar el lugar dentro de esa línea se oculta el centro. El procedimiento es un cotejo, no una predicción independiente.

| Al confrontar con D2 | Mismo número | Número diferente | Sin resolver |
|---|---:|---:|---:|
| Mismos cuatro límites de grupo | 8.416 | 21 | 1 |
| Distintos límites | 734 | 4 | 0 |
| Total | 9.150 | 25 | 1 |

El único centro desconocido es Pv5#6.1. En D1 se admiten 237 líneas y 10.174 lugares. Todos conservan número y partición en esa selección. D1 deriva de los registros con letras. Es un control de transformación. Ni D1 ni D2 certifican las letras que se suprimieron. Se usan números absolutos para no excluir orientaciones solo en algunas bases. Los 128 se excluyen también del cotejo local.

## Diferencias que pueden afectar hipótesis anteriores

- **001 y 011** cambian de uno a otro en Br7#21.1, Sb7#21.1 y Kv2#5.2. No debe interpretarse un cambio de estos números entre objetos sin revisar los dibujos.
- Ca3#17.1 lleva **252f** y el lugar asociado en D2, Ca3#19.1, lleva **522**. Cambia la agrupación. El lugar necesita verificación antes de incorporarse a un inventario de cabezas 522.
- En Sa1#16.1 aparece **022f**, mientras que D2 sitúa **010** en Sb2#15.2. Se modifica la partición. Los testimonios independientes de B, C y E del control de B637 no necesitan ese ejemplo.
- En Hv6#16.1 y Pv5#25.1 las formas 344b y 344c corresponden a 346 en D2. Solo el primer caso mantiene la partición. No se puede contar automáticamente como una innovación del segundo escriba.

No se presume que el centro propuesto sea correcto si cambian los flancos exteriores, ni que todos los demás centros sean idénticos en el soporte. La coincidencia exigente de los vecinos favorece pasajes fáciles. De los 13.063 componentes quedan 3.887 fuera de la comparación D2, incluidos los que carecen de cuatro vecinos, las líneas descartadas y los casos ambiguos. La elevada conservación entre los localizados no estima una tasa general de error.

[Programa](cruce.cjs) · [Correspondencias de líneas con sus rivales y los 25 cambios](cruce.json). La opción `--sitios` entrega el resultado para cada referencia, incluidas las excluidas. En las cuatro posiciones de la máscara de límites, 1 significa cambio de grupo y 0 continuidad.
