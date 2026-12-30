# El testimonio de Metoro · Material de reproducción

El recitado de Metoro presenta asociaciones transferibles entre cuatro piezas de Rapa Nui. Este análisis estudia esas asociaciones. No asigna lecturas a los signos. Para los antecedentes y el historial de enmiendas véanse [Bibliografía comentada](BIBLIOGRAFIA.md) y [Bitácora](BITACORA.md).

[Leer el manuscrito](ARTICULO.md) · [Ver la figura de sensibilidad](sensibilidad.png) · [Índice general](../../INDICE.md)

## Archivos de publicación · M22

[PDF](Metoro_M22.pdf) · [Word firmado](Metoro_M22.docx) · [Word sin firma](Metoro_M22_Anonimo.docx) · [Suplemento de reproducción](Suplemento_Metoro_M22.zip) · [Facsímil de Jaussen de 1893](Jaussen_1893_CSIC.pdf)

La copia de Word sin firma omite el nombre del autor. El enlace al repositorio y el ZIP permiten identificarlo. El suplemento reúne el manuscrito M22 y los programas y resultados del [corte M21](https://github.com/rodrigoioyz/RongoRongo/tree/074e8c97f391619a01192348257ea62c7406504c/articulos/metoro). Las [huellas SHA-256](SHA256SUMS_M22.txt) permiten verificar los cinco archivos desde esta carpeta. En Linux, ejecutar `sha256sum -c SHA256SUMS_M22.txt`. En PowerShell, `Get-FileHash -Algorithm SHA256 -LiteralPath .\Jaussen_1893_CSIC.pdf` permite cotejar el PDF con la primera entrada de la lista.

El facsímil se conserva sin modificaciones. Procede de la Biblioteca Tomás Navarro Tomás del CSIC y se distribuye bajo [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Véanse el [registro de Simurg](https://simurg.csic.es/view/2116694) y el [cotejo por página](fuentes/JAUSSEN.md).

## Versión anterior M16

[PDF](Metoro_M16.pdf) · [Word firmado](Metoro_M16.docx) · [Word sin firma](Metoro_M16_Anonimo.docx) · [Suplemento anterior](Suplemento_Metoro_M16.zip) · [Huellas de M16](SHA256SUMS_M16.txt) · [Manuscrito de esa entrega](https://github.com/rodrigoioyz/RongoRongo/blob/6c76be4f61508abfa55df20fcc3f4b1868780cc7/articulos/metoro/ARTICULO.md)

## Revisión de fuentes y filología · M13–M22

La edición de Jaussen de 1893 describe cómo dividió el canto. Al interpretar los 78 aciertos de 83 hay que tener en cuenta que las cuatro piezas comparten anotador. Los dos resúmenes y la discusión del artículo incorporan esa limitación.

- [Facsímil de Jaussen y recuentos por pieza](fuentes/JAUSSEN.md). Las 83 líneas coinciden. Los totales de caracteres, segmentos y grupos gráficos difieren.
- [Fischer en su contexto](fuentes/FISCHER.md). Consulta directa del cuerpo del capítulo 9, pp. 47–57, el pasaje de las pp. 227–228 y las notas de las pp. 570–573. Queda pendiente el libro íntegro.
- [Control sin posición en ambas fases](SIN_POSICION.md) y [contraste de la familia 009](filologia/README.md#el-caso-009-en-fischer).
- [Cotejo y controles reproducibles](filologia/README.md). Incluyen la última página del repertorio, seis pasajes dudosos, grafías, numerales y el glosario tras reagrupar códigos. No se alteraron los datos del análisis principal.

Una [versión preliminar del artículo](https://github.com/rodrigoioyz/RongoRongo/blob/9580a96958591a2544b87c9b11e9922c3343ebf0/articulos/metoro/ARTICULO.md) se conserva en la historia. El control con IA del impreso no sustituye la revisión de los manuscritos por especialistas y hablantes de rapanui.

## Actualización tras la réplica

El [contraste de las ejecuciones](contraste/README.md) documenta los resultados enviados por Claude, la interpretación de los 134 cambios, la autoría del comentario francés de Bv4 y las dos referencias usadas en la prueba de orden. Se puede consultar directamente el [recitado de análisis por línea y segmento](analisis/recitado_98.json), el [vocabulario cotejado](analisis/vocabulario_cotejado.csv) y el [resultado del cotejo de 240 segmentos](contraste/muestra240.json). El fichero de entrada original se conserva para reproducir las cuatro versiones.

## Qué archivos corresponden al artículo

| Carpeta | Versión | Intervenciones sobre el original | Identificación D1 / D2 | Glosario D1 / D2 |
|---|---|---:|---:|---:|
| original | Matriz de partida | 0 | 78 / 77 | 39,7 / 39,1 % |
| revisado | Primera propuesta recibida | 61 | 78 / 78 | 39,8 / 39,2 % |
| intermedio | Primer cotejo ampliado | 85 | 78 / 78 | 40,4 / 39,9 % |
| analisis | Corte utilizado en el manuscrito | 98 | 78 / 78 | 40,4 / 40,1 % |

Las cuatro versiones se comparan sobre las mismas 83 líneas. Las diferencias entre tasas reflejan también cambios en el glosario y en su denominador. Los parches de `replica/` son alternativas que se aplican al mismo original. En orden, los nombres son `correcciones_recitado.json`, `cotejado.json` y `definitivo.json`. Este último es la versión de trabajo para este artículo. El campo `segmento` siempre se refiere al original antes de aplicar el parche. Se conserva íntegra la matriz de signos.

La carpeta `cotejo` recoge tres revisiones de bloques contiguos que se terminaron antes de consultar la clave y tres revisiones por tablilla. En `analisis/vocabulario_cotejado.csv` la etiqueta previa y la forma revisada tienen columnas distintas. Las palabras con más de una ocurrencia pueden corresponder a varias grafías y los códigos son identificadores de trabajo. Las fichas y las notas se refieren a las páginas impresas de Barthel (1958). Para [el PDF del capítulo](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf) se resta 168 a la página impresa. El estudio no distribuye las imágenes del libro.

## Reproducir

Desde la raíz del repositorio o del suplemento extraído, utilizar Python 3.12, NumPy 2.3.5 y Node.js 24. Los cálculos se hicieron con Python 3.12.16 y Node.js 24.14.0. Los directorios de salida han de ser nuevos. En el suplemento se incluyen las dos entradas base de [3ef2051](https://github.com/rodrigoioyz/RongoRongo/tree/3ef2051d903f9e296297a75f39f123ec7d7218e4). El programa comprueba sus huellas antes de procesarlas.

```sh
python articulos/metoro/replica/reproducir.py . control
python articulos/metoro/replica/reproducir.py . corrida --modo completo --procesos 4
```

La primera orden prueba el parche, el inventario, las dos alineaciones, ocho medidas simuladas y los numerales. La segunda genera la serie completa en un directorio nuevo y compara las salidas con el archivo conservado. Para cambiar de versión se añade `--edicion original`, `--edicion revisado` o `--edicion intermedio`. El valor por defecto es `analisis`. Dejar activados los controles de Python, sin -O. Las funciones de simulación y las semillas son las mismas en todas las versiones.

El motor Python funciona sin compilar. La serie completa puede tardar horas. Para acelerar, compilar el archivo `motor.cpp` en el directorio `articulos/metoro/replica` sin opciones de matemática aproximada. El código se limita a estas matrices y a esta configuración. En Windows con las herramientas de Visual C++ se usó la primera orden. La segunda es la opción para Linux.

```sh
cl /O2 /EHsc /std:c++17 /fp:precise /LD motor.cpp /Fe:motor.dll
g++ -O3 -std=c++17 -ffp-contract=off -fPIC -shared motor.cpp -o motor.so
```

El motor opcional se carga si el binario compilado está junto al programa. El generador aleatorio sigue siendo NumPy. Se compara el ajuste observado con Python antes de la simulación. El paquete se distribuye sin binarios. En Windows se ejecutó el motor acelerado y se probó el control portátil en Python. No se probó la compilación de Linux.

### Controles añadidos en M20 y M21

Los dos programas siguientes se ejecutan por separado desde la raíz. Cada uno vuelve a escribir la salida correspondiente en el directorio del artículo. Para conservar intacto el corte entregado se puede trabajar en una copia extraída del ZIP.

```sh
python -B articulos/metoro/filologia/formas_009.py
python -B articulos/metoro/replica/sin_posicion.py
```

Las salidas son [formas_009.json](filologia/formas_009.json) y [sin_posicion.json](analisis/sin_posicion.json). Las matrices gráficas y el registro verbal se mantienen intactos.

## Qué comprueba cada archivo

- `replica_complementos.json` contiene el reconocimiento y el glosario. Semilla 11, 20.000 permutaciones y 5.000 remuestreos de líneas. La selección de las parejas emplea 400 desplazamientos.
- `replica_vecinos.json` usa semilla 2026. Cada edición contiene 400 nulos, 800 escenarios con dependencia y 40 grupos de 40 recitados para el tamaño del contraste.
- `replica_registro.json` usa semilla 2027. Añade 400 nulos y 200 escenarios de dependencia por edición. Con la entrada anterior se alcanzan 6.800 recitados en las dos ediciones.
- `ampliacion.json` prolonga el ensayo externo con los índices 40–199 (160 × 40 × 2) e incluye 400 casos adicionales con expresión fija dentro de pieza (semilla 2028). En total se evalúan 20.000 recitados simulados por versión, sin contar recálculos de control. Las comparaciones entre versiones utilizan las mismas semillas. No constituyen cuatro muestras históricas.
- `precision.json` compara la regla del percentil interpolado con la de *p* ≤ 0,05. El programa recalcula los empates al quinto decimal. `control_local.json` verifica las tasas de la variante restringida a cada pieza y suministra los puntos de la figura junto con `replica_vecinos.json`.
- `orden_D1.json` y `orden_D2.json` se obtienen mediante el control reconstruido de orientación y orden de líneas. Semilla 20261230. El programa anterior de orden no estuvo disponible.
- `ventanas.json` reúne las pruebas de numerales con distintos márgenes y exclusiones. Las referencias son enumeraciones de rotaciones y de reasignaciones dentro de las líneas.
- `referencia` conserva las salidas entregadas para el corpus anterior. Para comprobar las discrepancias, ejecutar desde la raíz `python articulos/metoro/replica/auditar_cambios.py . articulos/metoro/referencia articulos/metoro/original` en un lugar donde no exista `diferencias.json`. Los cálculos de Python coinciden con los 31 valores individuales discrepantes de la réplica acelerada. El resto son tres medias.

Los programas de identificación, glosario y calibración recibidos se preservan como material de procedencia. El módulo anterior disponible no admitía el argumento de agrupación ni aplicaba el desempate solicitado. `compatibilidad.py` reconstruye esas operaciones. Para replicar, utilizar el programa de entrada descrito arriba. Ejecutar directamente los módulos históricos omite la adaptación.


## Figura 1

Para reconstruir la figura a partir de los dos archivos de resultados en `analisis`, instalar también ReportLab, Pillow y pypdfium2. Desde la raíz, ejecutar `python articulos/metoro/replica/figura.py figura_metoro`. Se crea una carpeta nueva con el PNG y el PDF vectorial. El tipo de letra puede variar si no está instalada la familia Times New Roman de Windows.
