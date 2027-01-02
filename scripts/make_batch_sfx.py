"""Original sounds for the batch of six Shorts (numpy only)."""
import numpy as np,wave
SR=44100; R=np.random.default_rng(7)
def save(n,x,pk=.89):
    x=x/np.abs(x).max()*pk; w=wave.open(f'public/sfx/{n}.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype('<i2').tobytes());w.close()
T=lambda d:np.arange(int(SR*d))/SR
def lp(x,fc):
    f=np.fft.rfft(x);h=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(f/(1+(h/fc)**4)**.5,len(x))
def hp(x,fc): return x-lp(x,fc)
N=lambda t:R.standard_normal(len(t))
t=T(.3); save('slap',hp(N(t),500)*np.exp(-t*45)+.6*np.sin(2*np.pi*150*t)*np.exp(-t*30))
t=T(1.2); f=420+30*np.sin(2*np.pi*3*t); ph=np.cumsum(f)/SR; save('buzz',lp((2*(ph%1)-1)*(.7+.3*np.sin(2*np.pi*23*t)),3200)*np.minimum(1,t/.15)*np.minimum(1,(1.2-t)/.25))
t=T(.45); save('poof',lp(N(t),1400)*np.minimum(1,t/.02)*np.exp(-t*9))
t=T(.9); save('bell',sum(a*np.sin(2*np.pi*f*t)*np.exp(-t*k) for f,a,k in((1318,1,4),(2637,.4,7),(3951,.2,10))))
c=lambda t,a:np.where(t>a,np.exp(-np.maximum(0,t-a)*160),0); t=T(.26); save('snip',hp(N(t),2500)*(c(t,0)+.9*c(t,.11)))
t=T(1.5); f=95+25*np.sin(2*np.pi*1.4*t); ph=np.cumsum(f)/SR; save('chainsaw',np.tanh(3*(2*(ph%1)-1)+.8*N(t))*np.minimum(1,t/.08)*np.minimum(1,(1.5-t)/.3))
t=T(1.0); save('fire',lp(N(t),900)*np.minimum(1,t/.06)*np.exp(-t*2.6)*(1+.4*np.sin(2*np.pi*17*t)))
t=T(1.5); save('rocket',lp(N(t),500)*np.minimum(1,t/.1)*np.minimum(1,(1.5-t)/.5)+.1*hp(N(t),800)*np.exp(-t*2))
t=T(1.1); k=t/1.1; ph=np.cumsum(70+20*np.sin(np.pi*k))/SR; save('snore',lp(((2*(ph%1)-1)*.6+.5*N(t))*(.5+.5*np.abs(np.sin(2*np.pi*24*t))),700)*np.sin(np.pi*k))
t=T(.35); ph=np.cumsum(250+900*(t/.35)**.7)/SR; save('grow',np.sin(2*np.pi*ph)*np.minimum(1,t/.02)*np.minimum(1,(.35-t)/.1)*.9+.15*np.sin(4*np.pi*ph)*np.minimum(1,(.35-t)/.1))
t=T(.22); ph=np.cumsum(520-260*(t/.22)+120*np.sin(2*np.pi*9*t))/SR; save('bark',lp(np.tanh(3*(2*(ph%1)-1)+.6*N(t)),2200)*np.sin(np.pi*np.minimum(1,t/.22))**.6)
t=T(.32); save('honk',np.tanh(2*(np.sin(2*np.pi*392*t)+np.sin(2*np.pi*494*t)))*np.minimum(1,t/.015)*np.minimum(1,(.32-t)/.05))
t=T(.34); k=(t%.17)/.17; ph=np.cumsum(2600+1100*np.sin(np.pi*k))/SR; save('tweet',np.sin(2*np.pi*ph)*np.sin(np.pi*k)**1.5)
