# Versão narrada (sandbox Higgsfield): python3 narrado.py voz.mp3 -> v.wav + times.js
import sys,json,subprocess as sp,re
sp.run(f"ffmpeg -y -loglevel error -i {sys.argv[1]} -af silenceremove=stop_periods=-1:stop_duration=0.32:stop_threshold=-42dB:stop_silence=0.28 -ar 48000 -ac 1 v.wav",shell=True,check=True)
from faster_whisper import WhisperModel
TXT="A palavra mais difícil que eu aprendi na tecnologia não foi em inglês. Foi: não. Eu dizia sim pra tudo: mais uma tela, mais um prazo impossível. E entregava tudo pela metade. Hoje, antes do sim, eu pergunto: cabe no prazo? Resolve o problema? Eu consigo fazer bem? Se a resposta é não, eu falo e ofereço outro caminho. Salva pra lembrar disso."
segs,_=WhisperModel("small",compute_type="int8").transcribe("v.wav",language="pt",word_timestamps=True)
R=[(w.word.strip(),round(w.start,3),round(w.end,3)) for s in segs for w in s.words]
X=TXT.split(); n=lambda a:re.sub(r"\W","",a.lower())
print(len(R),len(X),[(a[0],b) for a,b in zip(R,X) if n(a[0])!=n(b)]); assert len(R)==len(X)
W=[{"w":b,"s":a[1],"e":a[2]} for a,b in zip(R,X)]
dur=float(sp.check_output("ffprobe -v error -show_entries format=duration -of csv=p=0 v.wav",shell=True))
K={};k=0
for key,a in [("ing","inglês"),("nao","foi"),("naoW","não"),("eu","eu"),("sim","sim"),("mais","mais"),("prazo","mais"),("metade","e"),("metW","metade"),("hoje","hoje"),("sim2","sim"),("q1","cabe"),("q2","resolve"),("q3","eu"),("se","se"),("nao2","não"),("outro","outro"),("salva","salva")]:
  while n(W[k]["w"])!=a:k+=1
  K[key]=round(W[k]["s"]-(.1 if key in("nao","eu","metade","hoje","se","salva") else 0),3);k+=1
K["end"]=round(min(max(dur,W[-1]["e"])+1.2,30),2)
open("times.js","w").write(f"window.TIMES={json.dumps(K)};window.WORDS={json.dumps(W,ensure_ascii=False)};");print(dur,open("times.js").read())
