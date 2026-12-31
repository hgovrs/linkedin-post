#!/usr/bin/env python3
"""Campanha do Caramelingo no LinkedIn: dois carrosséis por dia, às 9h e às 19h de Brasília.

O conteúdo é escrito antes e mora em temporada-N.json; a execução online confere, desenha, revisa e agenda.
Todos os capítulos vão para o Zernio de uma vez, então nenhum post depende do cron do GitHub para sair na hora.

  python3 caramelingo/campanha.py plano      # só a chave do Zernio: sincroniza os posts e decide o que falta
  python3 caramelingo/campanha.py previa     # sem segredos: a fila com tudo, para ver a temporada sem publicar
  python3 caramelingo/campanha.py desenho    # sem segredos: desenha e audita o que está na fila
  python3 caramelingo/campanha.py revisao    # só o Copilot: revisão com os critérios do Impeccable
  python3 caramelingo/campanha.py agenda     # só a chave do Zernio: agenda os novos e atualiza os que mudaram

Uma temporada com "inicio": null está pausada. Código de saída 1 = precisa de atenção (o GitHub avisa por e-mail).
"""
import asyncio
import base64
import hashlib
import io
import json
import os
import pathlib
import re
import sys
from datetime import date, datetime, time, timedelta
from zoneinfo import ZoneInfo

import render

AQUI = pathlib.Path(__file__).resolve().parent
RAIZ = AQUI.parent
sys.path.insert(0, str(RAIZ))
ESTADO = AQUI / "estado.json"
FILA = RAIZ / ".work" / "caramelingo.json"
FUSO = ZoneInfo("America/Sao_Paulo")
HORA = {"manha": time(9, 0), "noite": time(19, 0)}
FOLGA_NOVO, FOLGA_ESTREIA, FOLGA_TROCA = timedelta(minutes=20), timedelta(minutes=30), timedelta(minutes=45)
MAX_RETENTATIVAS, REVISOES_JUNTAS, LIMITE_LEGENDA = 3, 8, 3000
CONTEXTO = ("caramelingo/PRODUCT.md", "caramelingo/DESIGN.md", ".github/skills/impeccable/reference/craft-floor.md",
            ".github/skills/impeccable/reference/critique-rubric.md")


def agora():
    return datetime.now(FUSO)


def le_estado():
    estado = json.loads(ESTADO.read_text()) if ESTADO.exists() else {}
    for chave in ("inicio", "aprovados", "recusados", "capitulos"):
        estado.setdefault(chave, {})
    return estado


def salva_estado(estado):
    ESTADO.write_text(json.dumps(estado, indent=2, ensure_ascii=False) + "\n")


def fila(dados=None):
    if dados is None:
        return json.loads(FILA.read_text())
    FILA.parent.mkdir(exist_ok=True)
    FILA.write_text(json.dumps(dados, indent=2, ensure_ascii=False) + "\n")
    return dados


def retira(motivos):
    """Tira da fila os capítulos com problema; os outros seguem, e a etapa "avisos" conta o que ficou para trás."""
    dados = fila()
    dados["itens"] = [i for i in dados["itens"] if i["id"] not in motivos]
    dados.setdefault("avisos", []).extend(f"{cid}: {m}" for cid, m in motivos.items())
    fila(dados)


def legenda(cap):
    return "\n\n".join(cap["legenda"])


# ---------- conteúdo ----------
def confere(temporada):
    """Regras de todo capítulo: chamar, mostrar o app, contar como foi feito, ensinar, dizer quem pode ajudar e pedir comentário."""
    problemas = []
    if len(temporada["capitulos"]) % 2:
        problemas.append("a temporada precisa de um número par de capítulos (manhã e noite)")
    for cap in temporada["capitulos"]:
        if cap.get("arquivado"):  # já publicado, no modelo antigo
            continue
        texto, paginas = legenda(cap), json.dumps(cap["paginas"], ensure_ascii=False)

        def falha(motivo):
            problemas.append(f"{cap['id']}: {motivo}")
        tipos, missao = [p["tipo"] for p in cap["paginas"]], cap["paginas"][-1]
        if tipos[0] != "chamada" or not {"tela", "bastidor", "procuro"} <= set(tipos) or not {"kit", "vocabulario"} & set(tipos):
            falha("o carrossel precisa abrir com a chamada, mostrar o app, contar como foi feito, ensinar e dizer quem pode ajudar")
        for trecho in ("acabei de publicar", "ajuda de vocês", "inglês", "espanhol", "já usa", "bug"):
            if trecho not in texto.lower():
                falha(f"a legenda precisa pedir ajuda a quem quer aprender (faltou “{trecho}”)")
        if tipos[-1] != "missao" or not all("[]" in missao.get(idioma, "") for idioma in ("en", "es")):
            falha("a última página precisa de uma frase para completar no comentário, em inglês e em espanhol")
        if texto.count(temporada["link"]) != 1:
            falha("a legenda precisa do link de download uma vez")
        if len(texto) > LIMITE_LEGENDA:
            falha(f"a legenda tem {len(texto)} caracteres (máximo {LIMITE_LEGENDA})")
        if "?" not in texto:
            falha("a legenda precisa de uma pergunta")
        if not 1 <= len(cap["legenda"][-1].split()) <= 3 or not all(p.startswith("#") for p in cap["legenda"][-1].split()):
            falha("a legenda termina com até três hashtags")
        gancho = "Hoje às 19h" if cap["turno"] == "manha" else "Amanhã às 9h"
        if cap["cap"] < cap["total"] and gancho not in texto:
            falha(f"a legenda precisa anunciar o próximo capítulo ({gancho}…)")
        if re.search(r"(?i)comente? sim|marque um amigo|curta se|garantid|fluente em \d", texto + paginas):
            falha("isca mecânica ou promessa que o app não faz")
    return problemas


def imagens(cap):
    """Telas e cenas que o capítulo usa, inclusive as figuras das opções e do vocabulário."""
    usadas = set()
    for p in cap["paginas"]:
        for a in p.get("arte", []):
            usadas |= {f"telas/{a['tela']}.webp"} if "tela" in a else {f"cenas/{a['cena']}.png"} if "cena" in a else set()
        usadas |= {f"cenas/{o['figura']}.png" for o in p.get("opcoes", []) + p.get("linhas", []) if isinstance(o, dict) and "figura" in o}
    return sorted(usadas)


def impressao(cap):
    """Digital do que vai ao ar: modelo, fontes, imagens usadas e o texto do capítulo."""
    arquivos = [AQUI / "render.py"] + [a for pasta in ("template", "assets/fontes", "assets/marca", "assets/selos")
                                       for a in sorted((AQUI / pasta).iterdir()) if a.is_file()]
    arquivos += [AQUI / "assets" / i for i in imagens(cap)]
    h = hashlib.sha256(json.dumps(cap, sort_keys=True, ensure_ascii=False).encode())
    for a in arquivos:
        h.update(a.relative_to(AQUI).as_posix().encode() + b"\0" + a.read_bytes())
    return h.hexdigest()[:16]


def chave_revisao(cap):
    """A aprovação vale para este conteúdo julgado por estes critérios; se um dos dois muda, precisa revisar de novo."""
    h = hashlib.sha256(impressao(cap).encode())
    for nome in ("caramelingo/revisor.md",) + CONTEXTO:
        h.update((RAIZ / nome).read_bytes())
    return h.hexdigest()[:16]


# ---------- plano ----------
def quando(cap, inicio):
    return datetime.combine(date.fromisoformat(inicio) + timedelta(days=cap["dia"] - 1), HORA[cap["turno"]], FUSO)


def comeco(temporada, estado, t):
    """Dia do capítulo 1. Ligada depois das 9h, a história estreia na hora, se couber antes das 19h; senão, no dia seguinte."""
    n = str(temporada["n"])
    if n not in estado["inicio"]:
        dia = date.fromisoformat(temporada["inicio"])
        while datetime.combine(dia, HORA["noite"], FUSO) - t < FOLGA_ESTREIA:
            dia += timedelta(days=1)
        estado["inicio"][n] = dia.isoformat()
    return estado["inicio"][n]


def link_do_post(post):
    return next((p["platformPostUrl"] for p in post.get("platforms", []) if p.get("platformPostUrl")), None)


def sincroniza(estado, zernio, avisos):
    """O Zernio é a fonte da verdade: post movido, apagado, publicado ou com falha lá é refletido aqui."""
    for cid, e in estado["capitulos"].items():
        if e["situacao"] != "agendado":
            continue
        posts = zernio.find_post(e["externo"])
        if not posts:
            e["situacao"] = "cancelado"
            continue
        post = posts[0]
        if post.get("scheduledFor"):
            e["quando"] = datetime.fromisoformat(post["scheduledFor"].replace("Z", "+00:00")).astimezone(FUSO).isoformat()
        situacao = post.get("status")
        if situacao == "published":
            e.update(situacao="publicado", url=link_do_post(post))
        elif situacao == "cancelled":
            e["situacao"] = "cancelado"
        elif situacao in ("failed", "partial"):
            e["retentativas"] = e.get("retentativas", 0) + 1
            if e["retentativas"] > MAX_RETENTATIVAS:
                e["situacao"] = "falhou"
                avisos.append(f"{cid} não foi aceito pelo LinkedIn depois de {MAX_RETENTATIVAS} novas tentativas")
            else:
                zernio.retry(post["_id"])
                print(f"{cid} falhou no LinkedIn; nova tentativa {e['retentativas']}/{MAX_RETENTATIVAS} pedida")


def planeja(temporadas, estado, t, avisos):
    """O que falta agendar ou atualizar agora."""
    itens = []
    for temporada in temporadas:
        if not temporada.get("inicio"):
            print(f"temporada {temporada['n']} pausada (sem data de início)")
            continue
        inicio = comeco(temporada, estado, t)
        for cap in temporada["capitulos"]:
            if cap.get("arquivado"):
                continue
            e, hora = estado["capitulos"].get(cap["id"]), quando(cap, inicio)
            recusado = estado["recusados"].get(cap["id"]) == chave_revisao(cap)  # espera uma correção no repositório
            if e is None:
                estreia = cap["cap"] == 1 and quando(temporada["capitulos"][1], inicio) - t >= FOLGA_ESTREIA
                if hora - t < FOLGA_NOVO and not estreia:
                    estado["capitulos"][cap["id"]] = {"situacao": "perdido", "quando": hora.isoformat()}
                    avisos.append(f"{cap['id']} perdeu o horário de {hora:%d/%m às %Hh} e ficou de fora")
                elif not recusado:
                    itens.append({"id": cap["id"], "acao": "agendar", "quando": max(hora, t).isoformat()})
            elif (e["situacao"] == "agendado" and datetime.fromisoformat(e["quando"]) - t > FOLGA_TROCA
                  and impressao(cap) != e["conteudo"] and not recusado):
                itens.append({"id": cap["id"], "acao": "atualizar", "quando": e["quando"]})
        fim = quando(temporada["capitulos"][-1], inicio)
        tem_proxima = any(x["n"] > temporada["n"] and x.get("inicio") for x in temporadas)
        if fim - t < timedelta(days=2) and not tem_proxima and not estado.get("fim_avisado", 0) >= temporada["n"]:
            estado["fim_avisado"] = temporada["n"]
            avisos.append(f"a temporada {temporada['n']} termina em {fim:%d/%m}; sem uma temporada {temporada['n'] + 1}, o perfil fica em silêncio")
    return itens


def confere_tudo(temporadas):
    problemas = [p for t in temporadas for p in confere(t)]
    if problemas:
        sys.exit("Conteúdo com problema:\n- " + "\n- ".join(problemas))


def plano():
    import zernio

    temporadas, estado, avisos = render.temporadas(), le_estado(), []
    confere_tudo(temporadas)
    sincroniza(estado, zernio, avisos)
    itens = planeja(temporadas, estado, agora(), avisos)
    salva_estado(estado)
    print(json.dumps(fila({"itens": itens, "avisos": avisos}), indent=2, ensure_ascii=False))
    if os.environ.get("GITHUB_OUTPUT"):
        with open(os.environ["GITHUB_OUTPUT"], "a") as saida:
            saida.write(f"trabalho={'sim' if itens else 'nao'}\n")


def previa():
    temporadas = render.temporadas()
    confere_tudo(temporadas)
    fila({"itens": [{"id": cid, "acao": "previa"} for cid in render.capitulos()]})


# ---------- desenho ----------
def da_fila():
    todos = render.capitulos()
    return [todos[i["id"]] for i in fila()["itens"]]


def desenho():
    motivos = {}
    for r in render.renderiza(da_fila()):
        print(json.dumps(r, ensure_ascii=False))
        if r["problemas"]:
            motivos[r["id"]] = "layout: " + "; ".join(r["problemas"])
    retira(motivos)


# ---------- revisão ----------
def folha(cap):
    """As páginas desenhadas em uma imagem só, na ordem de leitura (o modelo recebe uma imagem por mensagem)."""
    from PIL import Image

    paginas = sorted((render.DIST / cap["id"]).glob("pagina-*.jpg"))
    if len(paginas) != len(cap["paginas"]):
        raise RuntimeError(f"{cap['id']}: desenhe o capítulo antes de revisar")
    w, h, vao = 648, 810, 12
    imagem = Image.new("RGB", (3 * w + 2 * vao, ((len(paginas) + 2) // 3) * (h + vao) - vao), (120, 120, 120))
    for i, p in enumerate(paginas):
        imagem.paste(Image.open(p).resize((w, h), Image.LANCZOS), ((i % 3) * (w + vao), (i // 3) * (h + vao)))
    buf = io.BytesIO()
    imagem.save(buf, "JPEG", quality=90)
    return buf.getvalue(), json.loads((render.DIST / cap["id"] / "paginas.json").read_text())


async def revisa(cap):
    import writer

    imagem, textos = folha(cap)
    anexo = [{"type": "blob", "data": base64.b64encode(imagem).decode(), "mimeType": "image/jpeg", "displayName": "paginas.jpg"}]
    pedido = json.dumps({"capitulo": f"{cap['cap']} de {cap['total']}", "sai": "9h" if cap["turno"] == "manha" else "19h",
                         "paginas": textos, "legenda": legenda(cap),
                         "fatos_confirmados_deste_capitulo": {
                             "uso": "conferidos no app pelo autor; valem como os de 'Fatos que podem ser afirmados'",
                             "itens": cap.get("fatos", [])},
                         "imagem": f"paginas.jpg: {len(textos)} páginas, da esquerda para a direita, três por linha"}, ensure_ascii=False)
    sistema = "\n\n".join([(AQUI / "revisor.md").read_text()] + [f"### {n}\n\n{(RAIZ / n).read_text()}" for n in CONTEXTO])
    for _ in range(2):
        async with writer.Session(system=sistema) as s:
            bruto = await s.ask(pedido, attachments=anexo)
        try:
            veredito = writer.review_verdict(bruto)
        except ValueError:
            continue

        def linha(p):
            return f"{p['where']}: {p['issue']} Correção: {p['fix']}"
        achados = veredito.get("problems", [])
        return {"modelo": s.config, "problemas": [linha(p) for p in achados if not writer.is_advice(p)],
                "conselhos": [linha(p) for p in achados if writer.is_advice(p)]}
    raise RuntimeError("a revisão não devolveu um veredito válido")


async def revisa_todos(caps):
    vez = asyncio.Semaphore(REVISOES_JUNTAS)

    async def uma(cap):
        async with vez:
            return await revisa(cap)
    return await asyncio.gather(*(uma(c) for c in caps), return_exceptions=True)


def revisao():
    """Aprova ou recusa por conteúdo: com o mesmo texto, modelo e critérios, um capítulo não é revisado duas vezes."""
    estado = le_estado()
    caps = [c for c in da_fila() if estado["aprovados"].get(c["id"]) != chave_revisao(c)]
    print(f"{len(da_fila()) - len(caps)} já aprovados, {len(caps)} para revisar", flush=True)
    relatorio, motivos = {}, {}
    for cap, r in zip(caps, asyncio.run(revisa_todos(caps))):
        if isinstance(r, Exception):
            motivos[cap["id"]] = f"sem veredito da revisão ({r})"
            continue
        relatorio[cap["id"]] = r
        for conselho in r["conselhos"]:
            print(f"::warning title=Conselho para o modelo ({cap['id']})::{conselho}")
        if not r["problemas"]:
            estado["aprovados"][cap["id"]] = chave_revisao(cap)
            print(f"{cap['id']} aprovado ({r['modelo']})")
            continue
        motivos[cap["id"]] = "revisão: " + " | ".join(r["problemas"])
        estado["recusados"][cap["id"]] = chave_revisao(cap)  # se já havia uma versão aprovada, ela continua agendada
    salva_estado(estado)
    (FILA.parent / "caramelingo-revisao.json").write_text(json.dumps(relatorio, indent=2, ensure_ascii=False) + "\n")
    retira(motivos)


# ---------- agenda ----------
def publica(zernio, cap, item, conta):
    """Cria o post do capítulo ou troca o conteúdo do que já está agendado. Nunca cria dois para o mesmo capítulo."""
    externo = f"caramelingo-{cap['id']}"
    existe = next(iter(zernio.find_post(externo)), None)
    if existe and existe.get("status") != "scheduled":
        return existe, externo  # já saiu ou está saindo: a próxima sincronização registra
    midia = {"type": "document", "title": cap["documento"], "url": zernio.upload(render.arquivo_pdf(cap))}
    corpo = {"content": legenda(cap), "mediaItems": [midia],
             "platforms": [{"platform": "linkedin", "accountId": conta, "platformSpecificData": {"documentTitle": cap["documento"]}}]}
    zernio.check(corpo)
    if existe:
        r = zernio.api("PUT", f"/posts/{existe['_id']}", corpo)
    else:
        hora = datetime.fromisoformat(item["quando"])
        corpo.update(scheduledFor=f"{hora:%Y-%m-%d %H:%M}", timezone=str(FUSO), externalId=externo)  # hora passada: sai já
        r = zernio.api("POST", "/posts", corpo, headers={"Idempotency-Key": f"{externo}-{item['quando']}"})
    return r.get("post", r), externo


def agenda():
    import zernio

    estado, itens, todos, motivos = le_estado(), fila()["itens"], render.capitulos(), {}
    conta = zernio.account_id() if itens else None
    for item in itens:
        cap = todos[item["id"]]
        if estado["aprovados"].get(cap["id"]) != chave_revisao(cap):
            motivos[cap["id"]] = "sem aprovação para o conteúdo atual"
            continue
        try:
            post, externo = publica(zernio, cap, item, conta)
        except (zernio.ZernioError, OSError) as erro:
            motivos[cap["id"]] = f"o Zernio não aceitou ({erro})"
            continue
        saiu = post.get("status") == "published"
        estado["capitulos"][cap["id"]] = {"situacao": "publicado" if saiu else "agendado", "quando": item["quando"], "externo": externo,
                                          "post_id": post.get("_id"), "conteudo": impressao(cap)}
        if saiu:
            estado["capitulos"][cap["id"]]["url"] = link_do_post(post)
        salva_estado(estado)
        print(f"{cap['id']} " + (f"publicado: {link_do_post(post)}" if saiu else f"agendado para {item['quando'][:16]}"), flush=True)
    retira(motivos)


def avisos():
    """Última etapa: falha a execução quando algo precisa do autor, depois de todo o resto ter seguido."""
    pendentes = fila().get("avisos", [])
    if pendentes:
        sys.exit("Precisa de atenção:\n- " + "\n- ".join(pendentes))


FASES = {f.__name__: f for f in (plano, previa, desenho, revisao, agenda, avisos)}

if __name__ == "__main__":
    if len(sys.argv) != 2 or sys.argv[1] not in FASES:
        sys.exit(__doc__)
    try:
        FASES[sys.argv[1]]()
    except Exception as erro:
        if type(erro).__name__ == "ZernioError":
            sys.exit(f"Zernio: {erro}")
        raise
