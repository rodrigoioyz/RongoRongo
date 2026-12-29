# Los dos 048 de I4 e I14 y el control con 280

**B78 · 27 de diciembre de 2026** · [Criterio fijado antes del barrido](planDoble048.md) · [Programa](doble048.js) · [Inventario](doble048.json)

**No hubo ocasión de verificar la predicción en otra pieza.** Las dos matrices solo contienen 048 – 048 como grupos simples consecutivos en los dos lugares de partida del Bastón. Se conserva el resultado sin atribuirle dos aciertos nuevos. El control de I8 muestra que otros signos pueden repetirse en el mismo puesto.

| Lugar | Primer 048 o control en D1 | En D2 | Secuencia de cinco grupos |
|---|---|---|---|
| I4 | Ia04 g96 | Ia8 g92 | 090.076 – 001 – **048 – 048** – 430.076 |
| I14 | Ia14 g26 | Ia12 g25 | 376.076 – 211 – **048 – 048** – 633.076 |
| I8 | Ia08 g26 | Ia4 g26 | 029.076 – 022 – **280 – 280** – 326.076 |

Los índices se cuentan desde uno y se omiten letras de variante. En [I4](marcas/I4-despues.png) los dos contornos estrechos con ensanchamiento a media altura van antes de 430.076. En I14 se ven dos formas de ese tipo antes de 633.076. Sus extremos inferiores difieren en el dibujo.

![I14. Dos contornos estrechos en el centro](marcas/I14-doble048.png)

En I8 se distinguen dos formas anchas, con prolongaciones a ambos lados, entre 022 y 326.076. En el [impreso de Barthel, p. 72](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=82) figura una barra antes de 029.076. La existencia de la misma disposición con 280 impide identificar una palabra a partir de la duplicación.

![I8. Las dos figuras 280 antes de 326.076](marcas/I8-doble280.png)

### Qué depende de la segmentación

- **Otros signos repetidos del Bastón.** D1 contiene 22 pares de grupos simples iguales distintos de 048, 15 con ventana legible. Dos satisfacen las dos condiciones de 076. D2 contiene 21, 14 con ventana legible y uno que las satisface. El caso que cambia es I14 g5 de D1, con dos 724. D2 une el segundo al grupo siguiente y separa 076 del anterior. La secuencia de componentes subsiste.
- **048 simple sin otro 048 simple contiguo en el Bastón.** En D1 hay seis casos y en cinco se puede evaluar el grupo siguiente. Dos de cinco van seguidos de un compuesto terminado en 076. En D2 hay cinco casos, cuatro evaluables y uno de cuatro. Las muestras no permiten concluir que la duplicación determine el corte.
- **Caso integrado en Tahua.** En Ab6 se lee 048.062 – 048 – 048.144 en las matrices, desde g31 en D1 y g32 en D2. El segundo de los dos 048 contiguos por componentes está unido a 144. [B37](relevo430.md) ya documentó las dudas del impreso. Por ambos motivos este caso no se suma al contraste de pares simples.

Así, 048 puede preceder por duplicado a 430 en I4 y ocupar el mismo puesto que 430 en la comparación de Gv3 y T2. El contexto de uno no se traslada al otro. No se determina si 048 se leía *mauga*, *heke* u otra palabra.

### Reproducir

Ejecutar `node baston/doble048.js --verificar`. Para generar los recortes añadir `Barthel_I.png carpeta_salida`. Se usan la matriz encapsulada en [Viento_lluvia.js](../experimentos/Viento_lluvia.js) y el [calco de T. S. Barthel, 1958](https://upload.wikimedia.org/wikipedia/commons/5/54/Barthel_I.png) reproducido por Wikimedia Commons. Se comprueban ambas huellas. Los recortes se amplían por vecino más próximo.