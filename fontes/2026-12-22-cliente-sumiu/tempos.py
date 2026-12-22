# python3 tempos.py [estimado|voz.wav]  -> times.js (TIMES + WORDS)
# "estimado": tempos sintéticos (versão sem narração). Com um .wav: alinhamento real via faster-whisper.
import sys, json, re, subprocess as sp
TXT = "Seu cliente sumiu e ninguém percebeu? Às vezes não é o preço. É o esquecimento. Um CRM simples resolve isso. Cada contato vira um card, com etapa, próximo passo e data de retorno. Todo dia, o sistema te mostra quem chamar. E nenhum orçamento fica parado. Quer um CRM do tamanho do seu negócio? Comenta CRM que eu te mando o link."
X = TXT.split(); n = lambda a: re.sub(r"\W", "", a.lower())
if sys.argv[1] == "estimado":
    W, t = [], .15
    for w in X:
        d = .14 + .045 * len(n(w)); W.append({"w": w, "s": round(t, 3), "e": round(t + d, 3)}); t += d + .03
        if w[-1] in ".?": t += .38
        elif w[-1] == ",": t += .16
    dur = W[-1]["e"]
else:
    from faster_whisper import WhisperModel
    segs, _ = WhisperModel("small", compute_type="int8").transcribe(sys.argv[1], language="pt", word_timestamps=True)
    R = [(w.word.strip(), round(w.start, 3), round(w.end, 3)) for s in segs for w in s.words]
    print(len(R), len(X), [(a[0], b) for a, b in zip(R, X) if n(a[0]) != n(b)]); assert len(R) == len(X)
    W = [{"w": b, "s": a[1], "e": a[2]} for a, b in zip(R, X)]
    dur = float(sp.check_output(f"ffprobe -v error -show_entries format=duration -of csv=p=0 {sys.argv[1]}", shell=True))
K, k = {}, 0
for key, a in [("sumiu", "sumiu"), ("as", "às"), ("preco", "preço"), ("esq", "esquecimento"), ("crm", "um"), ("simples", "simples"), ("card", "cada"), ("etapa", "etapa"), ("prox", "próximo"), ("data", "data"), ("todo", "todo"), ("quem", "quem"), ("orc", "e"), ("parado", "parado"), ("quer", "quer"), ("comenta", "comenta"), ("link", "link")]:
    while n(W[k]["w"]) != a: k += 1
    K[key] = round(W[k]["s"] - (.1 if key in ("as", "crm", "card", "todo", "quer") else 0), 3); k += 1
K["end"] = round(min(max(dur, W[-1]["e"]) + 1.2, 30), 2)
open("times.js", "w").write(f"window.TIMES={json.dumps(K)};window.WORDS={json.dumps(W, ensure_ascii=False)};"); print(dur, K)
