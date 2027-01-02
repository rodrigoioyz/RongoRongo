"""B1103. Qué difiere en las matrices leídas por corpus92. No coteja las incisiones."""
from preparar93 import *
from corpus92 import matrices
def recuentos(filas):
    F=veces(filas)
    Pa=Counter((i,j) for _,v in filas for i,j in zip(v,v[1:]))
    return F,Pa
def comparar(check):
    t=[['pieza','n1','n2','dif_n','tramos1','tramos2','pares1','pares2','dif_pares','L1_tipos','L1_pares','n006_1','n064_1','n006_2','n064_2','n003_1','n003_2','n670_1','n670_2']]
    U,V=[r for ed,p,m,r in textos() if p=='Q' and m=='base']
    for z in ['Q',*sorted(comunes),*sorted(extras),'TOTAL']:
        a,b=([p for p in r if z=='TOTAL' or p[0][0]==z] for r in (U,V))
        F,X=recuentos(a);G,Y=recuentos(b)
        def dist(f,g):return (f-g).total()+(g-f).total()
        t.append([z,F.total(),G.total(),G.total()-F.total(),len(a),len(b),X.total(),Y.total(),Y.total()-X.total(),dist(F,G),dist(X,Y),F[6],F[64],G[6],G[64],F[3],G[3],F[670],G[670]])
    tabla('soportes93.tsv',t,check)
    def porlinea(M,X):
        for l,g in sorted(M,key=lambda u:sit(u[0])):
            if not l.startswith('Q'):continue
            partes=[v for s,v in X if s==l]
            huecos=sum(t==0 for t0 in g for t in t0)
            n=sum(map(len,partes)); assert n+huecos==sum(map(len,g))
            pares=Counter((i,j) for v in partes for i,j in zip(v,v[1:]))
            yield [l,n,huecos,len(partes),pares.total(),pares[670,3],sum(v[i:i+9]==[600,3,385,3,670,3,99,7,605] for v in partes for i in range(len(v)))]
    cab=['linea','signos','ceros','tramos','pares','par670_003','ventana9']
    q=[[c+'_'+s for s in ('D1','D2') for c in cab]+['dif_n','dif_pares']]
    for a,b in zip(*(porlinea(M,r) for M,r in zip(matrices(),(U,V))),strict=True):
        assert a[0].translate(str.maketrans('rv','ab'))==b[0]
        q.append(a+b+[b[1]-a[1],b[4]-a[4]])
    assert len(q)==19
    tabla('lineasQ93.tsv',q,check)
    t=[['caso','entrada','signos','pares_visibles','pares_mano_visibles','tipos_en_orden','sha256_caso']]
    for nom,id_,ids,a in cruces():
        t.append([nom,id_,a[3],int(a[0].sum()),' '.join(f'{b:03d}>{s:03d}' for s,b in PARES if s in ids),' '.join(f'{i:03d}' for i in ids),firma(a)])
    tabla('tipos93.tsv',t,check)
    # Diagnóstico exacto. Aplicar únicamente 064 a 006 da el mismo modelo en los dos extremos.
    for original,mano in [(U,A),(V,B)]:
        solo=[(l,[6 if s==64 else s for s in v]) for l,v in original]
        assert lista(solo)==lista(mano)
        assert firma(calcular(solo,lista(solo))[0])==firma(calcular(mano,lista(mano))[0])
    print('OK',len(t)-1,'casos. En las dos ediciones basta 064 a 006 para reconstruir la entrada de Q-mano.')
if __name__=='__main__':comparar('--verificar' in sys.argv)
