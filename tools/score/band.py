# The band: recorded instruments only (docs/music-sources.md), laid out by code. Clean guitar strings go through a
# calculated amplifier and cabinet, everything sits in one calculated stone hall.
import numpy as np,os,sys,json,subprocess,re
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from samples import wav,cubic
SR=44100;HERE=sys.argv[1] if len(sys.argv)>1 else '.'
M=json.load(open(os.path.join(HERE,'meas.json')));NEW=json.load(open(os.path.join(HERE,'meas2.json')));M.update(NEW)
V='VSCO-2-CE/';SSO='sso/Sonatina_Symphonic_Orchestra/Samples/';GI=V+'VSCO_1_Percussion/drums/other/ethnic/giant/';BD=V+'VSCO_1_Percussion/drums/bass/';R='raw/band/';D=R+'big-rusty-drums/'
def fam(pre,has=''):return[p for p in M if p.startswith(pre) and has in p]
F=dict(cel=fam(V+'Strings/Cello_Section/susvib/'),trem=fam(V+'Strings/Cello_Section/trem/'),cs=fam(V+'Strings/Cello_Section/spic/','_v2_'),bas=fam(V+'Strings/Solo_Contrabass/SusVib/'),bs=[p for p in fam(V+'Strings/Solo_Contrabass/Spic/') if '_C1_' not in p and '_G0_' not in p],vio=fam(V+'Strings/Viola_Section/spic/'),tbs=fam(V+'Brass/Tenor_Trombone/stac/','_v3_'),tb=fam(V+'Brass/Tenor_Trombone/sus/','_v3_'),hn=fam(V+'Brass/F_Horn/sus/','_v3_'),cho=fam(SSO+'Chorus/'),
 pm=fam(R+'black-and-green-guitars/black/stac/'),gt=fam(R+'black-and-green-guitars/black/ord/'),bg=fam(R+'growlybass/'),hp=fam(R+'HorsePulse/f/'),lyr=fam(R+'cithara-barbarica/'))
F={k:[p for p in v if 'midi' in M[p]] for k,v in F.items()}
SHARP=('pm','gt','bg','hp','lyr','cs','bs','vio','tbs');used=set();cache={};rr={}
def load(p):
    if p not in cache:
        a=None
        for q in (p.split('+') if '+' in p else [p]):
            x,sr=wav(os.path.join(HERE,q if q.startswith('raw/') else 'raw/'+q));used.add(q);a=x if a is None else a[:min(len(a),len(x))]+x[:min(len(a),len(x))]*.8
        m=M[p.split('+')[0]];x=a[max(0,int((m['on']-.004)*sr)):int((m['end']+.05)*sr)].copy();cache[p]=(x,np.abs(x).max(),np.sqrt((x[:sr*2]**2).mean()),sr)
    return cache[p]
def pick(k,L):rr[k]=rr.get(k,-1)+1;return L[rr[k]%len(L)]
def pan(x,p):
    if p==0:return x
    a=(p+1)*np.pi/4;m=x.mean(1);w=.35;return np.stack([(x[:,0]*w+m*(1-w))*np.cos(a),(x[:,1]*w+m*(1-w))*np.sin(a)],1)*1.41
KIT={'kick':[f'{D}kick_24/kick/kick/k_vl{v}_rr{r}.wav+{D}kick_24/kick/oh/k_vl{v}_rr{r}.wav' for v in(12,13,14) for r in(1,2,3,4)],'snare':[f'{D}snare_14/rimshot/top/sn_rims_vl{v}_rr{r}.wav+{D}snare_14/rimshot/oh/sn_rims_vl{v}_rr{r}.wav' for v in(5,6) for r in(1,2,3,4)],'ghost':[f'{D}snare_14/center/top/sn_center_vl4_rr{r}.wav+{D}snare_14/center/oh/sn_center_vl4_rr{r}.wav' for r in(1,2,3,4)]}
for n,v in((22,7),(18,8),(14,6)):KIT['t%d'%n]=[f'{D}tom_{n}/center/cl/t{n}_vl{v}_rr{r}.wav+{D}tom_{n}/center/oh/t{n}_vl{v}_rr{r}.wav' for r in(1,2,3,4)]
for k,(d,l) in {'china':('china_18/cn','cn_vl5'),'crash':('crash_17/cr','cr_vl5'),'hc':('hihat_14/lc','ht_lc_vl5'),'hq':('hihat_14/qo','ht_qo_vl4'),'bell':('ride_22/bl','rd_bl_vl4')}.items():KIT[k]=[p for p in NEW if p.startswith(f'{D}{d}/oh/{l}_rr')]
KIT={k:[p for p in v if all(q in M for q in p.split('+'))] for k,v in KIT.items()}
BUS={'kick':'kick','snare':'snare','ghost':'snare','t22':'toms','t18':'toms','t14':'toms','china':'cym','crash':'cym','hc':'hat','hq':'hat','bell':'hat'}
SEND=dict(kick=.10,snare=.28,toms=.35,cym=.25,hat=.08,giant=.5,gl=.05,gr=.05,lead=.35,bass=.03,choir=.75,stab=.6,shout=.5,song=.45,horn=.5,low=.35,run=.22,brass=.4,lyre=.55,pulse=.25,metal=.9)
# a length with only small factors, so the transforms are quick
def fast(n):
    while 1:
        k=n
        for q in(2,3,5):
            while k%q==0:k//=q
        if k==1 and n%2==0:return n
        n+=1
class Song:
    def __init__(s,bpm,bars,beats=4,div=4,seed=4):
        N=fast(int(round(bars*beats*60/bpm*SR)));s.B=N/SR/bars/beats;s.beats=beats;s.div=div;s.bars=bars;s.BAR=beats*s.B;s.N=N;s.G={};s.rnd=np.random.RandomState(seed);s.st=s.B/div;s.n=beats*div
    def J(s,k=.004):return(s.rnd.rand()-.5)*2*k
    def add(s,g,x,t):
        d=s.G.setdefault(g,np.zeros((s.N,2),'f4'));i=int(round(t*SR))%s.N
        while len(x):k=min(len(x),s.N-i);d[i:i+k]+=x[:k];x=x[k:];i=0
    def note(s,f,midi,t,dur,g=1,bus='low',at=.004,rel=.12,p=0,skip=0,other=0,swell=0):
        L=sorted(F[f],key=lambda q:abs(M[q]['midi']-midi));near=M[L[0]]['midi'];same=[q for q in L if abs(M[q]['midi']-near)<.45]
        if other:q=[q for q in L if abs(M[q]['midi']-near)>.5][0]
        else:q=pick((f,round(near)),same)
        x,pk,body,sr=load(q);r=2**((midi-M[q]['midi'])/12)*sr/SR;n=min(int((dur+rel)*SR),int((len(x)-3)/r-skip*SR))
        if n<200:return
        y=cubic(x,(np.arange(n)+skip*SR)*r).astype('f4')/(pk*.42 if f in SHARP else body)
        a=min(int(at*SR),n);y[:a]*=np.linspace(0,1,a)[:,None]**(1.4 if at>.2 else 1);z=min(int(rel*SR),n);y[-z:]*=np.cos(np.linspace(0,np.pi/2,z))[:,None]**2
        if swell:u=np.arange(n)/n;y*=(1-swell+swell*np.sin(np.pi*np.clip(u*1.08,0,1)))[:,None]
        s.add(bus,pan(y*g*.1,p).astype('f4'),t-(.004 if at<.1 else 0))
    def hit(s,path,t,g=1,p=0,rate=1,bus='',peak=False,cut=0,rel=.2):
        x,pk,body,sr=load(path);k=rate*sr/SR;n=int((len(x)-3)/k)
        if cut:n=min(n,int(cut*SR))
        y=cubic(x,np.arange(n)*k).astype('f4')/pk;z=min(int(rel*SR),n);y[-z:]*=np.linspace(1,0,z)[:,None]**1.5;m=M[path.split('+')[0]];s.add(bus,pan(y*g*.5,p).astype('f4'),t-((m['pt']-m['on'])/rate if peak else 0))
    def kit(s,k,t,g=1,p=0,rate=1,cut=0):s.hit(pick(k,KIT[k]),t+s.J(.003),g*(.93+.14*s.rnd.rand()),p,rate,BUS[k],cut=cut)
    def shout(s,w,t,g=1,n=5):
        for i in range(n):s.hit(R+'272-merry-orks/misc/%s_rr%d.wav'%(w,1+(i+rr.get('sh',0))%3),t+s.J(.018),g*(1-.1*i),(-.7,.7,-.25,.3,0)[i%5],(.80,.86,.74,.93,.68)[i%5],'shout')
        rr['sh']=rr.get('sh',0)+1
# ---- sound shaping
def feq(n):return np.fft.rfftfreq(n,1/SR)
def bump(f,c,o,db):return 10**(db/20*np.exp(-((np.log2(np.maximum(f,1)/c))/o)**2))
def hp(f,c,o=2):return(f/np.sqrt(f*f+c*c))**o
def lpf(f,c,o=4):return 1/np.sqrt(1+(f/c)**(2*o))
def shape(x,H):return np.fft.irfft(np.fft.rfft(x,axis=0)*H[:,None],len(x),axis=0).astype('f4')
def amp(x,drive,lead=False):
    n=len(x);f=feq(n);X=np.fft.rfft(x.mean(1))*hp(f,150 if not lead else 220,2)*bump(f,850,.9,6)*lpf(f,7000,2);y=np.fft.irfft(np.concatenate([X,np.zeros(n+1-len(X)+0,X.dtype)])[:n+1],2*n)*2
    a=np.abs(y);r=np.sqrt((y[a>a.max()*.05]**2).mean());y=y/r*drive;y=np.tanh(y+.18)-np.tanh(.18);y=np.tanh(1.6*y);Y=np.fft.rfft(y)[:n//2+1]/2
    y=np.fft.irfft(Y*hp(f,82,3)*bump(f,115,.5,3)*bump(f,420,.7,-4)*bump(f,2300,.6,4)*lpf(f,4700,5),n);return np.stack([y,y],1).astype('f4')
def hall(sec=3.0,rt=1):
    n=int(sec*SR);r=np.random.RandomState(9).randn(n,2);X=np.fft.rfft(r,axis=0);f=feq(n);t=np.arange(n)/SR;y=np.zeros((n,2))
    for lo,hi,q in((90,250,2.4),(250,900,2.4),(900,2600,1.8),(2600,7000,1.1)):w=np.clip((f-lo*.8)/(lo*.4),0,1)*np.clip((hi*1.2-f)/(hi*.4),0,1);y+=np.fft.irfft(X*w[:,None],n,axis=0)*(10**(-3*t/q/rt))[:,None]
    y*=np.clip(t/.03,0,1)[:,None];y=np.concatenate([np.zeros((int(.022*SR),2)),y]);return(y/np.sqrt((y**2).sum(0).mean())).astype('f4')
def kweight(x):f=feq(len(x));w=1j*2*np.pi*np.maximum(f,1e-3);h=(w/(w+2*np.pi*38))**2;g=10**(4/20);sh=(1+g*(w/(2*np.pi*1650)))/(1+w/(2*np.pi*1650));return np.fft.irfft(np.fft.rfft(x,axis=0)*(h*sh)[:,None],len(x),axis=0)
def lufs(x,full=0):
    k=kweight(x)**2;n=int(.4*SR);h=n//4;c=np.cumsum(np.vstack([np.zeros((1,2)),k]),0);z=((c[n::h][:len(c[:-n:h])]-c[:-n:h][:len(c[n::h])])/n).sum(1);L=-.691+10*np.log10(z+1e-12)
    if full:return L
    z=z[L>-70];L=L[L>-70]
    return -.691+10*np.log10(z[L>-.691+10*np.log10(z.mean())-10].mean()) if len(z) else -99
def master(s,target,W8,rt=1,duck=0):
    N=s.N;D0=np.zeros((N,2),'f4');W0=np.zeros((N,2),'f4');f=feq(N);side=None
    if duck and 'kick' in s.G:
        e=np.abs(s.G['kick']).max(1);k=441;e=e[:N//k*k].reshape(-1,k).max(1);e/=e.max();o=np.zeros_like(e);v=0
        for _ in(0,1):
            for i,q in enumerate(e):v=max(q,v*.90);o[i]=v
        side=np.interp(np.arange(N),np.arange(len(o))*k,1-duck*o,period=N).astype('f4')
    for g in list(s.G):
        x=s.G.pop(g)
        if g in('gl','gr'):x=pan(amp(x,3.2 if g=='gl' else 3.8),-.85 if g=='gl' else .85)
        elif g=='lead':x=amp(x,3.0,True)
        elif g=='bass':q=shape(x,hp(f,45,2)*lpf(f,3200,2));m=np.sqrt((q**2).mean())*2.2;x=(.6*q+.6*m*np.tanh(q/m*1.6)).astype('f4')
        elif g=='kick':x=shape(x,hp(f,38,2)*bump(f,62,.5,5)*bump(f,350,.8,-7)*bump(f,3600,.8,6))
        elif g=='snare':x=shape(x,hp(f,110,2)*bump(f,200,.5,3)*bump(f,4800,.9,3))
        elif g in('choir','stab'):x=shape(x,hp(f,95,2)*bump(f,1500,1.1,4))
        elif g=='shout':x=shape(x,hp(f,160,2)*bump(f,1300,1,4))
        elif g in('song','horn'):x=shape(x,hp(f,70,2)*bump(f,1800,1,3))
        elif g=='hat':x=shape(x,hp(f,500,2))
        x*=10**((W8.get(g,-12)-20-lufs(x))/20)
        if side is not None and g in('bass','low','gl','gr','choir'):x*=side[:,None]**(1 if g in('bass','low') else .45)
        D0+=x;W0+=x*SEND.get(g,.3)
    W=np.fft.rfft(W0,axis=0)*np.fft.rfft(hall(rt=rt),N,axis=0)*(hp(f,120,2)*.85)[:,None];x=np.fft.irfft((np.fft.rfft(D0,axis=0)+W)*(hp(f,30,2)*bump(f,300,.7,-1.5)*bump(f,9000,1,1.5))[:,None],N,axis=0)
    # glue, then a ceiling
    x*=10**((target-lufs(x))/20);k=int(.01*SR);n=N//k*k;e=np.sqrt((x[:n]**2).mean(1).reshape(-1,k).mean(1));e=np.convolve(np.pad(e,12,'wrap'),np.hanning(25)/np.hanning(25).sum(),'same')[12:-12];th=10**((target+2)/20)*.8;g=np.minimum(1,(np.maximum(e,1e-6)/th)**-.45);x*=np.interp(np.arange(N),np.arange(len(g))*k,g,period=N)[:,None]
    return ceiling(x,target)
# a fight has to be strong from its first bar: the quieter quarters are pulled three quarters of the way up to the loudest
def lift(x,target,k=.35):
    n=len(x)//4;L=[lufs(x[i*n:(i+1)*n]) for i in range(4)];m=max(L);g=[10**((m-v)*k/20) for v in L];r=int(.03*SR);e=np.repeat(np.array(g,'f4'),n);e=np.concatenate([e,np.full(len(x)-len(e),g[-1],'f4')])
    e=np.convolve(np.pad(e,r,'edge'),np.ones(2*r+1)/(2*r+1),'valid');return ceiling(x*e[:,None],target)
def ceiling(x,target):
    N=len(x)
    for _ in range(3):
        x*=10**((target-lufs(x))/20);a=np.abs(x).max(1);k=int(.004*SR);n=len(a)//k*k;e=a[:n].reshape(-1,k).max(1);e=np.maximum(np.maximum(e,np.roll(e,1)),np.roll(e,-1));g=np.minimum(1,.84/np.maximum(e,1e-6));g=np.convolve(np.pad(g,(12,12),'wrap'),np.hanning(27)[1:-1]/np.hanning(27).sum(),'same')[12:-12];x*=np.interp(np.arange(N),np.arange(len(g))*k+k/2,g,period=N)[:,None]
    return np.clip(x,-.97,.97)
def save(x,out,name,loop=True,rate='144k'):
    import wave
    if loop:q=int(.25*SR);x=np.vstack([x[-q:],x,x[:q]])
    p=os.path.join(HERE,'out',name+'.wav');os.makedirs(os.path.dirname(p),exist_ok=True);w=wave.open(p,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype('<i2').tobytes());w.close();subprocess.run(['ffmpeg','-v','error','-y','-i',p,'-c:a','libmp3lame','-b:a',rate,os.path.join(out,name+'.mp3')],check=True)
# ---- writing: notes as text
PC={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def pc(n):return(PC[n[0]]+n.count('#')-n[1:].count('b'))%12
def tune(txt,tr=0):
    out=[];t=0
    for w in txt.replace('|',' ').split():
        n,l=w.split(':');l=float(l);l=round(l*3)/3 if abs(l*3-round(l*3))<.01 and l%1 else l
        if n!='R':out.append((t,l,pc(n[:-1])+12*(int(n[-1])+1)+tr))
        t+=l
    return out,t
def chords(txt,tr=0):
    out=[];mid=57
    for w in txt.replace('|',' ').split():
        m=re.match(r'([A-G][#b]?)(.*)',w);r=(pc(m[1])+tr)%12;iv={'':(0,4,7),'m':(0,3,7),'dim':(0,3,6),'5':(0,7,12)}[m[2]];best=None
        for inv in range(3):
            q=[(r+i)%12 for i in iv];q=q[inv:]+q[:inv];v=[q[0]+48]
            for z in q[1:]:v.append(v[-1]+((z-v[-1])%12 or 12))
            if v[0]<49:v=[z+12 for z in v] if v[2]+12<=66 else v
            c=abs(np.mean(v)-mid)+max(0,v[2]-65)*3
            if best is None or c<best[0]:best=(c,v)
        out.append((r,[int(z) for z in best[1]],iv));mid=.5*mid+.5*np.mean(best[1])
    return out
