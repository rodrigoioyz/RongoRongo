#!/usr/bin/env python3
"""B397. Perfiles ajenos a la lista HPQ. Sin calcos solo hace falta Python 3."""
import argparse
import json
import hashlib
from pathlib import Path
from trazosHQ import leer, extraer, medir, revisar, tabla, UMBRALES, FRACCIONES

REGISTRO = Path(__file__).with_suffix('.json')
FIRMAS = {
    'Sa':'5c46c86b806dc5eb5ef6eb9d59a6f9427137c81d13b5799858fd9e843f08c540',
    'Er':'edc8c9aa58ef2a7a02f6f6934fdcd704ca03c36d63660c54b33c842f56e9ddd7',
    'Ev':'dde4fbd03383a6e4297b2df4dc8da6e3d4895e53a186022894e0ac75e62dc10e',
    'Br':'a3cf64c5da76fb759a709cceb90ee925467c74a956c1c771f98c0a5d8b4ff9e8',
    'I':'e5d118765309d84c2b35b69d0cc93fa35bc8ce88b41770db6199ce2968d9c90a'
}
# Orden de campos en el CSV y el JSON de transcripción, letras de Barthel.
VENTANAS = {
    'Sa1#7':   ('Sa','110',[180,0,194,33]),
    'Sa6#18':  ('Sa','V110',[339,172,354,206]),
    'Er4#10':  ('Er','V13',[202,110,218,149]),
    'Ev6#35':  ('Ev','V13',[775,186,793,225]),
    'I3#30':   ('I','V13',[661,88,676,132]),
    'I5#7':    ('I','V13',[135,176,153,220]),
    'I5#115':  ('I','V13',[2462,176,2481,220]),
    'I6#65':   ('I','V13',[1367,220,1383,264]),
    'I13#48':  ('I','13',[878,528,891,572]),
    'Br5#4':   ('Br','V13',[50,185,70,224]),
}

def extraer_controles(rutas):
    imgs = {}
    for sigla, ruta in zip(FIRMAS, rutas):
        revisar(hashlib.sha256(Path(ruta).read_bytes()).hexdigest()==FIRMAS[sigla], sigla+' difiere')
        imgs[sigla] = leer(ruta)
    dato = {k:[extraer(imgs[s],v,t) for t in UMBRALES] for k,(s,_,v) in VENTANAS.items()}
    # En Br5 entra parte del 303 anterior. Segundo cálculo solo exploratorio.
    # Una línea quebrada por columnas sin tinta excluye la figura de la izquierda.
    im = imgs['Br'].copy()
    for y in range(185,211):
        for x in range(50,59 if y<202 else 54):
            im.putpixel((x,y),255)
    dato['Br5#4-sep'] = [extraer(im,VENTANAS['Br5#4'][2],t) for t in UMBRALES]
    return dato

def verificar(dato):
    revisar(set(dato)==set(VENTANAS)|{'Br5#4-sep'}, 'Lista de controles')
    for k,lista in dato.items():
        revisar([p['t'] for p in lista]==list(UMBRALES), k)
        x,y,z,w=VENTANAS[k.split('-')[0]][2]
        for p in lista:
            a,b,c,d=p['caja']
            revisar(x<=a<c<=z and y<=b<d<=w,k)
            for den in FRACCIONES:
                medir(p,den)
            revisar(medir(p,4)['n']>0,k)
    for k,lista in dato.items():
        ds = [medir(p,4)['D'] for p in lista]
        if k=='Br5#4-sep':
            revisar(min(ds)>1/8,k)
        elif k=='I3#30':
            revisar(ds==[1/12,1/8,1/12],k)
        else:
            revisar(max(ds)<1/8,k)

if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--calcos',nargs=5,metavar=('Sa','Er','Ev','Br','I'))
    parser.add_argument('--json',action='store_true')
    parser.add_argument('--verificar',action='store_true')
    a=parser.parse_args()
    d=extraer_controles(a.calcos) if a.calcos else json.loads(REGISTRO.read_text(encoding='utf8'))
    if a.verificar:
        revisar(d==json.loads(REGISTRO.read_text(encoding='utf8')), 'Perfiles distintos')
        verificar(d)
        print('OK controlesHQ')
    elif a.json:
        print(json.dumps(d,separators=(',',':')))
    else:
        tabla(d)
