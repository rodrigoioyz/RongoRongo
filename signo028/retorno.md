# B699 · Desde el otro extremo se recupera una construcción más larga

[Diseño B696](plan.md) · [Ubicaciones y distancias](retorno.tsv) · [Controles](retornoResumen.tsv) · [Programa](retorno.cjs)

Se ocultaron los números iniciales en la selección. El único requisito fue hallar 022, luego 243 o 343 y después 005 sin saltos, cualquiera que fuera su agrupación. Se buscaron todos los pares 306–003 en los doce componentes anteriores. La distancia se mide del 306 al 022, sin contar el último. Este es el sentido contrario al de [B597](../cotejo/marcoEntre.md), que partía de dos componentes y buscaba 011 hacia delante.

|Lugar|A partir de 306.003 y antes de 022, por números|Retorno|Distancia|
|---|---|---|---:|
|Aa2|028.006 – 093 – 302 – 045.006|022.243 – 005|8|
|Ab2|028.095 – 300.074 – 021 – 001.010|022.243 – 005|9|
|Hr7|028 – 027.095 – 305 – 045.052|022.343 – 005|8|
|Pr7|028 – 027.095 – 302 – 046.052|022.343 – 005|8|
|Qr7 según D2, Qa7|028 – 027.095 – 305 – 045.052|022.243 – 005|8|

Los cuatro casos de T y D1 y los cinco de D2 recuperan 306–003–028. **No son cuatro o cinco pruebas independientes**. Hay dos caras de A y tres versiones de r7. T conserva 045.027x en Qr7 y marca el 022 como dudoso. D1 registra 0.243, de modo que sólo D2 admite Q como coincidencia formal. No se importa su 052 ni su 022 a T. En P D2 separa 022 de 343.

Entre otras ocho parejas 022–243 con otro tercer componente, sólo una tiene 306–003 en el margen. Es el segundo 022–243 de Ab2 a distancia doce, que reutiliza el mismo comienzo. Para los 022 restantes sin esa pareja hay tres casos continuos entre 271 en T, 274 en D1 y 288 en D2. Un cuarto caso en cada capa atraviesa una incógnita. Los controles describen ventanas, sin inferir una probabilidad de lectura.

La regularidad en componentes sobrevive a la edición. Una regla más fuerte, cinco grupos hasta 022, falla en Ab2 cuando D2 une 300.074.021. La alternancia con Qr8 y Qv3 no consiste en reemplazar la figura dejando fijo ese retorno. Allí cambian también los signos posteriores. Qv4 termina en una zona incierta y no se puede extender por analogía. Los nueve pasajes se conocían al diseñar el control.
