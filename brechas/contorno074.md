# B986 · ¿Los trazos laterales de 074 permiten separar hua de huaga?

[Programa](contorno074.cjs) · [47 fichas en orden ciego](contorno074.tsv) · [Totales por tablilla y composición](saldoContorno.tsv) · [Inventario de imágenes consultadas en esta serie](calcos074.tsv)

Se tomaron todos los grupos de RRC con 074 de las 83 líneas con recitado. Dos evaluadores de IA, en sesiones separadas del mismo modelo, vieron los 47 calcos numerados sin códigos, procedencias ni palabras. El orden es el de los identificadores ordenados por SHA-256 de `B986/` más el identificador. Se conservan ambas secuencias de respuestas en el programa. La repetición del juicio con un mismo modelo limita el alcance del acuerdo. Los evaluadores no aportan dos testimonios históricos ni dos peritajes humanos.

- **D** si el objeto alargado, piriforme o colgante tiene al menos dos trazos cortos o salientes laterales. No se cuentan dedos ni apéndices de otros elementos.
- **L** si se distingue el objeto y su borde es liso o tiene una sola marca.
- **X** si no se puede decidir o hay desacuerdo.

Ambos clasificaron 26 como D, 20 como L y uno como X (Ev1 G35). Se cruzaron los dictámenes con las posiciones de [B981](interpolarHua.md) sin recalcularlas. Cada columna cuenta grupos a un segmento o menos de la expresión indicada. Cabe más de una coincidencia por grupo. Se distingue *huaaga* de *huaga*. La columna de calabaza agrupa *hue, hipu, hipuga, ipu* como en B981.

| Forma RRC | Grupos | hua | huaga | ki te | Calabaza |
|---|---:|---:|---:|---:|---:|
| Aislada L | 7 | 2 | 0 | 4 | 4 |
| Compuesta D con 006 | 13 | 4 | 4 | 6 | 0 |
| Compuesta D sin 006 | 13 | 7 | 0 | 4 | 0 |
| Compuesta L con 006 | 4 | 2 | 0 | 0 | 0 |
| Compuesta L sin 006 | 9 | 2 | 1 | 4 | 1 |
| Compuesta X sin 006 | 1 | 0 | 0 | 0 | 0 |

## Dónde falla la predicción

| Línea | Calco | Grupo RRC | Expresión próxima |
|---|---|---|---|
| Br9 | [![Ba9-018](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Ba9-018.png)](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Ba9-018.png) | 006.074, D | *ki te huaga* |
| Br8 | [![Ba8-041](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Ba8-041.png)](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Ba8-041.png) | 006.074, D | *mai tae hua ia* |
| Cb8 | [![Cv8-028](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/C/Cv8-028.png)](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/C/Cv8-028.png) | 006.074, D | *ki te huaga* |
| Cb5 | [![Cv5-021](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/C/Cv5-021.png)](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/C/Cv5-021.png) | 006.074, D | *rima ma te hua* |
| Ca2 | [![Cr2-019](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/C/Cr2-019.png)](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/C/Cr2-019.png) | 074.062, L | *ki te huaga o te hoi hatu* |
| Ev7 | [![Ev7-002](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/E/Ev7-002.png)](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/E/Ev7-002.png) | 074, L | *kua hua te hipu* |

El primer par mantiene número, contorno y tablilla. El segundo da la misma alternancia en Mamari. De los doce grupos **006.074 exactos** de RRC, diez son D. Entre esos diez, cuatro se aproximan a *huaga*, dos a *hua* y cuatro a ninguna de las dos. Tres de las cuatro coincidencias con *huaga* pertenecen a B. Quitando B solo queda Cb8 para esa combinación. En Ca2 hay un encuentro de *huaga* con un objeto L y un puño 062. Merece conservarse como excepción al criterio gráfico, con la incertidumbre de la posición oral.

En la dirección inversa, los cinco grupos próximos a las voces de calabaza son L. Solo cinco de los veinte L se acercan a esas voces. **Los trazos laterales descartan mejor una denominación de calabaza en esta muestra de lo que distinguen el predicado del nombre.** Aislamiento y contorno están confundidos, ya que los siete aislados son L. Con solo los compuestos queda una coincidencia de calabaza entre 13 L y ninguna entre 26 D. Es una clasificación visual retrospectiva de un subconjunto del mismo material de B983. D y la letra f de T se definen de manera diferente.

## Reproducción

El [inventario](calcos074.tsv) incluye las imágenes de contexto, además de los 47 objetivos. Para cada PNG se calculó el identificador de objeto Git y se comparó con el de la [versión de origen](https://github.com/gpblaney/rongorongo/tree/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25). El guion indica metadato ausente, incluidos dos calcos de contexto sin transliteración recuperada, Ba1-048 y Bb4-001. La opción `--png=directorio` apunta al directorio con las carpetas por tablilla. La verificación reproduce los cruces y los identificadores a partir de los dictámenes registrados. Una evaluación visual nueva tendría que producir sus propios dictámenes antes de abrir la tabla de correspondencias.
