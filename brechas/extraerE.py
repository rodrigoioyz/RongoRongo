"""B740. Extrae el JPEG publicado sin recodificar y localiza la lámina de contraste.
Uso: python brechas/extraerE.py Solsvik.pdf Horley.pdf SALIDA
Requiere pypdf. No descarga ni publica los documentos.
"""
from hashlib import sha256
from pathlib import Path
import sys
from pypdf import PdfReader

E = "9ba66a62869d999948d36007d3b00a862af47b6f890883e8327394202a735b8c"
H = "ceefd395bd2bf45a95b0efe75481e8f251fb87b252d98e40e596351c690ae212"
FOTO = "80d70017475ae7a4222377c9888926c94b41cf51832f90330024e432022bf0a9"


def image(path, expected, page, key, size):
    p = Path(path)
    if sha256(p.read_bytes()).hexdigest() != expected:
        raise ValueError(f"Versión del PDF no reconocida: {p.name}")
    obj = PdfReader(str(p)).pages[page - 1]["/Resources"]["/XObject"][key]
    if (obj["/Width"], obj["/Height"]) != size or obj["/Subtype"] != "/Image":
        raise ValueError(f"Cambió el objeto {key}")
    return obj


def main(e, h, dest):
    obj = image(e, E, 8, "/Im1", (934, 1199))
    if obj["/Filter"] != "/DCTDecode" or obj["/ColorSpace"] != "/DeviceGray":
        raise ValueError("Se esperaba un JPEG de grises")
    raw = obj.get_data()
    if sha256(raw).hexdigest() != FOTO or len(raw) != 264767:
        raise ValueError("Cambió el JPEG")
    out = Path(dest) / "Tori4_E_Solsvik_2016_fig7.jpg"
    out.parent.mkdir(exist_ok=True, parents=True)
    if out.exists() and out.read_bytes() != raw:
        raise FileExistsError(out)
    out.write_bytes(raw)
    print("E, p. 92, figura 7", out, len(raw), sha256(raw).hexdigest())
    ah = image(h, H, 3, "/Im0", (1890, 2687))
    print("A y H, p. 25, figura 1", ah["/Width"], ah["/Height"], "ver las tres filas inferiores")


if __name__ == "__main__":
    if len(sys.argv) != 4:
        raise SystemExit(__doc__)
    main(*sys.argv[1:])
