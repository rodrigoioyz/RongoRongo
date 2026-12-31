# B808 · La figura anterior también cambia en Mamari y Keiti

31 de diciembre de 2026 · [De dónde salió el caso](revisar450.md) · [Programa](cortes760.cjs) · [Totales](cortes760.tsv) · [Marcos compartidos](marcosComponente.tsv) · [760](tiras760.tsv) · [Pasajes de control](revision760.tsv)

La comparación más prometedora de [B807](revisar450.md) cambia al ampliar el pasaje y conservar las variantes. **En C las dos puntas superiores de la figura central se abren hacia afuera. En E se ven lazos redondeados.** Se puede verificar sin emplear la forma de 004 o 050 para definir el grupo previo.

| Lugar | Dibujo del grupo previo | Dibujo del centro | Dibujo siguiente | Dos componentes a cada lado en T |
|---|---|---|---|---|
| Cb7 | [Cv7-010](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/C/Cv7-010.png) | [Cv7-011](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/C/Cv7-011.png) | [Cv7-012](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/C/Cv7-012.png) | 4 760 **4** 2 95 |
| Ev3 | [Ev3-035](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/E/Ev3-035.png) | [Ev3-036](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/E/Ev3-036.png) | [Ev3-037](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/E/Ev3-037.png) | 2 760 **50** 2 760 |
| Ev3 | [Ev3-038](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/E/Ev3-038.png) | [Ev3-039](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/E/Ev3-039.png) | [Ev3-040](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/E/Ev3-040.png) | 2 760 **50** 2 y fin |
| Pr7 | [Pr7-050](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/P/Pr7-050.png) | incluido en el mismo dibujo | [Pr7-051](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/P/Pr7-051.png) | 21 760 **50** 2 760 |

En [Cb7 del impreso](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=60) se lee 760.4, como en T. RRC y D2 separan 760 y 4. En [Ev3 y en el repertorio de 760 de Barthel](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=65) se usa la variante **V760** las dos veces. El [texto electrónico de Ev3](https://www.kohaumotu.org/rongorongo_org/e/ev0304.html) no conserva esa V. D2 distingue los dos lugares de E como 255. El cambio de número advierte sobre la clasificación. No demuestra que la figura tenga otra lectura.

### El control de P

En P el dibujo incluye una figura con lazos y, a la derecha, un perfil alargado unido a la mano. RRC etiqueta 760.50 y a continuación 2b. T separa 760 de 50 y toma el 2a como principio del grupo siguiente. Al deshacer todas las uniones, P y el primer caso de E comparten cuatro componentes numéricos seguidos, 760, 50, 2 y 760. En P el segundo 760 lleva el elemento lateral [Pr7-052](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/P/Pr7-052.png) y sigue [Pr7-053](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/P/Pr7-053.png). Los dos lugares de E forman parte de una sola repetición. La observación de P es exploratoria y se hizo conociendo el vecino.

En T las ocho transiciones contiguas de 760 a 4, incluidas tres dentro de un grupo, son de C. Las cuatro hacia 50 son de E, P y H, con 50h en H. No se observa cómo variaría el vecino al cambiar únicamente la figura en una misma pieza. **La procedencia y el dibujo cambian juntos.**

### Sensibilidad a separar todos los componentes

Se admite ahora un centro dentro de cualquier compuesto, respetando los límites de línea y tramo. En T, con un componente por lado, hay 481 posiciones y 351 entornos distintos. Cinco contienen tanto 4 como 50. Solo dos admiten ambos centros aislados y ya figuran en [B806](alternar450.md). Los otros tres son 3 y 3, 200 y 22, y 760 y 2. Al exigir dos componentes por lado quedan 446 posiciones en 406 entornos, ninguno compartido por 4 y 50. También son cero en D1 y D2. Hay poca repetición con esa longitud.

Ejecutar `node brechas/cortes760.cjs cotejo --verificar`. En la tabla de marcos, antes y después indican el grupo del componente vecino y pueden coincidir con el del centro. La tabla de control incluye el código 255 al revisar D2. No se han unificado 255 y 760 para el recuento.
