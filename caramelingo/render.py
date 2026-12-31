#!/usr/bin/env python3
"""Desenha os capítulos da campanha do Caramelingo: PDF para o LinkedIn e um JPG por página.

  python3 caramelingo/render.py              # todos os capítulos
  python3 caramelingo/render.py s1-01 s1-02  # só estes

Cada página vira uma imagem de 2160×2700 dentro do PDF, com o texto pesquisável por baixo (leitor de
tela e busca) e o link de download clicável na última. O desenho falha se o layout tiver problema.
"""
import io
import json
import pathlib
import re
import sys

AQUI = pathlib.Path(__file__).resolve().parent
DIST = AQUI / "dist"
W, H = 1080, 1350


def limpo(texto):
    """Texto visível de um título: sem quebras de linha nem marcação."""
    return re.sub(r"[*]", "", texto).replace("[]", "…").replace("|", " ").strip()


def temporadas():
    """As temporadas do repositório. Capítulo ímpar sai de manhã e par sai à noite, dois por dia."""
    todas = []
    for arquivo in sorted(AQUI.glob("temporada-*.json")):
        t = json.loads(arquivo.read_text())
        t["n"] = int(arquivo.stem.split("-")[1])
        for i, c in enumerate(t["capitulos"], 1):
            capa = limpo(c["documento"] if "documento" in c else c["paginas"][0]["titulo"]).rstrip(".")
            c.update(id=f"s{t['n']}-{i:02d}", cap=i, total=len(t["capitulos"]), dia=(i + 1) // 2, link=t["link"],
                     turno="manha" if i % 2 else "noite", endereco=t["link"].removeprefix("https://"),
                     documento=f"Capítulo {i}: {capa}")
        todas.append(t)
    return todas


def capitulos():
    """Capítulos que ainda podem ser desenhados; os arquivados já saíram, no modelo antigo."""
    return {c["id"]: c for t in temporadas() for c in t["capitulos"] if not c.get("arquivado")}


def arquivo_pdf(cap):
    return DIST / cap["id"] / f"caramelingo-{cap['id']}.pdf"


def pdf(paginas, textos, cap):
    import pymupdf

    doc = pymupdf.open()
    for jpg, texto in zip(paginas, textos):
        pg = doc.new_page(width=W * 0.75, height=H * 0.75)
        pg.insert_image(pg.rect, stream=jpg)
        texto = texto.translate(str.maketrans("“”‘’", "\"\"''"))  # a fonte padrão do PDF não tem aspas curvas
        pg.insert_textbox(pymupdf.Rect(40, 40, W * 0.75 - 40, H * 0.75 - 40), texto, fontsize=14, render_mode=3)
    doc[-1].insert_link({"kind": pymupdf.LINK_URI, "from": doc[-1].rect, "uri": cap["link"]})
    doc.set_metadata({"title": cap["documento"], "author": "Caramelingo", "subject": cap["link"]})
    doc.save(arquivo_pdf(cap), garbage=3, deflate=True)
    doc.close()


def renderiza(caps):
    """Desenha os capítulos e devolve um relatório por capítulo, com os problemas de layout encontrados."""
    from PIL import Image
    from playwright.sync_api import sync_playwright

    feitos = []
    with sync_playwright() as p:
        nav = p.chromium.launch(channel="chrome")
        pagina = nav.new_page(viewport={"width": W, "height": H}, device_scale_factor=2)
        for cap in caps:
            pagina.goto((AQUI / "template" / "index.html").as_uri())
            n = pagina.evaluate("cap => CARROSSEL.monta(cap)", cap)
            problemas = pagina.evaluate("() => CARROSSEL.audita()")
            pasta = DIST / cap["id"]
            pasta.mkdir(parents=True, exist_ok=True)
            for velho in pasta.glob("*"):
                velho.unlink()
            jpgs, textos = [], pagina.evaluate("() => CARROSSEL.texto()")
            for i in range(n):
                im = Image.open(io.BytesIO(pagina.locator(".pagina").nth(i).screenshot())).convert("RGB")
                buf = io.BytesIO()
                im.save(buf, "JPEG", quality=90, subsampling=0)
                jpgs.append(buf.getvalue())
                im.resize((W, H), Image.LANCZOS).save(pasta / f"pagina-{i + 1}.jpg", quality=92, subsampling=0)
            pdf(jpgs, textos, cap)
            (pasta / "legenda.txt").write_text("\n\n".join(cap["legenda"]) + "\n")
            (pasta / "paginas.json").write_text(json.dumps(textos, indent=2, ensure_ascii=False) + "\n")
            feitos.append({"id": cap["id"], "paginas": n, "mb": round(arquivo_pdf(cap).stat().st_size / 1e6, 2),
                           "problemas": problemas})
        nav.close()
    return feitos


def main(argv):
    todos = capitulos()
    feitos = renderiza([todos[i] for i in (argv or todos)])
    for f in feitos:
        print(json.dumps(f, ensure_ascii=False))
    return 1 if any(f["problemas"] for f in feitos) else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
