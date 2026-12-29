# B468 · ¿Conserva otro signo su denominación unido a 010?

29 de diciembre de 2026 · [Programa](niuCierre.js) · [Casos completos](niuCierre.json) · [El resultado de *no te henua*](fraseCierre.md)

Una manera de comprobar la hipótesis de Aa5 es poner **otra base reconocible** junto a 010. Se eligió 067 por la asociación con *niu* en la tabla de Barthel y por el papel que desempeña en el cálculo de W45. Es una analogía. No constituye una lectura independiente de Tahua.

## Cuando se combinan 067 y 010

Se buscan grupos que incluyan ambos componentes, en cualquier orden y aun con otros elementos. Se conservan las menciones de *niu* en toda la línea, estén lejos o cerca. Se revisa también la dirección inversa, buscando sin restricción gráfica todos los segmentos de la matriz oral que contengan tanto 157 como 176 o 110.

- En D1 hay ocho grupos en siete líneas. Las siete líneas tienen una mención de *niu* como mínimo. En D2 quedan siete grupos en seis líneas, también con *niu*. La coincidencia de línea no prueba la lectura del compuesto.
- La única coaparición oral en un mismo segmento de la base y una de las dos voces de [B465](diezCierre.md) es **Cb13 W30**, *hokohuki ki te niu*. En [Mamari Cb13](../mamari/lecturaCb.md#cb13), el penúltimo grupo es 010.067 en D1 y 010.? en D2. W30 es el penúltimo de los 31 segmentos de voz. Justo antes hay 005 y *te hau tea*. El lugar final tiene lectura gráfica incierta.
- Es un caso favorable a verbalizar dos partes en el orden dibujado. Pero la pérdida de 067 en D2 afecta precisamente al único ejemplo de ese tipo. En [Ab4, sección IV](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf), 067a.010f y 067a están frente a dos expresiones consecutivas con *niu* si se conserva el orden. Las dos llevan formas que empiezan por *haka*, incluso la que se asociaría al signo sin 010. La forma 010f difiere del 010 sin letra de Aa5.

## Qué barras tenían los controles de B466

La comparación anterior usaba las dos matrices sin sufijos. Se consultó la transcripción con letras en los puestos que ya había seleccionado el programa. Este paso no mueve las referencias.

| Lugar | Grupo en la versión con letras | Forma comprobada en [tablets.json](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json) |
|---|---:|---|
| Ab4 W20 | 19 | 001t |
| Aa2 W69 | 68 | 001V |
| Aa8 W41 | 33 | 001a |
| Aa5 W45 | 46 | 011.010 |

Por tanto, en los tres controles se conserva **la familia 001 como grupo de un componente**. No hay tres dibujos idénticos ni un control con 011 rayado y sin 010. No se debe borrar la V de Aa2 cuando se compara el trazo. El resultado apoya una posible continuidad de la glosa *henua* entre distintas formas, sin aislar aún el valor de las rayas.

Reproducción con `node cotejo/niuCierre.js DATOS --verificar`, usando tablets.json en DATOS y las posiciones ya registradas en [B466](fraseCierre.json). La comparación gráfica de Cb13 puede revisarse en [el final de la línea](https://kohaumotu.org/rongorongo_org/mamari/cb1314.html#cb13).
