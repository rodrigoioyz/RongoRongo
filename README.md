# Rongorongo · Estructura, recitación y lectura

**Investigación en curso · Corte documental del 23 de diciembre de 2026**

¿Hasta dónde se puede anticipar lo que contiene una inscripción sin conocer de antemano su recitado? Este proyecto compara inscripciones de Rapa Nui, transcripciones numéricas, paralelos entre tablillas y las recitaciones atribuidas a Metoro.

**Resultado central.** En 81 de 83 líneas se identificó el recitado correspondiente entre alternativas. Al intentar producir siete segmentos completos sin recibir las alternativas, se obtuvieron 0 coincidencias exactas en 172 ventanas. Los resultados documentan una relación entre el texto y la recitación. Sigue pendiente demostrar una traducción independiente.

| Para consultar | Contenido |
|---|---|
| [Mamari glifo por glifo](mamari/README.md) | Línea Ca7 completa, 43 componentes y [contraste en otras tres tablillas](mamari/especificidad.md) |
| [Tesis de trabajo](docs/TESIS.md) | Pregunta, hipótesis, método, resultados, objeciones y criterios de validación |
| [Referencias en APA 7](docs/BIBLIOGRAFIA.md) | 48 referencias, fuentes por informe y procedencia de los datos |
| [V1–V90](iteraciones/historico.md) | Avances por versión, correcciones y límites de la reconstrucción |
| [Bitácora posterior](iteraciones/README.md) | 156 hitos con evidencia y decisiones |
| [Experimentos](experimentos/README.md) | 25 programas de Node.js y sus 25 informes HTML |
| [Correcciones y próximos contrastes](docs/CONTINUIDAD.md) | Qué se corrigió, qué falta y qué pruebas evitar repetir |
| [Registro de datos](datos/iteraciones.json) · [Inventario](datos/inventario.json) | Historial estructurado y 501 referencias de archivo |
| [Plantilla de iteración](iteraciones/plantilla.md) | Cómo registrar una prueba nueva o una corrección |

## Catorce puntos de entrada

- [R147–R156 · Mamari en fotografía y relieve](mamari/inicioAve.md) · [JPEG completo](mamari/fuenteCb.md) · [Dos líneas reconstruidas](mamari/lineasCb.md) · [Viena](mamari/vienaNb5.md) · [Prueba en Ca8](mamari/bloqueCa8.md).
- [R136–R146 · Qué cambia entre 011 y 050](mamari/marcos011050.md) · [Tasas por aparición](mamari/tasas011050.md) · [Las aves de Cb10 y Cb12](mamari/ave040050.md) · [050 sin sufijos](mamari/formasAC.md).
- [R124–R135 · Las cuatro aves de Br2](mamari/fotoBr2.md). [Fotografía de Tahua](mamari/fotoTahua.md) · [El pasaje de Aa8](mamari/partesAa8.md) · [011 y henua sin Tahua](mamari/fueraTahua.md) · [Control de la frase](mamari/kiTeHenua.md).
- [R112–R123 · ¿Está escrito el vuelo?](mamari/vuelo600.md) [Br2](mamari/marcoBr2.md) alterna cuatro menciones de ave. [Bv10](mamari/anclasBv10.md) permite ubicar una frase. En [cinco líneas](mamari/lineasVuelo.md) hay 600 y *manu* sin *rere*.
- [R101–R111 · El ariki, el alimento y el ave](mamari/cuatroTablillas.md). Cuatro reconstrucciones en G, K, H y R. [La búsqueda conjunta](mamari/conjuntoFormula.md) recupera las dos grafías entre más de seis mil cadenas. [El verbo alimentar](mamari/verboFormula.md) sigue abierto.
- [R089–R100 · Qué aportan 004 y 064](mamari/doble004.md). En [dos pasajes de siete posiciones](mamari/orden059.md) el primer 004 coincide con *ihe*. En el extremo con *toga* cambia la figura. La lectura del doble 004 falla en las tres líneas de control.
- [R078–R088 · Las tres menciones de aves en Mamari](mamari/alternanciaCb4.md). Dos intervalos de Cb4 coinciden con *kua tu*. El [contraste con Cb2](mamari/contrasteCb2.md) limita esa lectura y la [prueba fuera de Mamari](mamari/prediceToga.md) distingue 064h del compuesto 004.064.
- [R068–R077 · Las figuras de la serie de 144](mamari/paralelo464.md). H y P conservan trece vecinos de 309a y 464c en las dos matrices. Un [contraste con la voz de Metoro](mamari/posicion084.md) descarta una lectura propuesta a partir de la proximidad.
- [R061–R067 · Reconstrucción en H, P y Q](mamari/restitucion.md). Tres versiones conservan 592 aunque la figura anterior cambia. [Aruku-Kurenga](mamari/final300.md) contradice una predicción sobre la curva final. [Guía para comprobarlo en la fotografía](mamari/fotoB.md).
- [R056–R060 · La excepción en el canto](mamari/canto.md). Con los ocho cierres, la orientación de los peces identifica un cambio entre dos fórmulas de Ca7. Un pez del canto rompe el patrón.
- [R047–R055 · La luna llena en Mamari](mamari/README.md). La lectura propuesta sitúa tres fórmulas entre series de noches. El contraste fuera de Mamari favorece tres asociaciones con la voz de Metoro. El signo 078 queda abierto.
- [R010 · El Bastón de Santiago](iteraciones/hitos.md#r010). Una condición concreta permite anticipar 076 en 67 de 67 casos legibles de la concordancia.
- [R019–R023 · Cuatro entradas de H y P](iteraciones/hitos.md#r019). Las repeticiones permiten emparejar los bloques. Sigue abierta la identidad de sus referentes.
- [R043–R046 · Rei, viento y cierres](iteraciones/hitos.md#r043). Los casos positivos, los ceros compartidos y el margen entre segmentos cambian la interpretación.

## Uso del repositorio

Para consultar los resultados basta con seguir los enlaces de Markdown. Para abrir los HTML interactivos, descargar el repositorio y abrir los archivos de `informes/` en un navegador. Ejecutar `node verificar.js` desde la raíz para revisar las referencias y los archivos incluidos.

Este repositorio es una reconstrucción documental asistida por IA. Los commits de importación agrupan trabajo anterior. Las fechas de la bitácora corresponden al registro de investigación. El inventario distingue los archivos incluidos de los citados. No se incluyen conversaciones privadas, facsímiles completos ni paquetes históricos sin revisar. El contenido permanece sujeto a revisión académica y al cotejo con las fuentes y el conocimiento de la comunidad rapanui.
