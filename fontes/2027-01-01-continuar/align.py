import json,re
from faster_whisper import WhisperModel
txt=open('txt').read().split()
m=WhisperModel('small',compute_type='int8');seg,_=m.transcribe('voz.wav',language='pt',word_timestamps=True)
ws=[w for s in seg for w in s.words];print(len(ws),len(txt))
# map recognized times onto script words proportionally by index
W=[]
for i,t in enumerate(txt):
  j=min(len(ws)-1,round(i*(len(ws)-1)/max(1,len(txt)-1)))
  W.append([t,round(ws[j].start,2),round(ws[j].end,2)])
for i in range(1,len(W)):
  W[i][1]=max(W[i][1],W[i-1][1]+0.05);W[i][2]=max(W[i][2],W[i][1]+0.05)
json.dump(W,open('w.json','w'),ensure_ascii=False);print(W[-1])
