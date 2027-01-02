"""B1094. Recuento D1/D2 para cada testigo. Python 3.10+, sin dependencias externas."""
from pathlib import Path
import json, hashlib, zlib, re, base64, collections, sys, csv, io
BASE=Path(__file__).resolve().parent
PARES=[(6,64),(204,206),(244,246),(254,256),(304,306),(324,326),(344,346),(384,386),(604,606),(734,736)]
def matrices():
    src=(BASE.parent/'experimentos'/'Viento_lluvia.js').read_text(encoding='utf8')
    assert hashlib.sha256(src.encode()).hexdigest()=='2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d'
    D=json.loads(zlib.decompress(base64.b64decode(re.search('[A-Za-z0-9+/=]{500,}',src)[0])))[0]
    assert list(map(len,D))==[244,338]
    return D
def sit(x):
    m=re.fullmatch('([A-Z][a-z]?)([0-9]+)',x)
    return (m[1],int(m[2])) if m else (x+' ',0)
def textos():
    for ed,M in zip(['D1','D2'],matrices()):
        for rep in 'PHQ':
            for modo in ('base','mano'):
                dic={} if modo=='base' else {b:a for a,b in PARES}
                filas=[]
                for lin,gr in sorted(M,key=lambda t:(sit(t[0]),t[1])):
                    if lin[0] in set('HPQKMN')-{rep}:continue
                    parte=[]
                    for g in gr:
                        for v in g:
                            k=abs(v)
                            if k:parte.append(dic.get(k,k))
                            elif parte:filas.append((lin,parte));parte=[]
                    if parte:filas.append((lin,parte))
                yield ed,rep,modo,filas
def tabla(f,rows,check=False):
    out=io.StringIO()
    w=csv.writer(out,delimiter='\t',lineterminator='\n')
    w.writerows(rows)
    if check:assert (BASE/f).read_text(encoding='utf8')==out.getvalue(),f
    else:(BASE/f).write_text(out.getvalue(),encoding='utf8',newline='')
def recuento(check):
    data=[['ed','pieza','modo','n','tipos','top40','pares','pares40','n003','n670','n060','n001','n069','n306','n304','seleccion']]
    loc=[['ed','pieza','modo','secuencia','n','lineas']]
    for ed,rep,modo,filas in textos():
        C=collections.Counter(x for _,v in filas for x in v)
        top=[x for x,_ in C.most_common(40)]
        total=sum(len(v)-1 for _,v in filas)
        dobles=sum(a in top and b in top for _,v in filas for a,b in zip(v,v[1:]))
        data.append([ed,rep,modo,C.total(),len(C),sum(C[t] for t in top),total,dobles,*[C[t] for t in (3,670,60,1,69,306,304)],' '.join(map(str,top))])
        for p in [[670,3,99,7],[670,99,7],[480,4,3,99,7],[60,1,69,60,69],[60,1,60,69],[60,1,69],[60,69],[200,6,3],[306,3],[304,3]]:
            obs=[lin for lin,v in filas for i in range(len(v)) if v[i:i+len(p)]==p]
            loc.append([ed,rep,modo,' '.join('%03d'%x for x in p),len(obs),' '.join(obs) or '-'])
    assert [r[3] for r in data[1::2]]==[10603,10648,9881,10943,10940,10277]
    for a,b in zip(data[1::2],data[2::2]):
        assert a[3]==b[3] and a[4]==b[4]+10 and a[8:13]==b[8:13] and a[13]+a[14]==b[14]
    tabla('inventario92.tsv',data,check)
    tabla('pasajes92.tsv',loc,check)
if __name__=='__main__':recuento('--verificar' in sys.argv)
