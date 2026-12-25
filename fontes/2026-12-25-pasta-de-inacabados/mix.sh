# uso: mix.sh <duração> <trilha> <saida> [voz.wav]
set -e; E=$1;M=$2;O=$3;V=$4;F="afade=t=in:d=0.5,afade=t=out:st=$(python3 -c "print($E-1)"):d=1"
ENC="-map 0:v -map [a] -c:v libx264 -preset slow -crf 23 -pix_fmt yuv420p -r 30 -c:a aac -ar 48000 -b:a 160k -t $E -movflags +faststart"
if [ -n "$V" ]; then
ffmpeg -loglevel error -y -i silent.mp4 -i $V -i $M -i sfx.wav -filter_complex "[1]apad,atrim=0:$E,loudnorm=I=-16:TP=-2,aresample=48000,asplit[v1][v2];[2]aresample=48000,aformat=channel_layouts=mono,atrim=0:$E,loudnorm=I=-16:TP=-2,aresample=48000,volume=-12dB,$F[m];[m][v2]sidechaincompress=threshold=0.04:ratio=5:attack=20:release=350[md];[3]volume=-14dB[s];[v1][md][s]amix=3:normalize=0,alimiter=limit=0.84:level=false[a]" $ENC $O
else
ffmpeg -loglevel error -y -i silent.mp4 -i $M -i sfx.wav -filter_complex "[1]atrim=0:$E,volume=-8dB,$F[m];[2]volume=-9dB[s];[m][s]amix=2:normalize=0,volume=7dB,alimiter=limit=0.84:level=false[a]" $ENC $O
fi
ffmpeg -hide_banner -i $O -af volumedetect -vn -f null - 2>&1 | grep -E "max_vol|mean_vol"; ls -la $O
