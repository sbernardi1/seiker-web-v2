"""Saca los comentarios internos (REVISAR, RIEGO OCULTO, notas) de la copia que se publica.

Los archivos del repositorio no cambian: esto corre en GitHub justo antes de publicar.
En los .html borra todos los comentarios. En los .js borra los comentarios que ocupan
líneas enteras y los "// ... REVISAR ..." que están al final de una línea de código.

Uso: python3 .github/limpiar-comentarios.py nueva-web
"""
import pathlib
import re
import sys

carpeta = pathlib.Path(sys.argv[1])

for f in sorted(carpeta.rglob("*.html")):
    t = f.read_text(encoding="utf-8")
    t = re.sub(r"[ \t]*<!--.*?-->", "", t, flags=re.S)
    t = re.sub(r"\n(?:[ \t]*\n)+", "\n", t)
    f.write_text(t, encoding="utf-8")

for f in sorted(carpeta.rglob("*.js")):
    t = f.read_text(encoding="utf-8")
    # /* ... */ que empieza y termina con la línea (el primer cierre tiene que estar al final)
    t = re.sub(r"^[ \t]*/\*(?:(?!\*/).)*\*/[ \t]*\n", "", t, flags=re.S | re.M)
    t = re.sub(r"^[ \t]*//.*\n", "", t, flags=re.M)
    t = re.sub(r"[ \t]+// .*REVISAR.*$", "", t, flags=re.M)
    f.write_text(t, encoding="utf-8")

resto = [str(f) for f in sorted(carpeta.rglob("*")) if f.suffix in (".html", ".js")
         and re.search(r"REVISAR|RIEGO OCULTO|Texto modelo", f.read_text(encoding="utf-8"))]
if resto:
    sys.exit("Quedaron comentarios internos en: " + ", ".join(resto))
print("Comentarios internos: ninguno en la copia que se publica")
