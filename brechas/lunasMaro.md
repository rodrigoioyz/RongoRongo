# B844 · Las dos expresiones de amarrar después de la luna

31 de diciembre de 2026 · [Índice](guia69.md) · [Programa](lunasMaro.cjs) · [Admisión y exclusiones](filtroLunas.tsv) · [Posiciones](lunasMaro.tsv) · [Sensibilidad](ventanasLuna.tsv) · [Pares dentro de una línea](paresLuna.tsv)

En **Ab3**, RRC distingue tres 040 y M22 tres menciones de *marama*. Emparejados en orden, el primer 040.003 va con una luna seguida de *ka hahaú ki te maro* y el segundo con otra seguida de *kua here i te maro*. El tercero queda junto a *te marama* sin mención inmediata de *maro*. Los dos primeros grupos tienen el mismo código en RRC. T distingue 040.003a y 040a.003a, y registra 041 donde RRC da el tercer 040. Por eso la línea no pasa el criterio de igualdad en T, D1 ni D2.

| Luna en RRC | W de *marama* | Mención de *maro* hasta dos W después |
|---|---:|---|
| [Av3-005](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/A/Av3-005.png) | 9 | W10, *hahaú* |
| [Av3-021](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/A/Av3-021.png) | 35 | W36, *here* |
| [Av3-072](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/A/Av3-072.png) | 96 | Ninguna |
| [Av5-014](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/A/Av5-014.png) | 15 | W15, *mau* |
| [Av5-027](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/A/Av5-027.png) | 39 | W41, tras *huki* en W40 |
| [Av5-072](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/A/Av5-072.png) | 91 | Ninguna |

Fuentes orales de [Ab3](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=192) y [Ab5](https://kohaumotu.org/rongorongo_org/metoro/ab05.html). El entorno con *here* y el que tiene *hahaú* ya eran conocidos al elegir la prueba. La coincidencia con W36 es de vecindad y [no garantiza su asignación al último 003 de 040.003](estrellasMaro.md).

## El mismo filtro en las 83 líneas

Para cada versión se empareja el enésimo componente numérico 040 con el enésimo W que contiene *marama* (77), únicamente si ambos totales son iguales y positivos. El emparejamiento se hace antes de preguntar por 003 o por *maro* (76). La proximidad se mide en W, sin salir de la línea. Se incluyen letras de variante al reducir los componentes a número. Las columnas cuentan anclas, no líneas independientes.

| Ventana oral desde *marama* | RRC con 003 a continuación | RRC sin 003 a continuación | T, D1 o D2 con 003 a continuación | T, D1 o D2 sin 003 a continuación |
|---|---:|---:|---:|---:|
| Mismo W | 1/7 | 0/29 | 1/4 | 0/29 |
| Hasta W+1 | 4/7 | 0/29 | 2/4 | 0/29 |
| Hasta W+2 | 5/7 | 0/29 | 3/4 | 0/29 |

En RRC dos de las 29 ventanas de control terminan antes de W+2. Con ventanas completas quedan 0 de 27. **El control por dirección cambia la conclusión.** Mirar el 003 anterior a la luna da 5/6 frente a 0/30 hasta W+2. Los cinco casos favorables tienen un 003 a cada lado. La prueba no identifica cuál de las tiras motiva el nombre. Al exigir además que la tira posterior esté en el grupo de 040 se pasa a 3/5 frente a 2/31.

La serie de Tahua pesa mucho. Sin A queda 1/3 frente a 0/24. Solo Ab3 y Ab5 ofrecen contraste interno con y sin tira posterior en RRC. Cada línea reutiliza una misma luna de control. Cb10 aporta el quinto acierto y Cb11 y Cb12 las excepciones. En Cb12 W17 sí aparece *maro*, tres segmentos después, donde hay una nueva figura con 003. En Ab2 y Ca8 también hay 040 seguido de 003, pero los números de lunas y menciones no coinciden en RRC. No se les atribuye un resultado.

Estos cocientes describen el entorno. Ni el orden de la recitación ni la diversidad de verbos permiten interpretar 040.003 como una acción fija.

Reproducir con `node brechas/lunasMaro.cjs cotejo --verificar`.
