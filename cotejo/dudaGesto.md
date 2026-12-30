# B528 · Las dos inversiones dependen de signos interrogados

29 de diciembre de 2026 · [Comparaciones B527](reservaGesto.md) · [Localizadores y resultados](dudaGesto.json) · [Programa](dudaGesto.js)

En la familia adicional con mejores paralelos, D2 parecía mostrar a H con 254 en unos lugares y con 256 en otros frente a la alternativa de P o Q. Para el segundo sentido del cambio, **las dos figuras 254 externas llevan interrogación** en la [edición con variantes](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json). Se localizó cada intervalo por sus cuatro vecinos antes de extraer el componente central, conservando letras y dudas incluso en los vecinos.

| Entorno | H | P | Q |
|---|---|---|---|
| 200, 048 … 755, 003 | Hr1 · 254 | Pr1 · 256a | Qr1 · 254j |
| 001, 290 … 450, 450 | Hv7 · 254 | Pv9 · 256ai | — |
| 006, 074 … 004, 064 | Hr1 · 256c | Pr1 · **254?** | — |
| 220, 005 … 711, 069 | Hr3 · 256b | — | Qr2 · **254?** |

Cada casilla examinada tiene una sola ventana con esos cuatro números en el renglón. Las rayas señalan comparaciones no solicitadas. En Pr1 dudan también los dos componentes de la derecha. En Qr2 se cuestiona 711. La tabla presenta las identificaciones de la edición con letras. En el [cuadro sinóptico inicial de Barthel](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=69) se distingue 256 frente a 254 en el primer entorno y aparece V254 en el tramo posterior. Las versiones no se suman como testimonios independientes. Véase también [Hv7 en el impreso](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=79).

Así se pierde el aparente intercambio recíproco en un mismo renglón de H y P si se excluyen las dudas. Quedan dos lugares con tendencia 4 en H y 6 en P. **Q se alinea con H en el primero.** Las variantes dependen también del lugar o del cuerpo. La diferencia H/P no se debe extender mecánicamente a Q.

Ejecutar `node cotejo/dudaGesto.js DATOS --verificar` usando el [archivo fijado en B517](letras386.md).
