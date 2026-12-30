# B725 · Qué añade la comparación de 306.003 – 028.095

30 de diciembre de 2026 · [B721](familias.md) · [Programa](comparadores.cjs) · [Resumen](dosCampos.tsv) · [Lugares con las dos iniciales](mismasIniciales.tsv) · [Claves repetidas](recurrentes.tsv) · [Sensibilidad por posición](letrasPosicion.tsv)

**El vínculo entre los pasajes tiene antecedentes directos.** La aportación de este control es medir la estabilidad del resultado cuando cambia la manera de representar los signos. Se seleccionaron los criterios con conocimiento de B721. No se reclama prioridad sobre el reconocimiento de la secuencia.

## Qué estaba documentado

- [Barthel, 1958, pp. 152–153, nota 2](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=163) incluye 306.3 entre las posibles agrupaciones de inicio de sección. Eso concierne al primer grupo y no identifica las palabras del pasaje.
- [Richard Sproat](https://richardsproat.com/ror/) buscó correspondencias aproximadas sobre una reducción numérica. Publicó las comparaciones de Hr7 con [Ab2](https://richardsproat.com/ror/matches/Hr07_Ab02.html), [Qr8](https://richardsproat.com/ror/matches/Hr07_Qr08.html), [Qv4](https://richardsproat.com/ror/matches/Hr07_Qv04.html) y [Rb1](https://richardsproat.com/ror/matches/Hr07_Rb01.html). En Hr7 se intercala 027. Los cuatro lugares tienen, pues, un antecedente computacional. La búsqueda aproximada y el requisito de dos campos completos responden a preguntas distintas.
- El [proyecto abierto rochal/rongorongo, §2](https://github.com/rochal/rongorongo) compara, entre otras cosas, el primer signo de cada unidad. Retenemos aquí la distinción entre inicial y grupo entero, sin reproducir sus longitudes, su corpus ni sus reglas de coincidencia.

## Un denominador más específico

En lugar de partir de todas las ventanas de cuatro números de B721 se toman directamente **dos campos consecutivos de dos componentes completos cada uno**. Se conserva la misma muestra al variar la forma de compararlos. En T son 758 encuentros. Cada fila muestra cuántas claves distintas se encuentran en una familia, en dos o en tres o más. H/P/Q y G/K siguen agrupadas. Las ventanas pueden solaparse.

| Qué se conserva en T | Claves distintas | Una familia | Dos familias | Tres o más |
|---|---:|---:|---:|---:|
| Sólo las bases iniciales | 540 | 495 | 31 | 14 |
| Los cuatro números | 648 | 637 | 10 | **1** |
| Los números y sus letras | 688 | 683 | 5 | **0** |

Con las iniciales 306 y 028 también se recupera Aa2, cuyo segundo grupo termina en 006. Al exigir los cuatro números, 306.003 – 028.095 es la única clave compartida por al menos tres familias. D1 da el mismo recuento y D2 conserva una sola clave entre 661. Al exigir las letras en T, quedan tres formas, una por familia. Otras cinco claves literales sí atraviesan dos familias. Las dos matrices numéricas carecen de las letras que harían falta para comprobarlas.

Se ensayaron las 16 maneras de retener las letras por posición. N representa el número solo y L incluye las letras cuando las hay. La coincidencia en tres familias se limita a NNNN y LNNN. Conservar sólo las letras del 095 ya distingue A, Q y R. El código del primer componente es el mismo en los cuatro casos. Las letras pueden reflejar decisiones editoriales, grafías del escriba o diferencias lingüísticas. Estos recuentos no deciden entre ellas. **Una clave entre 648 es una frecuencia descriptiva**, sin interpretación como probabilidad de azar.

### Precisión sobre el pectoral y Tahua

En [B722](pectoral.md), D2 representa el pectoral L mediante 002 – 306.003 – 002. En la [transcripción de Barthel, entrada L y convenciones de variantes](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf) figura 2 – 306s.3 – V2. El autor distingue el segundo vecino mediante V. Los dos flancos coinciden por número y difieren en la notación completa. El contraste de B722 sigue siendo válido en el nivel numérico. También debe conservarse la [duda de identificación en Ab2](../signo300/tahua.md) al citar la figura posterior a 095.

## Comparadores para las demás líneas de investigación

- **Bastón.** [De Souza, 2025](https://doi.org/10.1093/llc/fqaf101) considera distintas secciones y posibles listas de parentesco, con [material reproducible](https://zenodo.org/records/14251061). El [análisis abierto de rochal, §15](https://github.com/rochal/rongorongo) coteja las vueltas de etiquetas en el orden observado frente a permutaciones de 555 segmentos. [B719](baston/README.md) usa 218 tríos y obtiene una cota aun permitiendo cualquier orden e inversión. Los conjuntos son distintos. Las dos pruebas limitan una sucesión simple y admiten otras estructuras de parentesco.
- **Mamari.** [Valério, 2024, tabla 10.1](https://academic.oup.com/book/58672/chapter/485388496) ya presenta las discrepancias de los nombres. [Valério, Tamburini y Corazza, 2026](https://doi.org/10.1371/journal.pone.0353287) comparan 48 listas y publican datos y programas. [B720](calendario/README.md) emplea su material para medir la incompatibilidad de tres listas bajo omisiones. El mínimo de 31 posiciones corresponde a ese modelo.
- **Fonética.** [Korovina, 2026](https://lrec.elra.info/lrec2026-ws-lt4hala-16) calibra una hipótesis silábica simple en textos de control y encuentra diferencias entre transcripciones. El [proyecto exploratorio de Julien Sivan](https://github.com/Alba-Research/rongorongo-decipherment) propone 48 valores de signo y declara provisionales sus lecturas. [B718](lengua/README.md) evalúa cinco grafías específicas a partir de otras hipótesis. Un resultado nulo aquí no evalúa la tabla de Sivan ni descarta todos los sistemas silábicos.
- **Soporte.** La [documentación 3D de INSCRIBE](https://site.unibo.it/inscribe/en/conference-abstracts/lorenzo-lastilla-roberta-ravanelli/) permite cotejos de las superficies que las matrices no pueden sustituir.

La selección cubre antecedentes cercanos y comparadores metodológicos. No es una revisión exhaustiva ni una réplica de sus programas. El contraste no utiliza recitados de tablillas.

## Reproducción

Con las [entradas de B710](../signo028/metodo.md) ejecutar `node brechas/comparadores.cjs DATOS --verificar`. La tabla de recurrentes contiene las claves de dos o más familias y las tres grafías literales de interés. En la tabla de lugares, fin es el primer componente conservado tras la pareja de campos.
