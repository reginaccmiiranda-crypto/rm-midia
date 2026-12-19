# bash mix.sh saida.mp4 [voz.wav trilha.mp3]  (usa video.mp4, fx.f32 e mus.f32) — trilha em WAV mono
set -e; END=25.2; F="afade=t=in:d=0.5,afade=t=out:st=24.2:d=1"; RAW="-f f32le -ar 48000 -ac 1"
V="-c:v libx264 -preset slow -crf 23 -pix_fmt yuv420p -r 30 -c:a aac -ar 48000 -b:a 160k -t $END -movflags +faststart"
if [ -n "$2" ]; then ffmpeg -y -loglevel error -i video.mp4 -i $2 $RAW -i fx.f32 -i $3 -filter_complex "[1:a]apad,atrim=0:$END,loudnorm=I=-16:TP=-2,aresample=48000,aformat=channel_layouts=mono,asplit[v1][v2];[3:a]atrim=0:$END,loudnorm=I=-20:TP=-3,aresample=48000,aformat=channel_layouts=mono,volume=-3dB,$F[m];[m][v2]sidechaincompress=threshold=0.03:ratio=5:release=300[md];[2:a]aformat=channel_layouts=mono,volume=-9dB[fx];[v1][md][fx]amix=inputs=3:normalize=0,alimiter=limit=0.84:level=false[a]" -map 0:v -map "[a]" $V $1
else ffmpeg -y -loglevel error -i video.mp4 $RAW -i fx.f32 $RAW -i mus.f32 -filter_complex "[2:a]volume=-5dB,$F[m];[1:a]volume=-5dB[fx];[m][fx]amix=inputs=2:normalize=0,alimiter=limit=0.84:level=false[a]" -map 0:v -map "[a]" $V $1; fi
ffmpeg -hide_banner -i $1 -af volumedetect -vn -f null - 2>&1 | grep -E "mean_vol|max_vol"; ls -la $1
