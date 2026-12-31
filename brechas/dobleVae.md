# B818 · Dos pies delimitan los dos pájaros de Bv4

31 de diciembre de 2026 · [Prueba de Bv3](entre755.md) · [Programa](dobleVae.cjs) · [Líneas](vaeLineas.tsv) · [Alineamiento](dobleVae.tsv) · [Cuatro repartos](vaeRutas.tsv)

**En la línea que sigue a Bv3 es posible comprobar la misma forma de contar componentes sin partir ni de 755 ni de 003.** Dos dibujos de pie delimitan un tramo que contiene un ave sola y otra con un elemento adicional. La recitación marca dos veces *vae oho* y contiene dos segmentos con *manu* entre ellos. El elemento adicional es 022. En ese punto se encuentra *hoko huki*, la misma descripción asociada a distintos 004 de Mamari.

## Selección de los extremos

En D1 hay cuatro líneas con al menos dos 060 aislados. En D2 hay cinco. En ambas matrices, solo Bv4 contiene dos segmentos con los códigos consecutivos 209 y 27 (*vae oho*). La búsqueda conserva el orden de esas palabras y permite que el segmento incluya otras. Se toman los extremos en el orden de la línea. Este criterio se eligió después de ver el pasaje. Es otra manera de localizarlo, con la misma recitación ya utilizada.

| Grupo | Dibujo de RRC | Número en las matrices | Número de segmento y palabras relevantes |
|---|---|---|---|
| 14 | [Bb4-014](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb4-014.png) | 060 | 19 · vae oho |
| 15 | [Bb4-015](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb4-015.png) | 755 | 20 · tara huki |
| 16 | [Bb4-016](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb4-016.png) | 600 | 21 · rere te manu |
| 17 | [Bb4-017](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb4-017.png) | 029 | 22 · vaha kai |
| 18 | [Bb4-018](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb4-018.png) | **022.600** | **23 · hoko huki** y **24 · rere te manu** |
| 19 | [Bb4-019](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb4-019.png) | 060 | 25 · vae oho |

Fuentes para cotejar [Bv4, impreso de Barthel](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf#page=7) y [Aruku Kurenga XIV](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=10). En el impreso se distingue 29y. El último dibujo de [la ventana anterior](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb4-020.png) queda fuera de esta comparación. Allí RRC descompone 574s.3 de otra manera. Los seis grupos del cuadro preservan los siete números en RRC, D1 y D2.

### ¿Bastan las aves para decidir qué grupo ocupa dos segmentos?

Fijados los pies en W19 y W25, hay cinco segmentos para cuatro grupos interiores. Si se mantienen todos en orden, sin saltos y con al menos un segmento por grupo, solo uno puede recibir dos. Las opciones son 755, 600, 029 y 022.600. **Tres** mantienen cada ave frente a un segmento con *manu*. **Solo 022.600** conserva además *hoko huki* en el grupo que contiene 022. Ese es también el único reparto con un segmento por componente.

El [estudio de Bv10](../mamari/anclasBv10.md) permite ver el límite. Allí 022.600 se corresponde con un **solo** segmento que ya incluye las dos palabras de interés. Se conserva el orden léxico, pero cambia la segmentación. Por eso en Bv3 la división 206 / 074 frente a *tagata* / *hua* y la posición de 050 frente a *henua* son razonables como reconstrucción de ese pasaje y siguen siendo condicionales.

Este control compara la conducta de Metoro ante los dibujos. La asociación previa de *hoko huki* con 022 además de 004 figura en [Barthel, p. 204](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=36). Encontrar esta expresión no permite elegir entre ambos números sin ver los signos.

Ejecutar `node brechas/dobleVae.cjs cotejo --verificar`. En las rutas se compara la primera ave con la primera mención de *manu* y la segunda con la segunda. La columna huki22 comprueba si el grupo que contiene 022 recibe el segmento con el índice léxico 176.
