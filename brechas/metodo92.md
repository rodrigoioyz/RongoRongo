# B1099 · Cómo comprobar el contraste de cantos

[Protocolo previo](plan92.md) · [Selección y normalización](fuentes92.md) · [Control posterior](reserva92.md)

## Qué se ha podido recuperar del experimento anterior

Se verificaron los recuentos con los valores de rango de los archivos de resultados recibidos. Con P como representante, relatos rapanui, tolerancia 0,05 y la agrupación propia del manuscrito hay 0/12 en D1 y D2. Al duplicar la tolerancia hay 3/12 en D1 y 2/12 en D2. Las 60 pruebas del control Fornander contra prosa hawaiana dan 47 primeros puestos. No se repitieron estos experimentos. [Verificación de numeradores](auditar92.py) · [Resultados](auditoria92.tsv).

Los programas facilitados definen los parámetros del modelo. El 65,1 % del control de longitud se refiere a una media por tipos silábicos seleccionados en textos simulados, 32,4 tipos evaluados de media entre los 40 observados. No es una fracción de las posiciones reales descifradas. Los 12 sorteos con una tablilla comparten el mismo texto.

## Adaptación para el contraste lingüístico

- Se ordenan caras, líneas y grupos. Se toman los números absolutos de los componentes de D1 y D2. Un cero corta la secuencia. Se conserva G por G/K/M, E por E/N y cada vez una sola de H/P/Q. Se seleccionan los 40 tipos más frecuentes de nuevo en cada condición. Los empates se resuelven por primera aparición. Se cuenta en línea sin saltar posiciones raras y se usan las frecuencias marginales de todas las transiciones para los valores esperados.
- Se construyen tres realizaciones de cada referencia por sorteo. Se mantiene una probabilidad de 0,70 de asignar signo de palabra por tipo léxico y se omite el 33 % de las partículas por aparición. La referencia se genera sin errores de copia ni duplicación silábica. La matriz de 55 por 55 se suaviza con una unidad por celda. Para los controles sintéticos de prueba se usan 15 % de errores y probabilidad 0,33 de tener dos grafías por sílaba.
- Se emplea la puntuación del manuscrito con la atenuación correspondiente a 0,15, penalización de 10 por tipo tratado como palabra, tolerancia 0,05 y un segundo lugar para las veinte sílabas más frecuentes. Los 39 comparadores permutan las columnas de la asociación, sin cambiar la frecuencia de referencia. Los cuatro presupuestos son puntos de observación de una sola trayectoria con ocho comienzos, hasta 400 cambios locales por descenso y 1.000 perturbaciones de 2 a 25 operaciones. Cada candidato recibe el mismo presupuesto.
- La referencia completa se compara con las doce configuraciones y con una permutación del orden de D2 P base. Esta última conserva frecuencias y longitudes. En el control interno se simula la colección entera. En la reserva se sortean sin reemplazo dos de los cinco cantos del Mineduc o doce de las veinticuatro piezas de Fonck para la referencia. Las demás se usan como prueba simulada. La partición se repite por sorteo, no se presupone independencia entre particiones. No se alargan artificialmente las muestras.
- La comprobación posterior mezcla en conjunto los signos de cada reserva y restituye sus cortes. Se mantienen la lista de tipos iniciales y sus frecuencias. Este control mide cuánto sobrevive al quitar el orden en esos textos simulados. No es una tasa de falsos positivos para todas las inscripciones posibles.
- El puesto es 1 más la cantidad de comparadores que igualan o superan el puntaje real. El valor de rango se obtiene dividiendo por 40. La ventaja es la diferencia respecto de la media de los 39, dividida por su desviación muestral. No se combinan valores p ni se interpreta el mejor entre todos los tratamientos como descubrimiento.
- La semilla base es 3027. Se preservan los mismos sorteos entre piezas y tratamientos. Las perturbaciones internas usan System.Random en vez del generador de Numba. La partición de palabras, las partículas y la agrupación de mano están explicitadas en esta serie. Se trata de una repetición adaptada. No se recuperó el CSV de variantes del manuscrito ni su módulo de segmentación silábica.

## Reproducción sin textos completos

Los JSON de agregados guardan conteos de frecuencias y pares, sin listas de palabras. Cada entrada es una secuencia de enteros de 16 bits little-endian con zlib y base64. En orden se guardan el largo de prueba, cuarenta frecuencias, una matriz 41 × 41 con casilla residual, el largo de referencia, sus 55 frecuencias y la matriz 55 × 55. El control adicional usa una matriz 41 × 41 por sorteo. No se requieren grabaciones, letras ni los programas privados.

Entorno de referencia con Python 3.12, NumPy 2.3.5, PowerShell 7.7 sobre .NET 11 y máquina x64 little-endian. Para comprobar las tablas ya publicadas sin ajustar nada, desde la raíz del proyecto se pueden ejecutar estas órdenes.

```sh
python brechas/corpus92.py --verificar
python brechas/resumir92.py riu
python brechas/resumir92.py fonck
python brechas/mezcla92.py riu
python brechas/mezcla92.py fonck
python brechas/lamina92.py --verificar
```

Para una reproducción desde las matrices agregadas, con alrededor de 1,5 GB libres, ejecutar en una sesión nueva y elegir una ruta de salida que aún no exista.

```powershell
./brechas/ejecutar92.ps1 -Python python -Salida ./recalculo92 -Hilos 4
```

[El guion](ejecutar92.ps1) monta una copia de cálculo en la carpeta nueva. [El lector](replica92.py) exige identidad binaria de las 7.200 entradas de cada referencia. Se comprobó que las tablas agregadas reproducen las dos entradas completas de la ejecución. Las últimas cifras de los puntajes pueden depender de la plataforma. Los TSV publican siete decimales. El recuento vuelve a comprobar que el redondeo no cambió los puestos.

[Comprobación numérica](verificar92.py) implementa en NumPy el cálculo completo de contribuciones de los ocho inicios para posiciones de control. Se pasa como argumento la carpeta con ajustes.bin y puntos.tsv. El motor también contrasta los incrementos locales con el puntaje completo de una muestra durante la ejecución. No se publican asociaciones tentativas entre glifos y sonidos.
