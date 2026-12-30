"""Guarda um mapa por hora para a linha do tempo do site (30/12/2026).

A primeira rodada de cada hora vai para passado/<AAAAMMDDHH>.json, igual ao que o site mostrou (sem recalcular), só sem o
registro técnico das leituras ("ana"). Fica o que tem até 4 dias; lista.json diz quais horas existem e quanto estava alagado.
A pasta passa de uma rodada para a outra pelo cache do GitHub; se o cache faltar, volta do que já está publicado no site.
Uso: python guardar_hora.py <agora.json> <pasta passado> [endereço do site]     Imprime "novo=sim" quando guardou uma hora.
"""
import json
import re
import sys
import urllib.request
from datetime import datetime, timedelta
from pathlib import Path

DIAS = 4
NOME = re.compile(r"\d{10}")


def recuperar(pasta, site):
    """Cache vazio: traz de volta as horas que o site ainda serve. Qualquer falha: segue com o que veio."""
    try:
        ler = lambda r: urllib.request.urlopen(f"{site}/dados/passado/{r}", timeout=20).read()
        for _, nome, _ in json.loads(ler("lista.json"))["horas"]:
            if NOME.fullmatch(nome):
                b = ler(nome + ".json")
                json.loads(b)
                (pasta / f"{nome}.json").write_bytes(b)
    except Exception as e:  # primeira vez (404), rede fora, resposta cortada
        print("sem horas publicadas para recuperar:", type(e).__name__, file=sys.stderr)


def main(agora, pasta, site=None):
    pasta = Path(pasta)
    pasta.mkdir(parents=True, exist_ok=True)
    if site and not any(pasta.glob("[0-9]*.json")):
        recuperar(pasta, site)
    d = json.loads(Path(agora).read_text())
    t = datetime.strptime(d["calculado"], "%Y-%m-%d %H:%M")
    arq, novo = pasta / f"{t:%Y%m%d%H}.json", False
    if not d.get("teste") and not arq.exists():
        d.pop("ana", None)
        arq.write_text(json.dumps(d, ensure_ascii=False, separators=(",", ":")))
        novo = True
    limite, horas = f"{t - timedelta(days=DIAS):%Y%m%d%H}", []
    for a in sorted(pasta.glob("*.json")):
        if a.name == "lista.json":
            continue
        try:
            x = json.loads(a.read_text())
            assert NOME.fullmatch(a.stem) and limite <= a.stem <= f"{t:%Y%m%d%H}"
            horas.append([x["calculado"], a.stem, x["ha"]["alagado"]])
        except (ValueError, KeyError, TypeError, AssertionError):
            a.unlink()  # velho ou estragado
    (pasta / "lista.json").write_text(json.dumps({"horas": horas}, separators=(",", ":")))
    print(f"novo={'sim' if novo else 'nao'}")
    print(f"{len(horas)} horas guardadas, {sum(a.stat().st_size for a in pasta.iterdir()) / 1e6:.1f} MB", file=sys.stderr)


if __name__ == "__main__":
    main(*sys.argv[1:4])
