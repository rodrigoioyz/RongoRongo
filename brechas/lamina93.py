"""Lámina de la sensibilidad del resultado y los dos controles de orden."""
from corpus92 import BASE,csv,sys
def tabla(nombre,id='serie'):
    with (BASE/(nombre+'93.tsv')).open(encoding='utf8') as f:
        return {r[id]:r for r in csv.DictReader(f,delimiter='\t')}
def n(x):return ('%.1f'%float(x)).replace('.',',').replace('-','−')
az='#122e45';sub='#405e72';verde='#00766a';ambar='#9d4615';gris='#e3eaf0'
s=['<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="934" viewBox="0 0 1200 934">',
   '<title>Rongorongo. Sensibilidad del resultado con Q y dos controles de orden.</title>',
   '<desc>Arriba se indica en cuáles de los doce sorteos gana la referencia de Fonck. Abajo se compara el puntaje promedio del original con los dos tipos de barajado.</desc>',
   '<rect width="1200" height="934" fill="#fff"/>','<g font-family="Arial, Liberation Sans, sans-serif">']
def tx(x,y,z,fs=18,col=az,b=400,align='start'):
    s.append(f'<text x="{x}" y="{y}" fill="{col}" font-size="{fs}" font-weight="{b}" text-anchor="{align}">{z}</text>')
def line(x,y,w,c=gris,h=1):
    s.append(f'<path d="M{x} {y}h{w}" fill="none" stroke="{c}" stroke-width="{h}"/>')
def dot(x,y,c,r):
    s.append(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}"/>')
tx(42,38,'RONGORONGO    /    SERIE 93',16,verde,700)
tx(42,87,'¿Qué hace cambiar el resultado con Q?',36,az,700)
tx(42,122,'Museo Fonck, con variantes de mano. Cada punto verde indica que la referencia superó a sus 39 controles.',19,sub)
R=tabla('resumen_fact')
for j in range(12):tx(489+43*j,169,j+1,16,sub,600,'middle')
tx(42,169,'Cambio evaluado',17,sub,700)
tx(1060,169,'Total',17,sub,700,'middle')
line(42,182,1116)
for i,(k,label) in enumerate([('local000','D1 inicial'),('local100','Cambiar solo Q a D2'),('local010','Cambiar los otros nueve a D2'),('local001','Añadir los nueve soportes de D2'),('empate000','D1 con 400 en lugar de 067'),('fijo000','D1 con lista y orden de D2'),('local111','D2 completa'),('empate111','D2 con 304 en lugar de 073')]):
    y=209+39*i
    if i in (4,6):line(42,y-20,1116)
    tx(42,y+6,label,19,az,700 if i in (0,6) else 400)
    w=R[k]['sorteos_desde_1'].split(',')
    for j in range(12):
        t=str(j+1) in w;dot(489+43*j,y,verde if t else gris,10 if t else 6)
    tx(1060,y+7,R[k]['primeros']+' / 12',20,az,700,'middle')
line(42,515,1116,az,2)
tx(42,564,'Cuánto cambia el puntaje al alterar el orden',29,az,700)
tx(42,597,'Promedio de doce sorteos por edición. Los dos controles usan 39 barajados con extremos fijos.',18,sub)
for x,c,t in [(46,az,'Original'),(230,ambar,'Grupos completos'),(526,verde,'Componentes sueltos')]:
    dot(x+4,632,c,7);tx(x+21,638,t,17,c,600)
A=tabla('orden');B=tabla('bloques')
for j in range(5):
    x=360+187*j
    tx(x,677,100*j,16,sub,400,'middle')
    s.append(f'<path d="M{x} 686v164" stroke="{gris}"/>')
for i,k in enumerate(['fonckD1','fonckD2','riuD1','riuD2']):
    y=706+41*i
    tx(42,y+6,('Fonck' if k.startswith('fonck') else 'Mineduc')+'  ·  '+k[-2:],19,az,600)
    line(360,y,748,gris,2)
    assert A[k]['media_original']==B[k]['media_original']
    for u,c in [(A[k]['media_39'],verde),(B[k]['media_39'],ambar),(A[k]['media_original'],az)]:
        x=360+1.87*float(u);dot(x,y,c,7)
        tx(x+13,y+6,n(u),17,c,700)
line(42,869,1116)
tx(42,905,'Las cifras son puntajes del modelo. Los sorteos comparten inscripciones y cantos. Ninguno equivale a una lectura.',17,sub)
s+=['</g></svg>']
out='\n'.join(s)+'\n'
p=BASE/'lamina93.svg'
if '--verificar' in sys.argv:assert out==p.read_text(encoding='utf8')
else:p.write_text(out,encoding='utf8',newline='')
