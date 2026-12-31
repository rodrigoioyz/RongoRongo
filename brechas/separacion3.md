# B823 · Dos cambios de unión en un mismo pasaje de P y Q

31 de diciembre de 2026 · [Programa](separacion3.cjs) · [Pares completos](separacion3.tsv) · [Recuento](margen3.tsv) · [Pregunta](planTercera.md)

**Un 003 separado en el catálogo puede ocupar la misma posición que un 003 unido.** En la primera línea de P y Q el cambio ocurre en ambos sentidos en solo 38 componentes. En 33 de esos componentes también coincide H. Esto ayuda a leer críticamente el contraste entre 381 – 003 y 381.003 en B.

| Lugar en los 38 componentes de P y Q | P | Q | H |
|---|---|---|---|
| 6 | [Pr1-016](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/P/Pr1-016.png) · 256.3 | [Qr1-010](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/Q/Qr1-010.png) y [Qr1-011](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/Q/Qr1-011.png) · 256 – 3 | Cambia la figura anterior a 3 |
| 17 | [Pr1-025](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/P/Pr1-025.png) y [Pr1-026](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/P/Pr1-026.png) · 730.381 – 3 | [Qr1-019](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/Q/Qr1-019.png) · 730.381.3 | [Hr1-026](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/H/Hr1-026.png) · 730.381.3 |

En el segundo lugar coinciden los 16 componentes anteriores y los 16 posteriores de H, P y Q, hasta dos pares 006.074 en el tramo posterior. A la izquierda P y Q coinciden otros cinco. En el primero, la confianza del catálogo para 256 de Q es **1**, la más baja, y el recorte de 003 incluye otros trazos. En el segundo, 730.381 de P tiene confianza 4 y los registros con 003 de las tres versiones tienen 5. Por eso el segundo es el control más claro. Las cifras de confianza son las del catálogo, sin calibración como probabilidades.

## Cómo se buscaron

Se compara cada 003 de grupo único con cada 003 que cierra un grupo mayor en otra pieza. A ambos lados se extiende la igualdad componente a componente sin saltos hasta una diferencia, barrera o fin de línea. Se exigen al menos dos coincidencias por lado. RRC conserva las letras, incluso al exigir el 3 literal. T, D1 y D2 se comparan por número. Los límites de la secuencia común pueden caer dentro de grupos. La tabla da los grupos extremos y los componentes exactos.

| Edición | Pares con 2 o más por lado | Con 4 o más por lado | Máximo común incluido el 003 |
|---|---:|---:|---:|
| T | 0 | 0 | — |
| D1 | 0 | 0 | — |
| D2 | 3 | 1 | 15 |
| RRC | 3 | 3 | 38 |

D2 conserva otro caso en Kb4#10 y Ga7#4, tras 380.001. Los tres pares RRC se solapan en una sola familia de textos. D2 agrupa 734.3 tanto en Ha1#26 como en Pa1#26 y T da Hr1#27 como 734a.3a. Ni el número de componentes del grupo ni el lugar de separación son uniformes entre ediciones. La coincidencia de 33 es interna a RRC.

En Bv3, donde T separa 381 y 003, este precedente permite considerar la continuidad del componente aunque cambie el corte. No establece una separación de palabras, una diferencia de pronunciación ni una lectura del pasaje de R. No se añade ninguna ocurrencia de la fórmula.

Reproducir con `node brechas/separacion3.cjs cotejo --verificar`.
