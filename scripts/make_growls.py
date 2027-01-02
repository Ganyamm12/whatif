import numpy as np,wave
from numpy.random import default_rng
SR=44100
def growl(name,d,f0,f1,form,bub,drive,seed):
    r=default_rng(seed);n=int(SR*d);t=np.arange(n)/SR;k=t/d
    wob=np.interp(t,np.linspace(0,d,int(d*14)+2),r.uniform(-.16,.16,int(d*14)+2))
    f=(f0+(f1-f0)*k+18*np.sin(np.pi*k))*(1+wob); ph=np.cumsum(f)/SR
    src=2*(ph%1)-1+.35*r.standard_normal(n)
    out=np.zeros(n)
    for F,g in form:
        fc=F*(1+.35*np.sin(np.pi*k*1.5)+wob); w=2*np.pi*fc/SR; R=.975
        y1=y2=0.; y=np.empty(n)
        a=2*R*np.cos(w)
        for i in range(n):
            v=src[i]*(1-R)+a[i]*y1-R*R*y2; y2=y1; y1=v; y[i]=v
        out+=g*y/np.abs(y).max()
    am=.45+.55*np.abs(np.sin(2*np.pi*np.cumsum(bub*(1+.6*wob*3))/SR))**1.5
    env=np.minimum(1,t/.05)*np.minimum(1,(d-t)/(d*.35))
    o=np.tanh(out*am*drive)*env; o=o/np.abs(o).max()*.89
    w=wave.open(f'public/sfx/{name}.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((o*32767).astype('<i2').tobytes());w.close()
growl('growl-1',.62,120,85,[(330,1),(760,.5)],13,1.3,1)
growl('growl-2',.8,110,72,[(290,1),(680,.5)],12,1.6,2)
growl('growl-3',.95,98,60,[(250,1),(600,.55)],11,2.0,3)
growl('growl-4',1.15,86,50,[(215,1),(540,.6)],10,2.5,4)
growl('growl-5',1.35,74,42,[(185,1),(480,.65)],9,3.0,5)
growl('growl-monster',1.7,58,34,[(150,1),(390,.7),(820,.25)],7,3.2,6)
