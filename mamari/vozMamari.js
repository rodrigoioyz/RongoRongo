'use strict'
// R193 · Índices de la matriz oral del proyecto, solo para C.
// Lectura de trabajo cotejada con el impreso de Barthel, pp. 190–195.
// Conservar los índices distintos aunque coincida la grafía simplificada.
const assert=require('node:assert/strict')
const {fichas}=require('./baseMamari.js')
const clave=`
0 ka  1 tuu  2 i  3 te  4 ragi  5 ki  6 henua  7 e
8 rua  9 no  13 o  15 tona  16 kua  17 tere  20 mai  21 tae
23 tamaiti  24 koia  27 oho  28 tagata  29 era  30 koe  31 noho  33 ko
35 ruga  36 to  37 pepe  39 rere  40 manu  41 mea  42 kai  43 haga
44 moa  46 vero  47 maitaki  48 ariki  49 ia  50 hua  53 tu  55 ha
56 iri  57 ona  62 toona  64 mau  66 hau  70 rima  72 hia  73 kokoti
74 ku  76 maro  77 marama  78 nuku  79 heu  81 hahau  82 roa  83 ma
85 hanau  86 kotia  87 toki  89 puhi  91 ahi  93 toga  94 hukiga  95 ihe
98 a  99 ke  103 mata  104 gagata  108 tara  109 moe  110 huki  111 vai
117 hoi  121 pua  122 aha  123 kihikihi  125 tupu  127 gutu  132 kake  133 tua
134 tino  136 kahi  144 nohoga  147 atua  148 mago  149 ravarava  153 huri  154 hatu
155 kia  156 tutu  157 niu  159 pa  160 pure  161 hare  162 tomo  164 noi
166 ra  168 vaha  169 ika  174 raa  176 hokohuki  177 raro  178 kava  180 kea
181 here  184 hetu  188 hakaraoa  189 tea  190 haati  194 rei  195 ura  196 puo
197 ahine  200 honu  202 ariga  203 tai  204 kau  206 maa  209 vae  213 taki
215 rau  216 hei  217 puoko  220 moko  225 huaga  226 rave  227 ua  228 inoino
231 hakavari  236 raua  241 kikiu  242 ure  250 eaha  259 etahi  262 goe  263 hiku
265 vage  273 heke  278 hakatu  280 hakaua  282 hipu  287 pouo  288 poporo  329 tanu
330 mauga  335 hakahonui  336 toru  340 matagi  345 erua  348 etoru  362 taketake  368 pu
373 kupega  374 oo  384 hahau  398 nui  400 tapamea  407 haki  411 piri  413 pahu
420 hoea  421 rutua  423 rerorero  424 ata  426 ako  430 paka  432 heheu  433 ruku
434 tui  443 kara  447 gao  491 toromiro  498 hakatuu  509 roturotu  512 rogo  514 tuhuga
530 ere  538 rona  552 ero  571 hata  572 hakarava  593 roto  605 hiko  606 pao
610 tuku  617 hakagana  630 maeva  631 higa  632 ao  633 ga  634 hono  635 kiore
636 huga  637 kue  638 tapu  639 ivi  640 tachado  641 tu  642 harepure  643 pau
644 honui  645 poo  646 vai  647 kuku  648 hakatino  649 ruga  650 hakahitihiti  651 hurihia
652 mamahia  653 haatu  654 inoino  655 haro  656 hakaitiiti  657 koia  658 tahoga  659 marakapa
660 okahia  661 paupau  662 tutuu  663 hagahaga  664 raau  665 hakahagana  666 rakau  667 oka
668 hakaariki  669 aueue  670 kaueue  671 erima  672 eono  673 teketeke  674 takaure  675 hakapekaga
676 kotiga  677 hakaraoa
`
const dic=Object.fromEntries([...clave.matchAll(/(\d+) (\w+)/g)].map(([,id,w])=>[id,w]))
const usados=[...new Set(fichas.flatMap(x=>x.W.flat()))].sort((a,b)=>a-b)
assert.deepEqual(Object.keys(dic).map(Number),usados)
assert.equal(usados.length,234)
// Hay grafías distintas bajo el mismo índice. La columna W conserva su partición.
const formas={
 'Ca6.3.55':'haú','Cb13.7.55':'haú','Cb2.8.514':'tukuga',
 'Cb10.3.188':'hakarava','Cb4.14.640':'[tachado]'
}
function oral({l,W}){
 return W.map((seg,i)=>seg.map(k=>formas[[l,i+1,k].join('.')]??dic[k]).join(' '))
}
const segmentos=fichas.flatMap(oral)
assert.equal(segmentos.length,802)
assert.equal(segmentos.filter(s=>s.includes('[tachado]')).length,1)
assert(!segmentos.some(s=>!s.trim()||s.includes('undefined')))
module.exports={oral,dic}
