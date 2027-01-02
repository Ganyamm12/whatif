#!/bin/bash
# Check a finished 4K Short and pack it: finish_short.sh <name> <work dir>
N=$1; W=$2; D=Channel/shorts/new; V=$D/$N-4k60.mp4; H=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $V | awk '{print int($1/2)}')
ffprobe -v error -select_streams v -show_entries stream=width,height,r_frame_rate,nb_frames -show_entries format=duration -of csv $V
ffmpeg -v error -y -t $((H+1)) -i $V -vf scale=360:-2 -an -preset ultrafast $W/p1.mp4 & ffmpeg -v error -y -ss $H -i $V -vf scale=360:-2 -an -preset ultrafast $W/p2.mp4 & wait
for i in 1 2; do ffmpeg -hide_banner -nostats -i $W/p$i.mp4 -vf "freezedetect=n=0.0005:d=1.5,blackdetect=d=0.03" -f null - 2>&1 | grep -E "freeze_|black_start"; ffmpeg -v error -y -i $W/p$i.mp4 -vf "fps=1,scale=150:-1,tile=10x2" -frames:v 1 $W/t$i.jpg; done
ffmpeg -hide_banner -nostats -i $V -vn -af volumedetect -f null - 2>&1 | grep -o "max_volume.*"
convert $W/t1.jpg $W/t2.jpg -append $W/final.jpg
rm -rf "${W:?}"/zip; mkdir -p $W/zip; cp $V $W/zip/1-video.mp4; cp $D/cover-$N.jpg $W/zip/2-thumbnail.jpg; cp $D/upload-$N.md $W/zip/3-upload-details.txt
rm -f $D/$N-upload.zip; (cd $W/zip && zip -q -0 "$OLDPWD/$D/$N-upload.zip" *); unzip -t $D/$N-upload.zip | tail -1; ls -lh $D/$N-upload.zip
