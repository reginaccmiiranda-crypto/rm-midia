# uso: mix.sh <com_voz:1|0> <trilha> <saida>
V=$1;M=$2;O=$3
if [ "$V" = 1 ]; then
ffmpeg -loglevel error -y -i silent.mp4 -i voz.wav -i "$M" -i sfx.wav -filter_complex "[1]aresample=48000,asplit=2[v1][v2];[2]aresample=48000,atrim=0:29.5,volume=-20dB,afade=t=in:d=0.5,afade=t=out:st=28.5:d=1[m];[m][v1]sidechaincompress=threshold=0.05:ratio=6:attack=20:release=300[md];[3]volume=-14dB[s];[v2][md][s]amix=3:normalize=0:duration=first,apad=whole_dur=29.5,alimiter=limit=0.89[a]" -map 0:v -map "[a]" -c:v libx264 -preset slow -crf 24 -pix_fmt yuv420p -r 30 -c:a aac -ar 48000 -b:a 160k -shortest -movflags +faststart "$O"
else
ffmpeg -loglevel error -y -i silent.mp4 -i "$M" -i sfx.wav -filter_complex "[1]aresample=48000,volume=-12dB,afade=t=in:d=0.5,afade=t=out:st=28.5:d=1[m];[2]volume=-10dB[s];[m][s]amix=2:normalize=0,apad=whole_dur=29.5,alimiter=limit=0.89[a]" -map 0:v -map "[a]" -c:v libx264 -preset slow -crf 24 -pix_fmt yuv420p -r 30 -c:a aac -ar 48000 -b:a 160k -shortest -movflags +faststart "$O"
fi
ffmpeg -i "$O" -af volumedetect -f null - 2>&1 | grep -E "max_volume|mean_volume"; ls -la "$O"
