# B1026 · Seis tiras en las tres piezas, con dos juntas en P

1 de enero de 2027 · [Resultado que motivó la prueba](intervalos85.md) · [Programa](balance85.cjs) · [Extensión máxima](extension85.tsv) · [Guía](guia85.md)

En un pasaje de 17 componentes RRC, las tres piezas comparten once componentes en el mismo orden y seis tiras. En H y Q hay una tira a cada lado del último 095. En P hay dos a su derecha. **Cambia la posición de una marca y se conserva el total del tramo.** Es una descripción del orden del catálogo. Ninguna dirección de cambio entre ejemplares queda demostrada.

## La diferencia visible

Los espacios entre imágenes corresponden a recortes del catálogo. No reproducen distancias medidas en la madera. Los números entre paréntesis indican las tiras inmediatamente después de 256 y de 095.

| Gran Santiago · H | Gran San Petersburgo · P | Pequeña San Petersburgo · Q |
|---|---|---|
| ![Hr3-035](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/H/Hr3-035.png) ![Hr3-036](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/H/Hr3-036.png) ![Hr3-037](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/H/Hr3-037.png) ![Hr3-038](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/H/Hr3-038.png) | ![Pr3-029](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/P/Pr3-029.png) ![Pr3-030](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/P/Pr3-030.png) | ![Qr3-023](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/Q/Qr3-023.png) ![Qr3-024](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/Q/Qr3-024.png) ![Qr3-025](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/Q/Qr3-025.png) ![Qr3-026](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/Q/Qr3-026.png) |
| Hr3-035 a 038 | Pr3-029 a 030 | Qr3-023 a 026 |
| 095.003 · 256.003 · 095.003 · 010.200 | 095.003.256.095.003 · 003.010.200 | 095.003 · 256.003 · 095.003 · 010.200 |
| **(1, 1)** | **(0, 2)** | **(1, 1)** |

En P, una tira está al final de Pr3-029 y la otra al inicio de Pr3-030. Los dos recortes muestran contornos distintos. Cada uno tiene confianza 4 en RRC. Si se atiende solo a 256, la tira parece haberse perdido. Si se cuenta hasta 010, siguen siendo dos. El espaciado entre las figuras deja abierta otra interpretación. Cada tira podría corresponder a la figura a la que está unida.

[Horley, 2013, figura 12, p. 58](https://doczz.net/doc/2709033/the-large-rongorongo-tablet-from-the-collections-of-the-s...) ya describió que la figura sentada y el 095 están ligados en Pr3 y separados en Hr3 y Qr3. En [P, línea 3](https://kohaumotu.org/Rongorongo/P/comp_Pr.html) las transcripciones también dan una tira al final de un grupo y otra al principio del siguiente. Las bases se catalogan en T como 247 y 095 en P, frente a 254 y 093 en H/Q. Por eso el emparejamiento exacto de once bases se atribuye a **RRC**. Los demás sistemas de transcripción no ofrecen una reproducción literal de esas once identificaciones.

## Hasta dónde se mantiene la coincidencia

Tras retirar los 003 y extender la comparación por ambos lados hasta la primera diferencia entre las tres piezas, las bases comunes son las siguientes.

`027 · 086 · 060 · 095 · 256 · 095 · 010 · 200 · 072 · 450 · 052u`

| Tiras entre cada par de componentes | 027/086 | 086/060 | 060/095 | 095/256 | 256/095 | 095/010 | 010/200 | 200/072 | 072/450 | 450/052u | Total |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Hr3-032 a 040 | 1 | 1 | 1 | 1 | **1** | **1** | 0 | 0 | 0 | 0 | 6 |
| Pr3-026 a 032 | 1 | 1 | 1 | 1 | **0** | **2** | 0 | 0 | 0 | 0 | 6 |
| Qr3-020 a 028 | 1 | 1 | 1 | 1 | **1** | **1** | 0 | 0 | 0 | 0 | 6 |

A la izquierda se encuentra 095 en H/Q y 006 en P. A la derecha figura 381 en H y 008 en P/Q. La extensión se detiene automáticamente ante esos desacuerdos.

## ¿Hay otro caso?

Este análisis exploratorio nace después de B1024. Se buscaron dos espacios contiguos a ambos lados de un mismo componente. Se conservaron los criterios de diversidad, objeto único y continuidad del protocolo. Si las parejas de cantidades difieren, se comprueba si la suma es idéntica en todos los objetos participantes.

| Componentes por lado del centro | Marcos con alguna tira | Pareja idéntica | Suma distinta | Misma suma y posición distinta |
|---|---:|---:|---:|---:|
| 2 | 71 | 60 | 10 | 1 |
| 3 | 53 | 49 | 3 | 1 |
| 4 | 46 | 43 | 2 | 1 |
| 5 | 40 | 38 | 1 | 1 |
| 6 | 35 | 34 | 1 | 0 |

En los cuatro primeros márgenes se encuentra el mismo pasaje. Con cuatro componentes por lado, las dos ventanas de suma distinta están a ambos lados de la ventana central. Las tres se solapan. Al retirar Hr3, Pr3 y Qr3 los 31 marcos restantes con cuatro por lado tienen parejas idénticas. Tampoco se obtiene otra redistribución con los demás márgenes. Con seis por lado ya no coincide la serie completa en las tres piezas.

[Recuentos por transcripción](balance85.tsv) · [Todos los desacuerdos](vecinos85.tsv) · [Extensión con secuencias originales](extension85.tsv). El resultado autoriza a comprobar cantidades locales antes de postular una omisión. Una única serie no establece una regla general de conservación.
