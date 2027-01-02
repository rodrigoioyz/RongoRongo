"""Figura de puestos por sorteo. No utiliza transcripciones ni textos."""
from corpus92 import BASE,sys,csv
def filas(f):
    with (BASE/f).open(encoding='utf8') as fp:return list(csv.DictReader(fp,delimiter='\t'))
W,H=1190,1030
azul='#152f40';muted='#445d6c';verde='#006760'
svg=[f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">',
'<title>Contraste con los cantos rapanui</title>',
'<desc>Puesto de cada referencia entre cuarenta candidatas, con los doce sorteos conservados en el mismo orden. Cada bloque de color oscuro indica un primer puesto.</desc>',
'<rect width="100%" height="100%" fill="white"/>',
'<g font-family="Arial, Liberation Sans, sans-serif">']
def tx(x,y,s,size=16,col=azul,b=400,anc='start'):
    svg.append(f'<text x="{x}" y="{y}" text-anchor="{anc}" font-size="{size}" font-weight="{b}" fill="{col}">{s}</text>')
def rect(x,y,w,h,c):
    svg.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="2" fill="{c}"/>')
tx(40,39,'RONGORONGO     /     B1100',16,verde,700)
tx(40,88,'¿En qué puesto quedó la referencia real?',36,azul,700)
tx(40,128,'Una columna por sorteo. El puesto 1 supera a las 39 referencias permutadas. La última columna cuenta victorias.',19,muted)
for x,t,bg in [(40,'1.º','#006760'),(158,'2.º a 5.º','#b9e1da'),(318,'6.º a 10.º','#dfedec'),(493,'11.º a 39.º','#edf0f2'),(685,'40.º','#f8dfcf')]:
    rect(x,148,24,18,bg);tx(x+31,163,t,16,muted)
tx(40,253,'Matriz y testigo',16,muted,700)
for x,tag,name in [(305,'riu','Mineduc · 5 cantos'),(743,'fonck','Museo Fonck · 24 piezas')]:
    tx(x,205,name,21,azul,700)
    for j in range(12):tx(x+29*j+13,252,str(j+1),14,muted,600,'middle')
    tx(x+380,252,'Gana',14,muted,700,'middle')
    d=filas('puntajes_'+tag+'92.tsv')
    for i in range(16):
        y=265+37*i+(11 if i>=6 else 0)+(19 if i>=12 else 0)
        if i<15:
            n=d[i]['caso']
            valores=[int(q['puesto_1000']) for q in d if q['caso']==n]
        else:valores=[int(q['orden_mezclado']) for q in filas('mezcla_'+tag+'92.tsv')]
        assert len(valores)==12
        if x==305:
            if i<12:
                ed,p,m=n.split('_');lab=ed+'   '+p+'   '+('Sin fusionar' if m=='base' else 'Variantes de mano')
            else:lab=['D2 P al azar','Simulación interna','Cantos reservados','Reserva desordenada'][i-12]
            tx(40,y+21,lab,16,azul,600 if i>=12 else 400)
        for j,t in enumerate(valores):
            color='#006760' if t==1 else '#b9e1da' if t<6 else '#dfedec' if t<11 else '#f8dfcf' if t==40 else '#edf0f2'
            rect(x+j*29,y,26,30,color)
            tx(x+j*29+13,y+20,str(t),14,'white' if t==1 else azul,700 if t==1 else 400,'middle')
        tx(x+380,y+21,str(valores.count(1))+'/12',16,verde if valores.count(1)>=6 else azul,700,'middle')
rect(40,493,1110,1,'#c7d6da');rect(40,724,1110,1,'#c7d6da')
tx(40,926,'Para superar el criterio se requieren seis victorias o más en D1 y D2 para el mismo testigo y tratamiento.',18,azul,700)
tx(40,961,'H es la Gran Santiago. P y Q son la Gran y la Pequeña San Petersburgo. Los controles de reserva son textos simulados.',16,muted)
tx(40,991,'Los sorteos comparten las inscripciones. En la última fila se conserva cada frecuencia y se elimina el orden de la reserva.',16,muted)
svg.extend(['</g>','</svg>',''])
t='\n'.join(svg);path=BASE/'lamina92.svg'
if '--verificar' in sys.argv:assert path.read_text(encoding='utf8')==t
else:path.write_text(t,encoding='utf8',newline='')
