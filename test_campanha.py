import copy
import json
import pathlib
import sys
import tempfile
import unittest
from datetime import datetime
from unittest.mock import Mock, patch

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent / "caramelingo"))
import campanha
import render


def em(texto):
    return datetime.fromisoformat(texto).replace(tzinfo=campanha.FUSO)


class CampanhaTests(unittest.TestCase):
    def setUp(self):
        self.temporada = render.temporadas()[0]
        self.temporada["inicio"] = "2027-01-04"
        modelo = self.temporada["capitulos"][2]  # a temporada de teste não tem capítulos arquivados
        self.temporada["capitulos"] = [{**copy.deepcopy(modelo if c.get("arquivado") else c), **{k: c[k] for k in ("id", "cap", "dia", "turno", "total")}}
                                       for c in self.temporada["capitulos"]]
        self.estado = {"inicio": {}, "aprovados": {}, "recusados": {}, "capitulos": {}}
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        for nome, arquivo in (("ESTADO", "estado.json"), ("FILA", "fila.json")):
            p = patch.object(campanha, nome, pathlib.Path(tmp.name) / arquivo)
            p.start()
            self.addCleanup(p.stop)

    def planeja(self, t, avisos=None):
        return campanha.planeja([self.temporada], self.estado, em(t), [] if avisos is None else avisos)

    def agendado(self, cap, quando="2027-01-04T09:00:00-03:00", **extra):
        self.estado["capitulos"][cap["id"]] = {"situacao": "agendado", "quando": quando, "externo": f"caramelingo-{cap['id']}",
                                               "conteudo": campanha.impressao(cap), **extra}

    # ---------- conteúdo ----------
    def test_temporada_no_repositorio_cumpre_as_regras(self):
        for t in render.temporadas():
            self.assertEqual(campanha.confere(t), [])

    def test_regras_pegam_legenda_que_nao_leva_a_testar_nem_comentar(self):
        for troca, motivo in ((("https://links.caramelingo.com.br/links", ""), "link de download"), (("?", "."), "pergunta"),
                              (("Hoje às 19h", "Em breve"), "próximo capítulo")):
            t = copy.deepcopy(self.temporada)
            t["capitulos"][0]["legenda"] = [p.replace(*troca) for p in t["capitulos"][0]["legenda"]]
            self.assertTrue(any(motivo in p for p in campanha.confere(t)), motivo)

    def test_regras_pegam_carrossel_que_nao_ensina_ou_nao_pede_comentario(self):
        t = copy.deepcopy(self.temporada)
        t["capitulos"][0]["paginas"] = [p for p in t["capitulos"][0]["paginas"] if p["tipo"] != "bastidor"]
        t["capitulos"][1]["paginas"][-1].pop("es")
        problemas = campanha.confere(t)
        self.assertTrue(any("s1-01" in p and "ensinar" in p for p in problemas))
        t = copy.deepcopy(self.temporada)
        t["capitulos"][0]["legenda"] = [p.replace("ajuda de vocês", "atenção") for p in t["capitulos"][0]["legenda"]]
        self.assertTrue(any("s1-01" in p and "ajuda de vocês" in p for p in campanha.confere(t)))
        self.assertTrue(any("s1-02" in p and "comentário" in p for p in problemas))

    def test_capitulo_arquivado_nao_volta_para_a_fila(self):
        self.temporada["capitulos"][0]["arquivado"] = True
        self.assertNotIn("s1-01", [i["id"] for i in self.planeja("2027-01-03T12:00")])
        self.assertNotIn("s1-01", render.capitulos())

    # ---------- horários ----------
    def test_dois_posts_por_dia_na_ordem_da_historia(self):
        itens = self.planeja("2027-01-03T12:00")
        self.assertEqual([i["quando"][:16] for i in itens[:3]], ["2027-01-04T09:00", "2027-01-04T19:00", "2027-01-05T09:00"])
        self.assertEqual((len(itens), itens[-1]["quando"][:16]), (14, "2027-01-10T19:00"))

    def test_ligada_depois_das_9h_estreia_na_hora_e_segue_as_19h_sem_pular_capitulos(self):
        for ligada, primeiro, segundo in (("2027-01-04T17:45", "2027-01-04T17:45", "2027-01-04T19:00"),
                                          ("2027-01-06T08:50", "2027-01-06T09:00", "2027-01-06T19:00"),
                                          ("2027-01-06T18:45", "2027-01-07T09:00", "2027-01-07T19:00")):
            self.estado["inicio"].clear()
            itens = self.planeja(ligada)
            self.assertEqual((len(itens), itens[0]["quando"][:16], itens[1]["quando"][:16]), (14, primeiro, segundo))

    def test_capitulo_que_perdeu_o_horario_avisa_uma_vez(self):
        self.planeja("2027-01-03T12:00")
        avisos = []
        self.assertNotIn("s1-02", [i["id"] for i in self.planeja("2027-01-04T19:30", avisos)])
        self.assertIn("s1-02 perdeu o horário", avisos[1])
        depois = []
        self.planeja("2027-01-04T19:40", depois)
        self.assertEqual(depois, [])

    def test_temporada_pausada_nao_agenda_nada(self):
        self.temporada["inicio"] = None
        self.assertEqual(self.planeja("2027-01-03T12:00"), [])

    def test_fim_da_temporada_avisa_uma_vez(self):
        for cap in self.temporada["capitulos"]:
            self.agendado(cap, "2027-01-10T19:00:00-03:00")
        self.estado["inicio"]["1"] = "2027-01-04"
        avisos = []
        self.planeja("2027-01-09T09:00", avisos)
        self.planeja("2027-01-09T12:00", avisos)
        self.assertEqual(len(avisos), 1)
        self.assertIn("termina em 10/01", avisos[0])

    # ---------- mudanças e aprovação ----------
    def test_texto_alterado_atualiza_o_post_ate_perto_da_hora(self):
        cap = self.temporada["capitulos"][0]
        self.estado["inicio"]["1"] = "2027-01-04"
        self.agendado(cap)
        ids = lambda t: [i["id"] for i in self.planeja(t) if i["acao"] == "atualizar"]
        self.assertEqual(ids("2027-01-03T12:00"), [])
        cap["legenda"][0] += " Mudou."
        self.assertEqual(ids("2027-01-03T12:00"), ["s1-01"])
        self.assertEqual(ids("2027-01-04T08:30"), [])
        self.estado["recusados"]["s1-01"] = campanha.chave_revisao(cap)
        self.assertEqual(ids("2027-01-03T12:00"), [])

    def agenda(self, zernio, aprovado):
        cap = render.capitulos()["s1-05"]
        campanha.fila({"itens": [{"id": "s1-05", "acao": "agendar", "quando": "2027-01-04T09:00:00-03:00"}]})
        campanha.salva_estado({"aprovados": {"s1-05": campanha.chave_revisao(cap)} if aprovado else {}})
        zernio.ZernioError = RuntimeError
        with patch.dict(sys.modules, {"zernio": zernio}):
            campanha.agenda()

    def test_sem_aprovacao_nada_chega_ao_zernio_e_a_execucao_falha_no_fim(self):
        zernio = Mock()
        self.agenda(zernio, aprovado=False)
        zernio.upload.assert_not_called()
        zernio.api.assert_not_called()
        with self.assertRaisesRegex(SystemExit, "s1-05: sem aprovação"):
            campanha.avisos()

    def test_capitulo_recusado_sai_da_fila_e_os_outros_seguem(self):
        campanha.fila({"itens": [{"id": "s1-03", "acao": "agendar"}, {"id": "s1-04", "acao": "agendar"}]})
        vereditos = [{"modelo": "m", "problemas": ["página 1: ilegível"], "conselhos": []}, {"modelo": "m", "problemas": [], "conselhos": []}]
        with patch.object(campanha, "revisa", side_effect=vereditos), patch("builtins.print"):
            campanha.revisao()
        self.assertEqual([i["id"] for i in campanha.fila()["itens"]], ["s1-04"])
        self.assertEqual(list(campanha.le_estado()["aprovados"]), ["s1-04"])
        with self.assertRaisesRegex(SystemExit, "ilegível"):
            campanha.avisos()

    def test_capitulo_recusado_espera_correcao_e_avisa_se_perder_o_horario(self):
        cap, avisos = self.temporada["capitulos"][0], []
        self.estado["recusados"]["s1-01"] = campanha.chave_revisao(cap)
        self.assertNotIn("s1-01", [i["id"] for i in self.planeja("2027-01-03T12:00", avisos)])
        self.assertEqual(avisos, [])
        self.planeja("2027-01-04T19:30", avisos)
        self.assertIn("s1-01 perdeu o horário", avisos[0])
        self.estado["capitulos"].clear()
        cap["legenda"][0] += " Corrigida."
        self.assertIn("s1-01", [i["id"] for i in self.planeja("2027-01-03T12:00")])

    def test_agenda_um_documento_no_horario_de_brasilia(self):
        zernio = Mock()
        zernio.find_post.return_value, zernio.upload.return_value = [], "https://midia/x.pdf"
        zernio.api.return_value = {"post": {"_id": "p1"}}
        self.agenda(zernio, aprovado=True)
        metodo, rota, corpo = zernio.api.call_args.args
        self.assertEqual((metodo, rota, corpo["scheduledFor"], corpo["timezone"]), ("POST", "/posts", "2027-01-04 09:00", "America/Sao_Paulo"))
        self.assertEqual((corpo["mediaItems"][0]["type"], corpo["externalId"]), ("document", "caramelingo-s1-05"))
        self.assertEqual(campanha.le_estado()["capitulos"]["s1-05"]["post_id"], "p1")

    def test_post_que_sai_na_hora_fica_registrado_como_publicado(self):
        zernio = Mock()
        zernio.find_post.return_value, zernio.upload.return_value = [], "https://midia/x.pdf"
        zernio.api.return_value = {"post": {"_id": "p1", "status": "published", "platforms": [{"platformPostUrl": "https://linkedin/x"}]}}
        self.agenda(zernio, aprovado=True)
        salvo = campanha.le_estado()["capitulos"]["s1-05"]
        self.assertEqual((salvo["situacao"], salvo["url"]), ("publicado", "https://linkedin/x"))

    def test_post_que_ja_existe_e_atualizado_e_nunca_duplicado(self):
        zernio = Mock()
        zernio.find_post.return_value, zernio.upload.return_value = [{"_id": "p1", "status": "scheduled"}], "https://midia/x.pdf"
        zernio.api.return_value = {"post": {"_id": "p1"}}
        self.agenda(zernio, aprovado=True)
        self.assertEqual([c.args[0] for c in zernio.api.call_args_list], ["PUT"])
        zernio.find_post.return_value = [{"_id": "p1", "status": "published"}]
        zernio.api.reset_mock()
        self.agenda(zernio, aprovado=True)
        zernio.api.assert_not_called()

    # ---------- sincronização ----------
    def test_falha_no_linkedin_tenta_de_novo_e_depois_avisa(self):
        self.agendado(self.temporada["capitulos"][0])
        zernio, avisos = Mock(), []
        zernio.find_post.return_value = [{"_id": "p1", "status": "failed"}]
        with patch("builtins.print"):
            for _ in range(campanha.MAX_RETENTATIVAS):
                campanha.sincroniza(self.estado, zernio, avisos)
            self.assertEqual((zernio.retry.call_count, avisos), (3, []))
            campanha.sincroniza(self.estado, zernio, avisos)
        self.assertEqual((zernio.retry.call_count, len(avisos)), (3, 1))
        self.assertEqual(self.estado["capitulos"]["s1-01"]["situacao"], "falhou")

    def test_post_apagado_no_zernio_nao_volta(self):
        self.agendado(self.temporada["capitulos"][0])
        self.estado["inicio"]["1"] = "2027-01-04"
        zernio = Mock()
        zernio.find_post.return_value = []
        campanha.sincroniza(self.estado, zernio, [])
        self.assertNotIn("s1-01", [i["id"] for i in self.planeja("2027-01-03T12:00")])


if __name__ == "__main__":
    unittest.main()
