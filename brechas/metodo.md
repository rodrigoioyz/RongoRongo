# B723 · Reproducción y continuidad de las fuentes

[Verificador](verificar.cjs) · [104 localizadores de B619 a B722](rastro.tsv) · [Auditoría histórica hasta B618](../auditoria/README.md) · [Datos de entrada](../signo028/metodo.md)

## Verificación

Usar la revisión de la rama de investigación que contiene este archivo. Desde la raíz, con Node.js 18 o posterior y sin paquetes externos, indicar la carpeta DATOS que contiene las dos entradas fijadas en [B710](../signo028/metodo.md). Se probó con Node.js 24.14.0.

```sh
node brechas/verificar.cjs DATOS
```

Los nueve programas recalculan **24 tablas con 1 519 filas de resultados** y comparan cada salida con el TSV registrado sin reescribirlo. Los controles comprueban además los encabezados y la anchura de las filas, la secuencia de identificadores y la existencia de los documentos de procedencia. La unidad de resultado cambia entre archivos. Las filas no son observaciones independientes. El verificador no vuelve a descargar fuentes ni aporta una segunda observación humana.

| Programa | Salidas | Pregunta |
|---|---:|---|
| [red](red.cjs) | 2 | Cuánto comparten las piezas |
| [union](union.cjs) | 3 | Qué se puede predecir en otra familia |
| [vecinas](vecinas.cjs) | 2 | Cuándo dos cambios de f son vecinos |
| [alternativas](alternativas.cjs) | 3 | Cuáles son los otros empalmes y cuánto cambia el coste |
| [lengua](lengua/prueba.cjs) | 3 | Si aparecen las cinco grafías previstas |
| [baston](baston/pruebas.cjs) | 4 | Límites del encadenamiento y de la repetición |
| [calendario](calendario/noches.cjs) | 1 | Cuántas posiciones requieren las listas |
| [familias](familias.cjs) | 4 | Qué secuencias atraviesan tres familias |
| [pectoral](pectoral.cjs) | 2 | Cómo se agrupa el entorno de Lb1 |

Las matrices se extraen en orden de catálogo mediante [el lector de B619–B633](../segmentacion/matrices.cjs). Sólo se utilizan los registros gráficos. [B632](../segmentacion/procedencia.tsv) conserva los tríos del Bastón. Para el calendario se incluye [S1](../mamari/journal.pone.0353287.s002.csv). Las referencias externas y los límites de cada control se documentan en el informe respectivo.

## Continuidad

Se conserva intacto el [rastro anterior](../auditoria/rastro.tsv). El suplemento cubre los 93 identificadores B619–B711 del [índice de partida](https://github.com/rodrigoioyz/RongoRongo/blob/4712c9b6975fa101745475a92bf70e6f91744c50/INDICE.md) y B712–B722 en el cierre de esa última revisión. Se comprobó el acceso a los documentos en GitHub. Para cada registro se proporciona el asunto, la revisión y la ruta. La URL se obtiene añadiendo la revisión, una barra y la ruta a `https://github.com/rodrigoioyz/RongoRongo/blob/`. El índice principal enlaza también este control y el balance posterior.

Es una extensión de los localizadores. Los registros no sustituyen la atribución de cada observación a una superficie, una fotografía y un editor. Tampoco restituyen por sí solos los archivos con ruta nula en el [inventario histórico](https://github.com/rodrigoioyz/RongoRongo/blob/4712c9b6975fa101745475a92bf70e6f91744c50/datos/inventario.json).
