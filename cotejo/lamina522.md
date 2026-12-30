# B584 · La longitud del arco sobre las tres figuras de Cb13

29 de diciembre de 2026 · [Índice](../INDICE.md) · [Criterios](plan522f.md)

![Calcos y fotografías de las tres figuras, en el orden de la línea](espacio/lamina522.png)

En el calco de Mamari **la punta del arco de la figura central llega más abajo**. Es la posición donde Metoro amplía *te ariki* con *puo haú* en [B572](rotulosPuo.md). Las diferencias en los trazos de la parte izquierda son menos útiles, pues allí el saliente lobulado se aprecia tanto en G7 como en G12. En la fotografía antigua se localizan las figuras pero el grano impide medir el remate con igual precisión.

## Comparación con otros dos lugares de la misma cara

| Posición | Altura en píxeles | Distancia punta a base | Fracción | Observación |
|---|---:|---:|---:|---|
| Cb13 G1 | 24 | 9 | 37,5 % | *te ariki* |
| Cb13 G7 | 24 | 6 | 25,0 % | *te ariki puo haú* |
| Cb13 G12 | 25 | 11 | 44,0 % | *te ariki* |
| Cb11 G14 | 24 | 11 | 45,8 % | *te ariki* |
| Cb12 G24 | 22 | 15 | 68,2 % | Resultado sensible al recorte y [f discutida](ediciones522.md) |

Se mide la diferencia vertical entre el píxel inferior de la punta y el de los pies, no la longitud a lo largo de la curva. Se consideran oscuros los píxeles con canal rojo menor que 128. Los siete umbrales de 32 a 224 conservan la menor separación de G7. Desplazar las dos bandas de medición una columna en ambos sentidos, con umbral 128, conserva las cuatro primeras filas. La última da 8, 15 y 7 por interferencia del brazo o del signo siguiente. El final de Cb5 no conserva un arco completo en esta copia. Se deja sin medir.

Se conocía ya la posición de *puo haú*. Las bandas se eligieron a mano y la comparación es retrospectiva. Variar el umbral no produce siete observaciones independientes. Con una sola mención ampliada en estas posiciones no puede establecerse un grado jerárquico ni comprobarse una regla predictiva. La lámina no certifica la precisión del calco ni del relieve original.

## Archivos y reproducción

Calco de T. S. Barthel (1958), [Barthel Cb, 600 × 460](https://commons.wikimedia.org/wiki/File:Barthel_Cb.png). Fotografía antigua publicada por S.-C. Chauvet (1935), [ficha de procedencia](https://commons.wikimedia.org/wiki/File:Rongorongo_C-b_Mamari.jpg) y [copia en este repositorio](../mamari/Rongorongo_C-b_Mamari.jpg). Recortes, ampliaciones y anotaciones de 2026. Lámina derivada bajo [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).

Desde la raíz de esta revisión, con [el calco](https://upload.wikimedia.org/wikipedia/commons/e/e9/Barthel_Cb.png) en el directorio de trabajo y PowerShell 7 en Windows, ejecutar los programas de [medición](lamina522.ps1) y [sensibilidad](sensibilidad522.ps1). El tercer argumento de la primera orden es opcional. La copia local del dibujo puede estar recodificada. El programa exige idénticas dimensiones y mediciones de referencia.

```powershell
./cotejo/lamina522.ps1 Barthel_Cb.png mamari/Rongorongo_C-b_Mamari.jpg salida.png
./cotejo/sensibilidad522.ps1 Barthel_Cb.png mamari/Rongorongo_C-b_Mamari.jpg
```
