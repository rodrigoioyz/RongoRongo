# B669 · Los trazos f en 33 bases y lo que cambia al acompañar a 073

29 de diciembre de 2026 · [Inventario anterior](../variantes/README.md) · [Diseño](plan.md)

**No se ha demostrado que añadir f cambie sistemáticamente el significado.** La regularidad mejor documentada afecta al dibujo. El número de salientes de un mismo borde tiende a aumentar en las dos versiones gráficas en 31 de 33 bases con el umbral central. En cambio, para anticipar la f con vecinos de otras bases y otras familias textuales, la puntuación queda en 0,416 frente a 0,5 por azar. No se asigna a la letra una lectura común ni se borran las diferencias como adorno. Se usaron inscripciones, dibujos y controles externos independientes de los recitados.

**[Tabla de las 33 bases](balance.tsv)** · [Prueba registrada](plan.md) · [Qué se puede decir del sentido](significado.md) · [Verificador](verificar.cjs)

## El hallazgo que cambia la próxima lectura

En el registro literal de 14 objetos, **47 de 52** casos de 073 sin letras llevan inmediatamente después un 006 o 064 dentro del grupo, incluido 064a. **Ninguno de los 17 casos de 073f** lleva ese acompañante. Los 52 lisos están unidos a algo. De los 17 con f hay 13 aislados y cuatro en otros compuestos. Con ambos vecinos exteriores visibles, 073f aislado y los grupos cortos de 073 con 006 o 064 no comparten un marco completo. La repetición de marcos es muy escasa incluso en los controles. [Ver cada lugar](sitios073.tsv) y [la prueba de sustitución](puesto.md).

Por tanto, si se encuentra una nueva secuencia que parezca 073 unido a 006, la predicción para verificar a ciegas en una imagen es que el cuerpo de 073 carecerá de los salientes laterales de 073f. **Una sola excepción inequívoca contradiría esa regla estricta.** La construcción inversa no vale. Hay otros cinco 073 sin letras. En 074f la disposición es distinta, con 18 casos inmediatamente después de 006 o 064 en el mismo grupo. No se puede usar este diagnóstico para decidir una traducción.

## Cuatro resultados que deben leerse juntos

|Pregunta|Resultado|Alcance|
|---|---|---|
|¿Se reconoce la marca en el dibujo?|[B664](borde.md) da 31/33 bases en la misma dirección con el umbral de 3,5 %. Con los otros dos umbrales se obtienen 28 y 25.|Los umbrales y las siluetas importan. Dos dibujos de una misma pieza cuentan como un lugar.|
|¿Los vecinos anticipan el cambio en una base y familia no usadas para entrenar?|[B654](transferencia.md) da AUC 0,416 y p superior 0,9178. Hay 1090 centros en 29 bases.|005, 088, 520 y 523 carecen de contraste admisible. No hay apoyo para esa vía de predicción común.|
|¿Se une del mismo modo?|[B656](contacto.md) estima −14,48 puntos de unión para f, p de Holm 0,0384. Bajan 17 bases, suben 10, empatan seis.|[073](individual.md) es la única que supera el ajuste entre las 33 por pieza. Ninguna lo supera por línea. En las [combinaciones de letras](combinadas.md) la media cambia de signo.|
|¿Hay un pasaje repetido donde cambie solo f?|[B655](paralelos.md) encuentra cero pares estrictos con dos componentes a cada lado. En G/K cambian juntos 522 y 050. Con uno por lado aparecen [25 pares](cortos.md) de f exacta, 24 con el mismo signo flanqueando el centro.|Un marco corto repetitivo no identifica el referente. La atribución de f al componente preciso falla como criterio seguro en Ab1.|

### Cómo leer la tabla

- La base es un número de catálogo de tres cifras. Importar como texto para conservar ceros. Los recuentos de las dos formas sin otras letras son de T. La columna de otras con f cuenta los casos que se apartaron. Las piezas de prueba ofrecen ambas formas en la misma condición de unión y ambos vecinos exteriores.
- AUC externa es el resultado de cada base en la prueba de vecinos. Las columnas de borde B y F son fracciones de comparaciones en favor de la marcada, con medio punto por empate y el mismo peso para cada objeto. B y F designan Barthel y Fischer. No son probabilidades de significado.
- Las columnas de unión distinguen los recuentos crudos de la diferencia ponderada en puntos porcentuales. Holm por pieza y por línea corresponden al análisis exacto exploratorio en 33 bases. Pares 3 y 5 exigen el mismo entorno de uno o dos componentes a cada lado, incluidas letras y uniones, con f sola como único cambio. Un campo vacío indica falta de contraste.
- La selección está condicionada a disponer de pares de dibujos en la investigación anterior. Los resultados no cubren todas las piezas conocidas ni identifican autores individuales. Las huellas visuales se miden en las copias, no en el relieve de la madera. [B657](cotejo.md) muestra por qué conviene mantener en duda Da1.19 al usar 522.

## Cómo reproducir

Usar la raíz de esta revisión de la rama de investigación y Node.js 24.14.0, sin paquetes adicionales. La primera carpeta contiene [tablets.json](https://raw.githubusercontent.com/jgregoriods/rongopy/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json) e [I.csv](https://raw.githubusercontent.com/jgregoriods/santiago-staff/ac2f977e5a2216f9dcff2699b19578f9e9ac85fc/data/I.csv). La segunda, A.xml a F.xml de [RR-corpus, revisión a347e3d](https://github.com/phspaelti/RR-corpus/tree/a347e3d04925395affdec928e26c22b64a26d1bf). Los lectores heredados verifican las huellas de los insumos. Las matrices y los resultados de B645 ya están en el repositorio.

```sh
node familiaF/verificar.cjs ruta/datos ruta/xml
node familiaF/balance.cjs ruta/datos
```

El verificador contrastó doce archivos JSON, ocho tablas, 1090 predicciones y 811 lugares con dos dibujos. El [generador del balance](balance.cjs) relaciona las pruebas por el mismo número. Los pasos de verificación repiten el cálculo solo para comprobar la reproducción de los resultados.

## Registro de avances

- [B652 · Cómo distinguir un cambio de significado de una convención gráfica](plan.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/0329abd47ba2478f576d0edb47f0acd4f6d30420)
- [B653 · Qué bases permiten aislar la f en catorce objetos](poblacion.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/3ac6918a2f8ce8f18b1724f693a31af40e8638b1)
- [B654 · Las otras bases y familias no anticipan el trazo por sus vecinos](transferencia.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/9ab1db2e8444efc06e397405da93ad5d60a79be3)
- [B655 · Ningún cambio aislado de f en ventanas de cinco componentes](paralelos.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/5ec6a52b74fa94bcc03de42e74d0a3c8e5aca570)
- [B656 · La forma con f aparece menos en compuestos, con excepciones](contacto.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/f464b5f7447a55507c2333820d65c8db6d173f39)
- [B657 · Las coincidencias editoriales y el caso dudoso que sostiene 522 en D](cotejo.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/e458a92f48cd17e0ca71b7f1530614e64dd98027)
- [B658 · La diferencia de unión resiste al cambio de línea y de matriz](sensibilidad.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/3f9b5c8fedcf3ed9a6d9be4931fbe8de8b25b50a)
- [B659 · En 21 de 30 bases la forma con f es proporcionalmente más ancha en ambos dibujos](cajas.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/2af0f0af5ae893b19763cda60bfef3c4684637cc)
- [B660 · 073 es la única base que supera el ajuste de 33 comparaciones por objeto](individual.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/9097eb49fa62e7ddf614761e2d7c8a812972d163)
- [B661 · Cómo distinguir una sustitución de 006 o 064 de dos construcciones distintas](plan073.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/20aeb3202b59211627a7319d776c194d5d9dc020)
- [B662 · El acompañante de 073 predice la ausencia de f pero no se demuestra reemplazo](puesto.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/d1a4b876a36c4857b2b34da54e39bc327d3bad4c)
- [B663 · ¿Qué borde lleva los trazos y cambia con la construcción?](planBorde.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/d1217147cda04ea03f00ee84be367900f18be21e)
- [B664 · El borde local distingue mejor los dos diseños de 073](borde.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/e48e404e0b3f6378d50e1054882dc3e14048121c)
- [B665 · En marcos cortos se aísla f, pero casi siempre entre dos signos repetidos](cortos.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/cd8a06ccd0079cd897c5e21e3db6a259f4b35dca)
- [B666 · La f con otras letras como prueba de la definición gráfica](planCombinadas.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/d2d40e3685d984019c591fbf09eecb00d6d03d7d)
- [B667 · Las otras letras conservan parte del rasgo de borde y cambian la pauta de unión](combinadas.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/65fff2a40ebfb5116d84c0bc404cf6a3266ba27f)
- [B668 · Qué interpretaciones se pueden distinguir sin recitados](significado.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/184eafe6184578c71c53fe2bf60c663648dbc8be)
