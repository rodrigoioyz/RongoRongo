"""Comprueba las cinco entradas binarias antes de archivarlas o descartarlas."""
import sys,hashlib,struct
from pathlib import Path
def revisar(base):
    vistas=set()
    ancho=8*(1600*2+76*76+40*76)+4+8*40
    for tipo,n in [('fact',7200),('orden',3744),('citas',7200),('bloques',3744),('control',2400)]:
        ruta=base/(tipo+'93')/'ajustes.bin'
        h=hashlib.sha256()
        with ruta.open('rb') as f:
            cab=f.read(4);h.update(cab)
            assert struct.unpack('<i',cab)[0]==n
            for i in range(n):
                b=f.read(ancho)
                assert len(b)==ancho
                h.update(b)
                u=hashlib.sha256(b).digest()
                assert u not in vistas,(tipo,i)
                vistas.add(u)
            assert not f.read(1)
        print(tipo,n,h.hexdigest())
    print('Entradas distintas',len(vistas))
    assert len(vistas)==24288
if __name__=='__main__':revisar(Path(sys.argv[1]))
