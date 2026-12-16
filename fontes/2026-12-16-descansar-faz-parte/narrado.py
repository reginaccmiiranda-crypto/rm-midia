# Versão narrada (roda no sandbox Higgsfield): python3 narrado.py voz.mp3 trilha.mp3 saida.mp4
import sys,json,subprocess as sp,re
voz,tri,out=sys.argv[1:4]
sp.run(f"ffmpeg -y -loglevel error -i {voz} -af silenceremove=stop_periods=-1:stop_duration=0.32:stop_threshold=-42dB:stop_silence=0.28 -ar 48000 -ac 1 v.wav",shell=True,check=True)
from faster_whisper import WhisperModel
segs,_=WhisperModel("small",compute_type="int8").transcribe("v.wav",language="pt",word_timestamps=True)
W=[{"w":w.word.strip(),"s":round(w.start,3),"e":round(w.end,3)} for s in segs for w in s.words]
dur=float(sp.check_output("ffprobe -v error -show_entries format=duration -of csv=p=0 v.wav",shell=True))
anch=["eu","era","trabalhava","hoje","descansada","pausa","é","então","salva"];S=[];k=0
for a in anch:
  while re.sub(r"[^\wà-ú]","",W[k]["w"].lower())!=a: k+=1
  S.append(0 if not S else round(W[k]["s"]-.12,3)); k+=1
END=round(max(dur,W[-1]["e"])+1.3,2)
open("times.js","w").write(f"window.TIMES={json.dumps({'s':S,'end':END})};window.WORDS={json.dumps(W,ensure_ascii=False)};window.NOBEAT=1;")
print("dur",dur,"END",END,S," ".join(x["w"] for x in W))
sp.run(["python3","render.py","reel.html","n.mp4"],check=True)
sp.run(["python3","sfx.py","n.sfx.json",str(END),"n.f32","0"],check=True)
sp.run(f"""ffmpeg -y -loglevel error -i n.v.mp4 -i v.wav -i {tri} -f f32le -ar 48000 -ac 1 -i n.f32 -filter_complex "[1]asplit[v1][v2];[2]atrim=0:{END},volume=-20dB,afade=t=in:d=0.5,afade=t=out:st={END-1}:d=1[m];[m][v2]sidechaincompress=threshold=0.03:ratio=6:release=300[md];[3]volume=-8dB[fx];[v1][md][fx]amix=inputs=3:normalize=0,alimiter=limit=0.89[a]" -map 0:v -map "[a]" -c:v libx264 -preset slow -crf 25 -pix_fmt yuv420p -r 30 -c:a aac -ar 48000 -b:a 160k -shortest -movflags +faststart {out}""",shell=True,check=True)
print("ok")
