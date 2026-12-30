# B719 · Límites del encadenamiento en el Bastón y del conteo de peces

[Agenda](../../auditoria/agenda.md) · [Programa](pruebas.cjs) · [Cadenas](cadenas.tsv) · [Conteos](peces.tsv) · [Repeticiones](repeticiones.tsv) · [Pasajes comparados](contrastes.tsv)

## 7 · ¿Se pueden enlazar las filas reordenándolas libremente?

**Una sola sucesión explícita de los 218 tríos es incompatible con los tres pares de puestos ensayados.** Incluso reteniendo únicamente la primera base numérica de cada grupo e invirtiendo las relaciones a voluntad, hacen falta al menos 48 cadenas. El resultado limita una lectura lineal. Una lista, varias ramas o una genealogía con eslabones tácitos siguen siendo posibles.

[B128](../../baston/sucesion.md) y [B130](../../baston/corteAlterno.md) estudiaron sucesiones locales. [B264](../../baston/ramas087.md) contó bifurcaciones. Aquí se permite cualquier permutación, incluso entre líneas. Se toman los tríos de [B632](../../segmentacion/procedencia.tsv) con el corte original, se retira el 076 final de X y se eligen dos de los tres puestos. Cada fila da una relación. Se conserva cada aparición, aunque repita un par. Se permite regresar a una misma etiqueta, incluir ciclos y usar una misma etiqueta en ambos puestos. Son concesiones favorables al enlace.

| Identidad exigida en ambos puestos | XY | XZ | YZ |
|---|---:|---:|---:|
| Grupo literal | 168 / 65 | 146 / 72 | 160 / 84 |
| Todas las bases numéricas en orden | 158 / 56 | 133 / 61 | 153 / 70 |
| Solo la primera base | 151 / 48 | 118 / 48 | 145 / 53 |

Cada celda da los mínimos de cadenas con dirección fija y con dirección libre por fila. Invertir **todas** las filas conserva el primer mínimo. Por ejemplo, las 146 cadenas de XZ literal permiten a lo sumo 72 enlaces entre filas en conjunto. Eso no mide la longitud de la cadena más larga. Seleccionando únicamente los 79 tríos con alguna barra concordante, el mejor mínimo literal es 59 / 33. Entre los nueve con ambas barras es 8 / 6. Estas selecciones podrían omitir filas intermedias y [comparten límites](../../segmentacion/procedencia.md).

### Qué miden los controles

Se representa cada etiqueta como vértice y cada relación como arista. En cada componente conexa, sin atender a la dirección para determinar conectividad, se calcula lo siguiente.

- Con dirección fija, se suman los excesos positivos de salidas sobre entradas. Cada unidad de exceso obliga a empezar otro recorrido.
- Con dirección libre, se divide entre dos el número de vértices de grado impar. Cada vértice impar exige al menos un extremo.
- Se exige un recorrido como mínimo por componente. Las cotas son alcanzables añadiendo aristas para equilibrar los grados, recorriendo el circuito euleriano y cortándolo en las aristas añadidas. Luego se suman los mínimos.

Las dos columnas finales de [cadenas.tsv](cadenas.tsv) calculan las cotas por frecuencias antes de considerar la conectividad. **En los 218 tríos coinciden con los mínimos en las nueve combinaciones**. Las frecuencias de las etiquetas por puesto bastan para imponer la fragmentación. La coincidencia de algunos nombres presuntos en dos puestos aporta poca información sobre el género.

Como controles positivos se reutilizan las identidades locales de [B264](../../baston/ramas087.js), sin cotejar de nuevo los originales y sin trasladar nombres a glifos. Hereveri y Atan requieren una sola cadena cada uno para sus cinco relaciones. Las listas históricas E y H requieren dos para nueve y tres para once, respectivamente. La existencia de hermanos ya fragmenta una genealogía conocida. Estos controles breves muestran cómo responde la prueba, sin fijar un umbral de clasificación. La prueba presupone identidad gráfica estable y puestos estables. No identifica padre, madre o hijo.

## 8 · Un mismo marco admite tres combinaciones de cantidad y unión

[B487](../../cotejo/paresIka.md) comparó bases distintas en un entorno común. Aquí se conserva la base central y varía la longitud de su repetición consecutiva. Entre los peces hay un marco que permite observar ambos cambios por separado en las tres capas.

| T, centro | Un vecino a cada lado | Contexto ampliado | Cambio respecto de R |
|---|---|---|---|
| Rb7#15.1 | `010 700.010` | `002.010 700.010 205s` | Referencia |
| Sb4#28.1 | `010 700 700.010` | `007.010 700 700.010 300` | Dos apariciones con unión a la derecha |
| Ev4#36.2 | `010.700 010` | `022f 010.700 010.053` | Una aparición con unión a la izquierda |

Los mismos lugares en D2 son Ra7#14.1, Sa4#27.1 y Eb4#37.2. Faltaría `010.700 700 010` para completar este cuadro. Al exigir que los dos 010 conserven sus uniones hacia fuera se pierde la comparación con E. Al exigir dos bases coincidentes por lado se pierde también el contraste R–S. Por ello el pasaje permite separar dos propiedades gráficas localmente, sin identificar un numeral o una acción.

### Búsqueda y controles

En cada línea se toma la serie máxima de una misma base numérica. Se analizan 700, 710 y 711 por separado. El resto de bases actúa como control, también sin mezclarlas. Se conservan los sufijos de T en los ejemplos, aunque se compara por número. Las ventanas exigen uno o dos componentes conocidos a cada lado y ausencia de uniones internas entre las copias. En T las dos repeticiones de 711, Cb14 y Hv9, tienen unión interna. El cero de contrastes para ellas carece de fuerza discriminante.

Para cada marco de vecinos y base central se buscan dos ventanas sin solapamiento, incluidos los flancos. Cambia la cantidad si varía el número de copias manteniendo las dos uniones a los vecinos. Cambia la unión si varía al menos una unión manteniendo el número de copias. En `u01` el centro se une únicamente a la derecha. El código `e10` indica que la ventana se une al exterior únicamente a la izquierda. Los puntos representan pertenencia al mismo grupo según la transcripción. Las columnas Ext exigen conservar las uniones exteriores. La columna ambos admite testigos compartidos. Un cuadro completo exige cuatro ventanas mutuamente disjuntas, con los mismos dos conteos y dos configuraciones de unión cruzados.

| T, un vecino por lado | Marcos comparables | Cambia cantidad | Cambia unión | Ambos | Ambos con exteriores fijos |
|---|---:|---:|---:|---:|---:|
| 700 | 20 | 1 | 5 | 1 | 0 |
| 710 | 1 | 0 | 0 | 0 | 0 |
| 711 | 5 | 0 | 0 | 0 | 0 |
| Otras bases | 1059 | 15 | 157 | 4 | 1 |

Ningún cuadro se completa en T, D1 o D2, ni siquiera entre los controles. Con dos vecinos por lado queda un contraste de cantidad entre las demás bases en cada capa, sobre 066 en H y Q. En D2 aparece además el contraste corto de 700 entre 532 y 076 en Ia5 e Ia9, ausente como contraste en T y D1. Las tres capas describen materiales relacionados y sus recuentos no se suman. Un marco numérico coincidente tampoco asegura un paralelo textual. Para decidir si la repetición enumera algo se necesitaría una cantidad conocida por una vía independiente.

[Repeticiones](repeticiones.tsv) inventaría todas las series de peces de longitud mayor que uno y la primera causa de exclusión, por capa y anchura. [Contrastes](contrastes.tsv) da un testigo por cambio y marco para los peces y para los controles donde varía la cantidad. Incluye un componente adicional por lado si está disponible. Las referencias indican línea, grupo y posición del componente inicial en esa capa.

### Un control de lengua externo

En [*Koro hī ika*, Ministerio de Educación de Chile, 3.º básico, unidad 3, p. 138](https://aprendoenlinea.mineduc.gob.cl/sites/default/files/adjuntos/recursos/2025-03/articles-287331_programa.pdf#page=144), «He rava'a te kahi e rua» se traduce «Pescaban dos atunes». Una sola aparición del nombre de la especie con el numeral expresa dos. Más adelante se utiliza *te ika* para hablar del pescado. Es un relato escolar moderno. Muestra una manera de expresar cantidad y cambiar de denominación, sin identificar qué se grabó en Rb7, Sb4 o Ev4. Aun con un nombre de pez plausible, faltaría una cantidad fijada por una fuente independiente del número de figuras.

## Reproducción

Desde la raíz, con Node.js y el directorio que contiene `I.csv` y `tablets.json` como argumento, ejecutar

```sh
node brechas/baston/pruebas.cjs DATOS --verificar
```

Sin la opción final se regeneran las cuatro tablas. Se usan las matrices de [base.cjs](../../signo028/base.cjs) y la tabla de [procedencia de B632](../../segmentacion/procedencia.tsv), con verificación de huellas. El argumento opcional `--ficha=RUTA` admite una copia idéntica de esa tabla. No se emplean recitados.
