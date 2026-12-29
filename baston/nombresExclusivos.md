# ¿Funciona la pareja como dos nombres exclusivos de la misma persona?

**B155 · 27 de diciembre de 2026** · [Hipótesis](planIdentidad.md) · [Control histórico](dosRelatos.md) · [Programa](nombresExclusivos.js) · [Inventario de todas las correspondencias](nombresExclusivos.json)

En los 218 tríos con grafía íntegra hay **35 grupos que se repiten en Y y 36 que se repiten en Z**. Ninguno de esos grupos recurrentes tiene siempre el mismo compañero. Al exigir que reaparezcan en dos o más líneas quedan 32 tipos de Y y 34 de Z, también sin compañero exclusivo. Esto no significa que no se repita jamás una pareja. Significa que, cuando se repite, sus componentes tienen además otros usos.

| Supuesto más fuerte que la mera identidad de referente | Excepciones mínimas entre 218 | Entre 168 con marco controlado en D1 y D2 | Entre 218 sin letras |
|---|---:|---:|---:|
| A cada Y le corresponde un único Z. Un Z puede servir a varios Y. | 109 | 78 | 117 |
| A cada Z le corresponde un único Y. Un Y puede servir a varios Z. | 74 | 53 | 87 |
| Dos nombres exclusivos, cada uno selecciona al otro en su puesto | **130** | **92** | **135** |

### Cómo leer las cifras

Cada fila pregunta cuántas entradas incumplirían el mejor diccionario posible que obedece la regla, después de ver todo el material. En la primera y segunda filas se conserva para cada grupo su compañero más frecuente. Para la tercera se requiere una correspondencia uno a uno entre el vocabulario de Y y el de Z, tratando cada puesto como un inventario separado. Se permite que una misma cifra tenga usos distintos al cambiar de puesto. Se busca el emparejamiento de mayor peso, donde el peso de un par es el número de sus apariciones. Para los 218 pueden conservarse como máximo **88** entradas. El programa comprueba los costes y un certificado dual de optimalidad. La solución no tiene por qué ser única.

Por ejemplo, el grupo 071 aparece en Y 16 veces, con 15 compañeros distintos, y en Z tres veces, con tres compañeros distintos. El 090 en Z aparece doce veces con once compañeros. No se interpretó como éxito el hecho trivial de que un grupo visto solo una vez tenga un único compañero observado. En Y hay 70 de esos casos y en Z hay 104.

Aquí se prueba la **exclusividad**, distinta de la pregunta de [B147](clasesYZ.md) sobre si los dos puestos pueden pertenecer siempre a clases diferentes. Estos costes no son tasas de traducción ni porcentajes de individuos. Los sujetos de [B148](dosRelatos.md) ya contradicen la exigencia de una designación única por persona. Sigue siendo posible que un nombre tenga varios títulos, que un grupo represente una parte de un nombre o que una única expresión abarque Y y Z. No se ha identificado cuántas veces sucede cada cosa.

`node baston/nombresExclusivos.js I.csv --verificar`
