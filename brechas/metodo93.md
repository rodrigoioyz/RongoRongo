# Cómo reproducir la auditoría de Q y las tres comparaciones con cantos

2 de enero de 2027 · [Diseño inicial](plan93.md) · [Extensión de pares](extension93.md) · [Extensión por grupos](grupos93.md)

## Recuento sin volver a ajustar

Ejecutar desde brechas en una copia completa de este repositorio, sin conversión de finales de línea en el archivo de matrices. Se usaron Python 3.12, NumPy 2.3.5, PowerShell 7.7 y .NET 11 en x64. Los programas de comprobación contrastan los TSV con los puntajes distribuidos a siete decimales, los conteos de las matrices o los datos originales de la serie 92. No requieren las letras de los cantos. Los programas usan aserciones, por lo que debe mantenerse activada su evaluación.

~~~powershell
python inventario93.py --verificar
python pares93.py --verificar
python bloques93.py --verificar
python resultados93.py fact
python resultados93.py orden
python resultados93.py citas
python resultados93.py bloques
python ventaja93.py --verificar
python ventaja93.py --bloques --verificar
python control93.py
python lamina93.py --verificar
~~~

Las letras de los indicadores de los cruces son Q, comunes y extras, en ese orden. Cada uno de los ocho cruces se ensaya con selección local y con 40 índices fijos. Fijo111 usa exactamente local111. Se añaden los dos desenlaces alternativos de empate. Los 18 rótulos remiten a 17 entradas distintas en [tipos93.tsv](tipos93.tsv), de las cuales se recuperan dos de los puntajes publicados. Las dieciocho filas son comparaciones del mismo conjunto de fuentes.

En cada edición y tratamiento se usan los doce sorteos numerados de 0 a 11 en los archivos de puntajes y de 1 a 12 para informar resultados. El rango es uno más el número de controles que igualan o superan el puntaje. El margen resta el mayor de los 39 controles a la referencia observada. La ventaja z resta su media y divide por la desviación muestral de los 39. Los puntos de la función de ajuste carecen de unidad física o lingüística. El promedio de contribuciones de cada cambio usa los seis órdenes posibles de sustitución. Los [caminos](caminos93.tsv) detallan cómo se reparte la variación en los tres indicadores.

## Órdenes

- En el control por componentes se mantienen intactos el primero y último de cada tramo legible. En el de bloques se mantienen completos los grupos primero y último, además del orden interno de todos los grupos. Se cortan en el cero los grupos parcialmente legibles. Se trabaja con los grupos de D1 y D2, sin imponer la segmentación RRC.
- En ambos casos se comprueban las 41 sumas por filas y las 41 por columnas de la matriz de adyacencias, incluidos los signos residuales. Esto conserva las frecuencias, el término de penalización y las asociaciones esperadas. Las permutaciones comparten los inicios de la optimización con el original. En las filas con sufijo _orden los controles 01–39 cambian solo el orden. La primera columna se toma de la serie 92.
- En las filas _b1 se usa el primer barajado y se cambian las columnas de la matriz de asociación silábica. El observado de _b1 ya es el primer control de _orden. Se conservan las otras 39 puntuaciones de _b1. De ahí los 78 ajustes nuevos por edición, referencia y sorteo.
- La ganancia emparejada resta el puntaje de _b1 al del orden original para cada una de las 40 asociaciones por separado. Se comparan las 40 diferencias por sorteo. Esta es la única permutación del texto que se cruza con las 40 asociaciones. Las asociaciones alteradas no representan 39 idiomas. El rango de los promedios compara 40 órdenes, promediando en cada uno los mismos doce sorteos.
- Los dos controles difieren también en cuánto dejan fijo junto a los extremos y en los grados de libertad de cada permutación. Sus resultados no admiten una partición porcentual exacta del significado dentro y fuera del grupo.

## Pares de signos

[pares93.py](pares93.py) reduce cada posición a tres categorías, el tipo buscado a la izquierda, 003 y los restantes. Para cada tramo cuenta por recurrencia todos los órdenes internos posibles de esas categorías, sin distinguir copias idénticas. Las multiplicidades de las identidades restantes son constantes y se cancelan. Al añadir un 003 tras el primer tipo se incrementa el número de contactos. Se trata del mismo modo el extremo derecho fijo. Se combinan las distribuciones de los tramos por convolución entera. La cola superior es la fracción de órdenes que alcanzan o exceden el número observado. Hay 756 comprobaciones exhaustivas para secuencias de hasta seis posiciones interiores. Se corrigió en B1107 la multiplicidad del caso sin contactos posibles antes de tabular resultados. Holm se aplica solo a los cuatro contrastes exteriores predefinidos por edición. Un resultado puede reflejar una ligadura gráfica.

## Regeneración opcional de los ajustes

Para una réplica desde cero usar cinco carpetas nuevas. Las entradas ocupan en conjunto alrededor de 2,34 GB. La primera y la segunda usan las referencias de la serie 92. La tercera se reconstruye con los conteos de [Campbell](fuentes93.md). La cuarta usa las mismas referencias que la segunda, con cambios en los grupos. La quinta contiene los controles posteriores de Campbell. Se conservan los parámetros de [la prueba adaptada](metodo92.md).

~~~powershell
$ErrorActionPreference = 'Stop'
$env:OPENBLAS_NUM_THREADS = '1'
python preparar93.py fact ../../fact93
python preparar93.py orden ../../orden93
python campbell93.py ../../citas93
python bloques93.py ../../bloques93
python control93.py --preparar ../../control93
python verificar93.py ../..
Add-Type -Path (Resolve-Path ajuste92.cs) -CompilerOptions '/optimize'
foreach ($tipo in 'fact','orden','citas','bloques') {
    $ruta = (Resolve-Path "../../${tipo}93").Path
    [AjusteRiu]::Procesar($ruta,1000,12,0)
    python resultados93.py $tipo --origen $ruta
}
python ventaja93.py
python ventaja93.py --bloques
[AjusteRiu]::Procesar((Resolve-Path ../../control93).Path,1000,12,0)
python control93.py --resumir ../../control93
python lamina93.py
python -c "from verificar92 import *; verificar(Path('../../control93'),[0,479,480,960,1440,1920,2399])"
python verificar92.py ../../fact93
python verificar92.py ../../citas93
python -c "from verificar92 import *; verificar(Path('../../orden93'),[0,39,935,936,1872,2808,3743])"
python -c "from verificar92 import *; verificar(Path('../../bloques93'),[0,39,935,936,1872,2808,3743])"
~~~

| Entrada | Ajustes nuevos | SHA-256 de ajustes.bin |
|---|---:|---|
| Cruces y empates | 7.200 | f4c57219e8b7da2682ada5aa93183742a59141379a326b58999ce5ae4ed2b1c7 |
| Componentes | 3.744 | eeccf012ca30e3b323f27a3d35a0b39a17ce4e8e5ddb4a593aa0b41d67b6012a |
| Citas de Campbell | 7.200 | 919c793377b4a46fff6700079d21305ecb3a65a68759b30859ac7d19d97ea766 |
| Grupos | 3.744 | 874b14e5f501451ba426f5e3442032459976ec328a94797b2787fa9943dfbd06 |
| Controles posteriores de las citas | 2.400 | d59cac9e252dfe5d6a3408671a57ba695d779b4f9e7834823c752861b60eb44b |

Los [controles posteriores](control93.md) incluyen cuatro comparaciones en las tablillas y una en la reserva simulada. Para esta última se toma el procedimiento de [mezcla92.py](mezcla92.py), sin reoptimizar la reserva de orden original. El archivo [mezcla_citas93.json](mezcla_citas93.json) proporciona las doce matrices aleatorias. Los números de las filas de ganancia del resumen del control comparan las diferencias entre el original y el primer barajado de bloques de cada edición.

Los estados de búsqueda intermedios se comprueban por monotonía. No se cuentan como experimentos. La implementación de contraste verifica por separado el mejor de ocho inicios en posiciones de muestra, sin ejecutar las 1.000 perturbaciones. La exactitud de esa comparación numérica no implica que el optimizador encuentre un máximo global.
