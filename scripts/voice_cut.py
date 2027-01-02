"""Level, trim and re-space a voiceover sentence by sentence; word times are carried over.
Usage: voice_cut.py <raw.mp3> <name> '<json: {"gaps": {sentence#: s}, "quiet": [..], "fix": {sentence#: [start, end]}, "lead": 0.05}>'
Needs <raw>.aligned.json (scripts/align_script.py). Writes public/voiceover-<name>-short.mp3 and src/shorts/<name>-aligned.json."""
import json,subprocess,sys
import numpy as np
raw,name,o=sys.argv[1],sys.argv[2],json.loads(sys.argv[3]); SR=44100; TEMPO=1.07
d=json.load(open(raw.replace('.mp3','.aligned.json')))
a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',raw,'-af','highpass=f=70','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,'float32').copy()
sn=d['sentences']; B=[[s['start'],s['end']] for s in sn]
for k,v in o.get('fix',{}).items(): B[int(k)]=v
def low(x,y):
    w=int(.04*SR); i,j=int(x*SR),int(y*SR)
    if j-i<w*2: return (x+y)/2
    c=np.cumsum(np.concatenate([[0],a[i:j]**2])); e=c[w:]-c[:-w]; return (i+int(e.argmin())+w/2)/SR
n=len(B); cut=[0]+[low(B[i][1]-.03,B[i+1][0]+.03) for i in range(n-1)]+[len(a)/SR]
out=[];t=o.get('lead',.05); words=[]; sent=[]
res=np.zeros(int((len(a)/SR+12)*SR),'float32')
for i in range(n):
    s=max(cut[i],B[i][0]-.08); e=min(cut[i+1],B[i][1]+.17); x=a[int(s*SR):int(e*SR)].copy()
    r=20*np.log10(np.sqrt((x**2).mean())+1e-9); tgt=-26 if i in o.get('quiet',[]) else -23; g=min(24,tgt-r); x*=10**(g/20)
    f=int(.012*SR); x[:f]*=np.linspace(0,1,f); f=int(.035*SR); x[-f:]*=np.linspace(1,0,f)
    p=int(t*SR); res[p:p+len(x)]+=x
    ws=[w for w in d['words'] if w['sent']==i]; old0,old1=sn[i]['start'],sn[i]['end']
    for w in ws:
        q=lambda z: B[i][0]+(z-old0)*(B[i][1]-B[i][0])/max(.01,old1-old0)
        words.append({'word':w['word'],'sent':i,'start':round((t+q(w['start'])-s)/TEMPO,3),'end':round((t+q(w['end'])-s)/TEMPO,3)})
    sent.append({'text':sn[i]['text'],'start':words[-len(ws)]['start'],'end':words[-1]['end']})
    t+=len(x)/SR+o.get('gaps',{}).get(str(i),.11)
res=res[:int(t*SR)]
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af',f'acompressor=threshold=-18dB:ratio=2.5:attack=4:release=110:makeup=2dB,atempo={TEMPO},volume=3.5dB,alimiter=limit=0.9:level=false','-b:a','256k',f'public/voiceover-{name}-short.mp3'],input=res.tobytes(),check=True)
json.dump({'duration':round(t/TEMPO,2),'words':words,'sentences':sent},open(f'src/shorts/{name}-aligned.json','w'))
print('==',name,round(t/TEMPO,2)); print(' | '.join(f"{i}:{w['start']:.2f} {w['text'][:30]}" for i,w in enumerate(sent)))
