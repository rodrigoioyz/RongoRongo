# B901 · Qué palabra gana cuando ambas compiten por el mismo dibujo

[Diseño](planPoste.md) · [Programa](eleccionPoste.cjs) · [Asignaciones](eleccionPoste.tsv) · [Resultados y sensibilidad](tasasPoste.tsv)

En cada línea se localizaron los W con palabras completas *toga* o *rima*. Quedaron fuera *totoga*, *erima* y otras grafías unidas. La asignación solo recibe las posiciones de G proyectadas al centro W según B875 y las posiciones de los W candidatos. Nunca invierte el orden ni reutiliza un W. Primero maximiza parejas y luego minimiza la suma de las distancias absolutas. Se abren las palabras una vez terminada la asignación. La línea Ev se recorre en el sentido del recitado. El W que contiene ambas palabras, Ab8 W73, queda lejos de todos los grupos de dos componentes del contraste.

## Sin Bv10, el ejemplo que originó la pregunta

| Registro y margen en W | Grupos | Asignados | Aciertos por base | Aciertos por final | Casos con predicciones distintas |
|---|---:|---:|---:|---:|---:|
| T centro | 27 | 8 | 8 | 8 | 0 |
| T ±1 | 27 | 18 | 15 | 14 | 1 |
| T ±2 | 27 | 20 | 17 | 16 | 1 |
| T ±3 | 27 | 23 | 19–20 | 18–19 | 1 |
| D1 ±2 | 27 | 20 | 17 | 16 | 1 |
| D2 ±2 | 24 | 20 | 16 | 15 | 1 |

En T a dos W no hay empates. De los 16 compuestos con base 004, nueve se asignan a *toga*, uno a *rima* (Ev1) y seis quedan sin pareja. De once con 073, ocho se asignan a *rima*, dos a *toga* (Aa2) y uno queda libre (Bv11). **17 de 20 cuenta solo las parejas, 17 de 27 cuenta toda la muestra**. En Aruku Kurenga las nueve parejas de trece grupos siguen el patrón. En Tahua solo tres de cinco. Al quitar además Aa2, ambas reglas hacen las mismas 16 asignaciones acertadas de 17 parejas para 24 grupos.

El resultado describe la distribución del recitado. Las palabras candidatas se conocen de antemano y el método no busca otros nombres. En Bv9 se conserva W47 para G39, dejando libre G41 pese a que W47 cae también en su margen. W49 contiene *totoga*. La diferencia de un acierto entre reglas depende íntegramente de [Aa2 G13](crucePoste.md), discutido por la edición. No hay base para preferir una regla causal.
