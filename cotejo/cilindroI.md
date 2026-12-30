# B548 · Desplegar las líneas I4, I3 e I2 en el modelo del museo

29 de diciembre de 2026 · [Programa](cilindroI.js) · [Foto y mediciones](brazoI.md) · [Proyección anterior de I3](../baston/relieveIT.md)

**El modelo permite seguir la banda vecina, pero no aporta una segunda medición fiable de las muñecas.** En esta zona la unión de los bordes de la textura cruza el sector de I2. Para evitar un corte artificial, se usaron directamente las coordenadas de los vértices de la pieza 5499 del Museo Nacional de Historia Natural de Chile.

| Relieve con radio 4 | Radio 8, misma geometría |
|---|---|
| ![Zona central con las dos barras de referencia en la franja intermedia](espacio/I-centro-4.png) | ![Zona central con el radio mayor](espacio/I-centro-8.png) |

## Comparación sin usar las manos

En la fotografía del Bastón se ven dos barras en I3, aproximadamente x=231 y x=426. En el primer panel de 500 × 211 se ven hacia x=210 y x=452. Marcan una serie que incluye el perfil dentado junto a una de ellas, también ubicado en B26. Tomando las dos barras como escalas locales, proyectar x mediante 210 + (x − 231) × 242 / 195. Los ejes de cabeza de I4 e I2 caerían hacia x=95 y 184, respectivamente, en las bandas superior e inferior. El primero requiere extrapolar 93 píxeles a la izquierda y el segundo 21. La relación no incluye diferencias de perspectiva entre bandas.

- [Detalle de los tres renglones, radio 4](espacio/I-detalle-4.png) · [Mismo detalle, radio 8](espacio/I-detalle-8.png). El recorte está ampliado tres veces. Para pasar desde el panel de 500 píxeles, restar 46 a x y 7 a y antes de multiplicar por tres.
- En I2 se reconoce parte del marco de la forma en U. En I4 la zona superior pierde definición. En ninguno de los dos casos se puede seguir con seguridad cada dedo al cambiar de escala de contraste. No se usó la vista 3D para corregir los ángulos de la fotografía.

## Qué cambia en el cálculo

La transformación se limita a la franja de interés. Para cada vértice (X,Y,Z) del archivo se usa una línea de centros aproximada (208,5 − 0,044 Z, −343) y radio de referencia 30,4 en las unidades del modelo, a partir del contorno de las secciones locales. Se proyecta Z en horizontal con cuatro muestras por unidad y el ángulo polar en vertical con 121,6 muestras por radián. El programa interpola posiciones y normales dentro de cada triángulo y conserva el cálculo de contraste respecto al plano local de B26 a radios 4 y 8. El eje vertical se invierte para que las líneas pares estén en posición de lectura. El gris neutro incluye las zonas sin soporte suficiente. La interpolación no añade vértices observados. La grieta horizontal larga y el orificio en el margen del detalle no se cuentan como signos.

Ejecutar `node cotejo/cilindroI.js archivo.glb carpeta_nueva` con el [archivo de Zenodo](https://zenodo.org/records/10291413/files/99b909306182444d82ebcbd9f04ec8af.glb?download=1). Se comprueba su SHA-256 antes de proyectar. Los cuatro PNG derivan de *Baston Rongo Rongo*, MNHNcl, inventario 5499, 2021, [modelo](https://doi.org/10.5281/zenodo.10291413) y [origen](https://sketchfab.com/3d-models/baston-rongo-rongo-99b909306182444d82ebcbd9f04ec8af). Proyección cilíndrica, recorte, inversión de eje y contraste de relieve realizados en 2026. Derivados bajo [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) según la licencia del GLB.
