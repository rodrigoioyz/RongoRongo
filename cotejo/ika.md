# B498 · ¿Son 710 y 711 dos maneras de representar *ika*?

29 de diciembre de 2026 · [Portada](../README.md) · [Índice](../INDICE.md) · [Estudio anterior](serieHP.md) · [Verificador](verificarIka.js)

**Ambos números incluyen figuras de peces que Metoro podía llamar *ika*. La regla «710 es el pez libre y 711 el capturado» falla en los paralelos de tres tablillas.** Allí se usaron los dos números para el mismo diseño de un pez en un sedal. El dibujo puede indicar cómo está sujeto el animal. No dice si sigue vivo. La pronunciación de los signos en el texto antiguo sigue abierta.

## Qué se puede distinguir

| Pregunta | Resultado | Límite de la evidencia |
|---|---|---|
| ¿Usaban la misma palabra antes y después de la captura? | Sí en [relatos y vocabularios rapanui](lenguaIka.md). Se habla de *ika* tanto en el agua como al llevar la pesca. | Las fuentes son posteriores a las inscripciones. El uso de un nombre común permite añadir detalles a la figura. |
| ¿Atribuyó alguien *ika* a ambos? | [Barthel, nota 11](catalogoIka.md), extiende a 710 y 711 la asociación de 700 con *ika*. | La concordancia puede registrar el nombre del dibujo. No demuestra una lectura en voz alta. |
| ¿Qué signo está mejor respaldado por la voz? | [711](vozIka.md). Al retirar Aa7, Cb14 y Ca6–8, hay 9 de 17 grupos cerca de *ika* frente a unas 3 coincidencias de referencia. | El margen es de dos segmentos por lado. Queda un solo caso de 710 y [el impreso dice 700](aa8Ika.md). |
| ¿710 implica libertad? | No. [En Pr4](formasIka.md) dos formas inferiores 710t corresponden al pez en sedal de [Davletshin](catalogoIka.md). | Se trata de dos posiciones de un pasaje copiado. No se extiende esa identificación a toda la familia. |
| ¿711 implica muerte? | Falta una señal independiente de que el pez haya muerto. Las voces de [suspensión](revaIka.md) y [ensartado](doblesIka.md) también ocurren cerca de 700. | Captura, suspensión y muerte son acontecimientos distintos. |

## La comparación que conecta Tahua con Keiti

En Tahua, las dos figuras 386 seguidas por 710 o 711 están en pasajes donde Metoro menciona a una persona y habla de ensartar pescado. [En Er9 de Keiti](numeroIka.md) aparece la misma figura 386 seguida por dos peces 700. La repetición que viene después permite situar allí *tagata* y *ika erua*, «dos peces». El recitador podía estar contando lo que veía. [Er5](doblesIka.md) contiene otra pareja de 700 en el intervalo donde se dice *tui ika*. La cantidad de dibujos tampoco fija por sí sola una expresión.

La forma importa. En los pasajes de [H, P y Q](catalogoIka.md) conviene distinguir el pez en un sedal, el que nada y el conjunto de peces. En otro pasaje, [cuatro 710f de Q corresponden a cuatro 700f de H](alternanciaIka.md). Si se eliminan las letras antes de comparar formas, un mismo número agrupa comportamientos diferentes. No se ha establecido que las variantes sean intercambiables en todos los contextos.

## Consecuencia para las siete entradas

Para [la séptima posición de H y P](serieHP.md#qué-se-sabe-de-cada-entrada), el grupo conservado en H, 324.711.711, sigue siendo compatible con alguien que sostiene peces. El paralelo de [Mamari](pecesSerieHP.md) da apoyo a la interpretación de ensartarlos. Metoro no recitó esa línea de H. No se deduce la especie, el estado vital, el nombre de una persona o de un lugar, ni la traducción de 011.010.

Para resolver el valor lingüístico se necesita un caso donde la lengua o el contexto identifiquen de manera independiente al referente y lo que le sucede. Un dibujo más claro puede establecer el contacto con una línea o una mano. Por sí solo no decidiría si el escriba quería que se pronunciara *ika*, un nombre particular o una sílaba.

## Registro

| Estudio | Qué aporta |
|---|---|
| [B485 · Preguntas y controles](planIka.md) | Distinguir entre vida, captura y presentación del pez. |
| [B486 · El nombre en los relatos](lenguaIka.md) | La palabra *ika* antes de pescar y al transportar la captura. |
| [B487 · Sustituciones](paresIka.md) | Cuatro pares con el mismo vecino a cada lado. Un paralelo conserva trece componentes posteriores. |
| [B488 · El pez en posición inferior](formasIka.md) | Cómo se corresponden 710t y 711 en H, P y Q. |
| [B489 · El recitado fuera de los casos iniciales](vozIka.md) | Nueve coincidencias de *ika* entre 17 grupos con 711 y el control por desplazamiento. |
| [B490 · La excepción de Aa8](aa8Ika.md) | Alternancia de edición 700/710 y posible mención de atún. |
| [B491 · La nota de Barthel y los dibujos de Davletshin](catalogoIka.md) | Dos números para el diseño de pez en un sedal. |
| [B492 · Cuando Metoro dice reva](revaIka.md) | Cinco segmentos con *reva* e *ika* y las otras figuras próximas. |
| [B493 · La serie de peces en Q y H](alternanciaIka.md) | Cuatro 710f frente a cuatro 700f con los mismos signos entre ellos. |
| [B494 · El final de Er6](bordesIka.md) | La expresión de suspensión queda frente al signo incierto bajo una alineación uno a uno. |
| [B495 · Tui ika entre dos 005](doblesIka.md) | La pareja de peces de Er5 se transcribe 700 – 700. |
| [B496 · Una persona y dos peces](numeroIka.md) | La repetición de Er9 permite comparar 386 antes de 700, 710 y 711. |
| [B497 · El trazo en Tahua](calcoIka.md) | Coordenadas para comparar ambos grupos en el calco y la fotografía histórica. |

## Reproducción

Desde la raíz de la rama de investigación, con Node.js 20 o posterior, ejecutar `node cotejo/verificarIka.js DATOS`. La carpeta DATOS debe contener [tablets.json en la versión empleada](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json). Para las seis comprobaciones que solo requieren archivos del repositorio, usar `node cotejo/verificarIka.js --internos`.

El verificador compara los nueve resultados con sus archivos JSON. El control de integridad de los insumos está en los programas y en [base.js](base.js). Las dos matrices describen inscripciones compartidas. Los cotejos del catálogo, las fotografías y las interpretaciones lingüísticas requieren consultar las fuentes enlazadas.
