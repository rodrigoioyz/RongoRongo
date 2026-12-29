# ¿Qué parte de una entrada del Bastón se encuentra en las piezas con voz?

**B127 · 27 de diciembre de 2026** · [Plan](planPuenteVoz.md) · [Programa](puenteVoz.js) · [Ocurrencias, coordenadas y etiquetas](puenteVoz.json)

Antes de asignar palabras se cotejaron los códigos de las 218 entradas estrictas con todos los grupos gráficos de las 83 líneas que tienen recitación en la matriz del proyecto. Hay 90 primeros grupos X.076 diferentes, 190 inicios completos X.076 – Y, 212 finales Y – Z y 218 tríos distintos. Las columnas de abajo son apariciones externas, no tipos.

| Qué se conserva | D1 grupos | D2 grupos | D1 componentes | D2 componentes |
|---|---:|---:|---:|---:|
| X.076 | 6 | 6 | 9 | 8 |
| X.076 – Y | 0 | 0 | 0 | 0 |
| Y – Z | 14 | 12 | 30 | 32 |
| X.076 – Y – Z | 0 | 0 | 0 | 0 |

**La carencia empieza antes de alinear la voz.** Ni siquiera al permitir cambios en los límites de grupo se recupera en las 83 líneas un solo inicio completo de dos campos con la misma secuencia de componentes. Se exigió el mismo orden, sin atravesar 000 ni cambiar de línea. Esto limita la transferencia directa, sin excluir una paráfrasis o una variante gráfica.

## Por qué se pierde el primer grupo en B126

* En Br10, D1 da 430.076 en G17 y G18 con proyecciones W18 y W19 de clases opuestas. D2 conserva tres grupos en G17–19, pero ahora W18 cae antes del primero. [B51](competencia.md) ya mostró el problema de asignar *manu* en ese tramo.
* El grupo 326.076 de Bv2 se proyecta en W51 en D1 y W52 en D2. Un cambio de un segmento invierte la clase del contexto.
* Bv5 conserva un 430.076 sin etiqueta en W46. En D1 se suma un 600.076 en W50. En Er8, W45 y W46 compiten por el mismo 470.076 en ambas ediciones. No se pueden usar como dos testimonios.

Por tanto el contraste sí llega a cuatro formas iniciales en D1 y tres en D2, pero ninguna cumple la condición de tres proyecciones etiquetadas y utilizables en dos líneas. La puntuación de X sin 076 corresponde a otra clase de unidad.

## Dónde queda una comparación genuina

Dos finales de grupos completos se repiten en más de una tabla recitada en ambas ediciones. Son 430 – 002 en Aa5 y Cb5, y 400 – 002 en Ab7 y Ca10. Permiten preguntar si existe una misma construcción oral al cambiar de tabla. No conservan el primer término de I. No bastaría encontrar un sustantivo para llamar resultado al segundo puesto de la pareja.

Ejecutar `node baston/puenteVoz.js I.csv --verificar`. Los campos de proyección son número oral, grupo, motivo de exclusión y las dos etiquetas operativas de B124.