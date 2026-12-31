# B775 · ¿Desaparecen únicamente las manos que están unidas a otra figura?

31 de diciembre de 2026 · [Guía](guia69.md) · [Código](union69.cjs) · [Recuentos](union69.tsv) · [Posición de cada ejemplo](union69detalle.tsv)

**En los testigos con 006 predominan las formas unidas, incluso cuando todos conservan la mano.** La gran cantidad de diferencias dentro de grupos no basta para atribuirlas al enlace.

## Ajustar el denominador

Se parte de [B769](huecos69.md) y [B771](reservaRRC.md), con las siete líneas excluidas y dos vecinos a cada lado. Se exige ahora que todos los interiores sean un solo ejemplar del componente evaluado o un vacío. Quedan fuera las repeticiones y las combinaciones como 009.006. Se clasifica el marco por la posición del componente donde está presente. Una forma suelta ocupa un grupo completo de la edición.

| Edición | Componente | Solo unido, con vacío / total | Solo suelto, con vacío / total | Unido en una versión y suelto en otra, con vacío / total |
|---|---|---:|---:|---:|
| T | 006 | 1/8 | Sin casos | Sin casos |
| T | 009 | 0/3 | Sin casos | Sin casos |
| RRC | 006 | 9/46 | 1/2 | 0/1 |
| RRC | 009 | 0/5 | 0/2 | 0/2 |

Así, nueve de diez contrastes con vacío tienen mano unida, **pero 46 de los 49 marcos de 006 ya pertenecen a esa categoría**. No hay suficientes ejemplos sueltos para calcular de forma fiable un efecto del enlace. En los nueve marcos simples de 009 el signo queda, también cuando ocupa él solo un grupo.

## El aparente caso de mano suelta no convence

En Ev3-015 y Kv2-008/009, al ocultar todas las manos, quedan los números 62 → 1 y 1 → 3. Sin ocultar nada RRC ofrece `62.6 → 1 → 6 → 1 → 6.3` frente a `62.1 → 1.3`. Cambian tres lugares. Antes hay 9 en E y 381.1.3u en K. Después hay 670.711 en E y 522 en K. Ev3-015 no tiene confianza informada y en T el 001 siguiente de Ev3:15 es dudoso. No se ha identificado una frase compartida que solo difiera en una palabra suelta. Se conserva el candidato en el recuento para que se pueda auditar.

## La unión puede cambiar sin que se pierda el componente

- **006.** RRC ofrece 4.6 en [Hr1-032](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/H/Hr1-032.png) y 4 → 6 en P y Q. Los dibujos [Pr1-032](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/P/Pr1-032.png) y [Qr1-025](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/Q/Qr1-025.png) son parciales y llevan confianza 2. T da 4.64a en Hr1:34 y una lectura dudosa de ese tipo en Pr1:31. Aquí están en juego el estado de la pieza, los límites del grupo y la clasificación de la mano.
- **009.** En [Hr7-018](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/H/Hr7-018.png) se clasifica el grupo como 532.9. En Q se separan [Qr7-005](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/Q/Qr7-005.png) y [Qr7-006](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/Q/Qr7-006.png). Sigue 200.63 → 90f en ambos registros. El principio de Qr7 está incompleto en T y el 9 aislado en RRC no tiene confianza informada. El otro caso es Bb8-012 frente a Kr1-005. El cambio de unión no se usa como prueba de una palabra autónoma.

La prueba distingue la unidad del catálogo de una posible unidad de la lengua. Por sí sola no decide si una marca unida modifica el dibujo, la pronunciación o la construcción gramatical.

Ejecutar `node brechas/union69.cjs cotejo --verificar` con las [fuentes de B763](marcos009.md). «inicio», «interior» y «final» distinguen los lugares dentro de un grupo. «vacioUnido» indica que, en el testigo sin el componente, los dos vecinos pertenecen a un mismo grupo. «cambioUnion» cuenta diferencias de posición solo entre las versiones donde se ve el componente.
