# bash mix.sh saida.mp4 trilha [voz.wav]   (usa n.v.mp4 e n.sfx.json do render.py)
set -e; END=$(ffprobe -v error -show_entries format=duration -of csv=p=0 n.v.mp4); python3 sfx.py n.sfx.json $END n.f32 0
F="afade=t=in:d=0.5,afade=t=out:st=$(python3 -c "print($END-1)"):d=1"
if [ -n "$3" ]; then IN="-i $3"; G="[1:a]apad,atrim=0:$END,loudnorm=I=-16:TP=-2,aresample=48000,asplit[v1][v2];[3:a]atrim=0:$END,volume=-14dB,$F[m];[m][v2]sidechaincompress=threshold=0.03:ratio=5:release=300[md];[2:a]volume=-5dB[fx];[v1][md][fx]amix=inputs=3:normalize=0"
 ffmpeg -y -loglevel error -i n.v.mp4 -i $3 -f f32le -ar 48000 -ac 1 -i n.f32 -i $2 -filter_complex "$G,alimiter=limit=0.84:level=false[a]" -map 0:v -map "[a]" -c:v libx264 -preset slow -crf 24 -pix_fmt yuv420p -r 30 -c:a aac -ar 48000 -b:a 160k -t $END -movflags +faststart $1
else ffmpeg -y -loglevel error -i n.v.mp4 -f f32le -ar 48000 -ac 1 -i n.f32 -f f32le -ar 48000 -ac 1 -i $2 -filter_complex "[2:a]atrim=0:$END,volume=-8dB,$F[m];[m][1:a]amix=inputs=2:normalize=0,alimiter=limit=0.84:level=false[a]" -map 0:v -map "[a]" -c:v libx264 -preset slow -crf 24 -pix_fmt yuv420p -r 30 -c:a aac -ar 48000 -b:a 160k -t $END -movflags +faststart $1; fi
ffmpeg -hide_banner -i $1 -af volumedetect -vn -f null - 2>&1 | grep -E "mean_vol|max_vol"; ls -la $1
