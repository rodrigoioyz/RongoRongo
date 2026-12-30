"""Regenera la figura desde los dos JSON de análisis. El destino debe ser nuevo."""
import json, sys
from pathlib import Path
import pypdfium2 as pdf
from reportlab.pdfgen.canvas import Canvas
from reportlab.pdfbase import pdfmetrics as fm
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib import colors
base = Path(__file__).resolve().parents[1] / 'analisis'
black='162632'
accent='135C62'
def color(c):return colors.HexColor('#'+c)
t, tb = 'Times-Roman','Times-Bold'
if all(Path('C:/Windows/Fonts/times'+z+'.ttf').is_file() for z in ('','bd')):
    t, tb = 'T','Tb'
    for k,z in [(t,''),(tb,'bd')]:
        fm.registerFont(TTFont(k,'C:/Windows/Fonts/times'+z+'.ttf'))

def graph(out):
    out.mkdir(parents=True,exist_ok=False)
    f=str(out/'sensibilidad.pdf'); c=Canvas(f,pagesize=(468,164))
    data=json.loads((base/'replica_vecinos.json').read_text(encoding='utf8'))
    aux=json.loads((base/'control_local.json').read_text(encoding='utf8'))
    for l,(modelo,titulo) in enumerate([('anterior','Vecino anterior'),('cualquiera','Lado variable')]):
        x=99+187*l
        c.setFillColor(color(black));c.setFont(tb,11);c.drawCentredString(x+80,152,titulo)
        c.setFont(t,9)
        for v in [0,25,50,75,100]:
            k=x+1.6*v;c.setStrokeColor(color('D3DCE0'));c.setLineWidth(.4);c.line(k,36,k,140);c.setFillColor(color(black));c.drawCentredString(k,23,str(v)+'%')
        for j,(e,v) in enumerate([(1,'bruto'),(1,'estricto'),(2,'bruto'),(2,'estricto')]):
            y=128-j*27
            if not l:
                c.setFillColor(color(black));c.setFont(t,11);c.drawString(4,y-3,'D%d '%e+('completa' if v=='bruto' else 'estricta'))
            def point(a):return next(round(i['potencia']*100) for i in a if i['modelo']==modelo and i['edicion']==e and i['version']==v and i.get('lambda',.5)==.5)
            p1,p2=point(data['potencia']),point(aux['local'])
            for k,px in enumerate([p1,p2]):
                xx=x+1.6*px;yy=y+5.6-k*11
                cc=color(accent if k==0 else '824529')
                c.setStrokeColor(cc);c.setFillColor(cc)
                if k:c.rect(xx-2.3,yy-2.3,4.6,4.6,fill=1,stroke=0)
                else:c.circle(xx,yy,2.6,fill=1,stroke=0)
                c.setFont(tb,9);c.drawString(xx+5,yy-3,str(px))
    c.setFillColor(color(accent));c.circle(52,7,2.7,fill=1,stroke=0);c.setFont(tb,10)
    c.drawString(59,4,'Expresión compartida entre piezas')
    c.setFillColor(color('824529'));c.rect(246,4.8,4.6,4.6,fill=1,stroke=0)
    c.drawString(256,4,'Expresión propia de cada pieza')
    c.save()
    doc=pdf.PdfDocument(f);doc[0].render(scale=4.5).to_pil().save(out/'sensibilidad.png')

if __name__=='__main__':
    graph(Path(sys.argv[1] if len(sys.argv)>1 else 'figura_metoro'))
