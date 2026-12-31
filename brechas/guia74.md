# B884–B898 · Qué representa 004 y por qué Metoro dice *ihe* y *hokohuki*

31 de diciembre de 2026 · [Etapa anterior](guia73.md) · [Plan y antecedentes](planPunta.md) · [Fuentes léxicas](fuentesPunta.md) · [Verificación](verificarPunta.cjs)

**La pista más sólida es una forma alargada, estrecha arriba y ensanchada en el pie.** Metoro podía asociarla a objetos de perfil semejante y, en algunos pasajes, a acciones relacionadas. En el léxico de Rapa Nui *ihe* designa peces de pico largo. Las glosas de *hokohuki* incluyen un palo o útil de trabajo. El parecido visual puede explicar la convergencia de dos nombres. Sigue abierta la identidad del objeto original y la palabra que le habría correspondido en la escritura.

| Hipótesis | Mejor contraste | Balance |
|---|---|---|
| Una silueta reconocible | [B894, diseño](planPerfil.md) y [B895, medición](perfilPunta.md). Los 84 ejemplares de 004 aislado son más estrechos arriba. El cociente entre extremos permite separar 004 y 022 en 108 de 116 calcos, reservando una tablilla por turno. | Fuerte para la categoría visual de RRC. Insuficiente para elegir entre palo, pez, proyectil, poste o construcción de piedra. |
| Dos nombres elegidos por la forma de la punta | [B896](elegirPunta.md). Con el mismo cociente se elige el contexto nominal de *ihe* o *hokohuki* en 18 de 41 posiciones al reservar la tablilla. | No se obtuvo un criterio visual transferible para distinguir las dos palabras. |
| Una acción fija de clavar o perforar | [B885](marcasPunta.md) y [B888](tasasPunta.md). La proximidad de 004 a *ihe* y *hokohuki* con determinante supera las referencias por línea. Para *huki* verbal, seis grupos frente a 6,64 esperados. | Débil como valor verbal general. Hay una alternancia local entre acción y objeto en Bv9. |
| Una sílaba fija | [B890](pruebasSilaba.md). Se ensayaron las propuestas MA, MA.TA, TI y TU. El indicio de *ti-* para el signo simple se concentra en Tahua. El único paralelo ampliado de MA.TA fuera de Keiti es Ab4. | Sin confirmación externa. La voz de un recitador que describe dibujos no permite descartar otros usos fonéticos del sistema. |
| 004, 010 y 022 como variantes intercambiables | [B891](recambioPunta.md). En RRC existen 280 pares de posiciones 004/010 y 100 de 004/022 con el vecino inmediato igual a cada lado. Ninguno conserva dos por lado. | La semejanza de las glosas no demuestra intercambiabilidad en la escritura. |

## Tres contrastes que delimitan el resultado

**Aruku Kurenga, Bv9.** Los dos grupos centrales son 004 simples según T, D1, D2 y RRC. En la alineación favorecida por los vecinos se repite *rei / X / vai*. El primer X es *kua huki*, el segundo *ma te hokohuki*. Hay una segunda alineación posible, más alejada de los centros. [B886 muestra ambas y los calcos](anclasPunta.md). La distinción verbal o nominal se aprecia en la expresión que usa el recitador. Una traducción fija «perforar» no da cuenta del conjunto.

**Keiti, Er8.** En tres pares se encuentra 004.430 – 022.381 y en el cuarto 004.670 – 022.381. Cambia el segundo de los cuatro puestos de la voz, de *kiore* a *rero roa ki raro*, y se mantienen los dos *hokohuki*. [B887](huecosKiore.md) incluye los contraejemplos de Er4 y Er9. Es una segmentación local retrospectiva y no una regla de lectura universal. La abreviación del registro de Mamari y Keiti por Jaussen impide explicar todas las diferencias por la identidad del tallador.

**Aruku Kurenga, Bv10.** [B889](formasTuu.md) localiza el exceso de *tuu* en compuestos. En G37, 39 y 41, el extremo derecho pasa de dedos abiertos a una bifurcación. La voz contiene *rima*, *toga* y *toga* en los W centrales. En las posiciones cotejables con T, 16/16 RRC 004.006 empiezan por 004 en T, pero 9/9 RRC 004a.006 empiezan por 073. [B892](dedosPunta.md) separa las dos grafías. [B893](transferenciaMano.md) comprueba la asociación con *rima* en otras bases. Con 45 dibujos de dedos abiertos se obtienen 19 correspondencias frente a 8,42 al desplazar la voz. Al conservar también la identidad de la base quedan solo 17 figuras con terminaciones comparables y 70 de 1.144 redistribuciones igualan el resultado observado.

## Alcance histórico

[B897](fuentesPunta.md) documenta dos familias de peces llamadas *ihe*, los usos nominales y verbales de *huki*, la nota francesa de Jaussen y la alternativa funeraria de Barthel. Corrige el uso de la entrada 2707 de Churchill como prueba local de «lanza». Los datos léxicos y la correspondencia gráfica no son una traducción bilingüe. Para identificar un valor fonético haría falta que la misma sustitución predijera sonidos en palabras de significados distintos, en pasajes independientes. Para elegir un referente concreto habría que identificar un rasgo que lo distinga de los demás candidatos en la superficie original.

## Reproducción

Node.js 24 desde la raíz del repositorio. Guardar como `cotejo` la carpeta [data de la revisión fijada](https://github.com/gpblaney/rongorongo/tree/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data). Se reutilizan el [texto de M22](anclaKokore.cjs), [vocabulario cotejado](../articulos/metoro/analisis/vocabulario_cotejado.csv), [cuatro catálogos](tercera003.cjs), [sentido de lectura](numeroLocal.cjs) y [centros proporcionales](cierresIhe.cjs). W identifica un segmento del cuaderno y G un grupo editorial. El punto une componentes del mismo grupo. Los valores de distancia se refieren a W y la amplitud principal es dos. Las cuatro ediciones son distintas representaciones del mismo material.

```sh
node brechas/marcasPunta.cjs cotejo --verificar
node brechas/anclasPunta.cjs cotejo --verificar
node brechas/huecosKiore.cjs cotejo --verificar
node brechas/tasasPunta.cjs cotejo --verificar
node brechas/formasTuu.cjs cotejo --verificar
node brechas/pruebasSilaba.cjs cotejo --verificar
node brechas/recambioPunta.cjs cotejo --verificar
node brechas/dedosPunta.cjs cotejo --verificar
node brechas/transferenciaMano.cjs cotejo --verificar
node brechas/perfilPunta.cjs cotejo --verificar --png=cotejo/RRC-64%
node brechas/elegirPunta.cjs cotejo --verificar
node brechas/verificarPunta.cjs cotejo --png=cotejo/RRC-64%
```

Once programas verifican 40 tablas calculadas. [La clasificación visual de entrada](rasgosPunta.tsv) y [las mediciones de perfil](perfilPunta.tsv) identifican los archivos de origen. El último programa verifica los 296 PNG distintos entre ambas listas, los enlaces a calcos y los totales de clasificación. Se trabajó con calcos publicados, sin redistribuirlos ni tratar las imágenes como fotografías originales.
