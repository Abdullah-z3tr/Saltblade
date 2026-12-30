# «أرض الملح», the first stage's music. Original melody and harmony, played only by recorded instruments:
# men's choir, cellos, double bass, violas, trombones, horns, drums, bells and gongs (docs/music-sources.md).
# Three layers of the same sixty seconds, so the game can lay one on top of the other:  a walking, b fighting, c fury
import numpy as np,os,sys,json,subprocess
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
HERE=sys.argv[1];OUT=sys.argv[2];ONLY=sys.argv[3] if len(sys.argv)>3 else 'abch'   # folder with raw/ and meas.json
from samples import wav,cubic
SR=44100;BPM=96;B=60/BPM;BAR=4*B;BARS=24;N=int(round(BARS*BAR*SR));M=json.load(open(os.path.join(HERE,'meas.json')));rnd=np.random.RandomState(4)
V='VSCO-2-CE/';C_=V+'Strings/Cello_Section/';K_=V+'Strings/Solo_Contrabass/';SSO='sso/Sonatina_Symphonic_Orchestra/Samples/';GI=V+'VSCO_1_Percussion/drums/other/ethnic/giant/';BD=V+'VSCO_1_Percussion/drums/bass/'
def fam(pre,has=''):return[p for p in M if p.startswith(pre) and has in p]
F=dict(cel=fam(C_+'susvib/'),trem=fam(C_+'trem/'),cs1=fam(C_+'spic/','_v1_'),cs2=fam(C_+'spic/','_v2_'),bas=fam(K_+'SusVib/'),bs=[p for p in fam(K_+'Spic/') if '_C1_' not in p and '_G0_' not in p],vio=fam(V+'Strings/Viola_Section/spic/'),tbs=fam(V+'Brass/Tenor_Trombone/stac/','_v3_'),tb=fam(V+'Brass/Tenor_Trombone/sus/','_v3_'),hn=fam(V+'Brass/F_Horn/sus/','_v3_'),hs=fam(V+'Brass/F_Horn/sus/','_v2_'),cho=fam(SSO+'Chorus/'))
cache={}
def load(p):
    if p not in cache:
        x,sr=wav(os.path.join(HERE,'raw',p));m=M[p];x=x[max(0,int((m['on']-.004)*sr)):int((m['end']+.05)*sr)].copy();mono=np.abs(x).max();body=np.sqrt((x[:sr*2]**2).mean());cache[p]=(x,mono,body,sr)
    return cache[p]
# a layer keeps its groups apart, so each can be weighed against the others before they are laid together
class Stem:
    def __init__(s):s.G={}
    def add(s,x,t,wet):
        d,w=s.G.setdefault(s.g,(np.zeros((N,2),'f4'),np.zeros((N,2),'f4')))
        i=int(round(t*SR))%N
        while len(x):
            k=min(len(x),N-i);d[i:i+k]+=x[:k];w[i:i+k]+=x[:k]*wet;x=x[k:];i=0
def pan(x,p):
    if p==0:return x
    a=(p+1)*np.pi/4;m=x.mean(1);w=.35;return np.stack([(x[:,0]*w+m*(1-w))*np.cos(a),(x[:,1]*w+m*(1-w))*np.sin(a)],1)*1.41
rr={}
GROUP={'cel':'song','hs':'song','hn':'song','cho':'choir','bas':'low','trem':'low','cs1':'run','cs2':'run','bs':'run','vio':'run','tb':'brass','tbs':'brass'}
def note(s,f,midi,t,dur,g,at=.02,rel=.25,p=0,wet=.35,skip=0,other=0,swell=0,grp=0):
    s.g=grp or GROUP[f]
    L=sorted(F[f],key=lambda q:abs(M[q]['midi']-midi));b=abs(M[L[0]]['midi']-midi);same=[q for q in L if abs(M[q]['midi']-M[L[0]]['midi'])<.4]
    if other:alt=[q for q in L if abs(M[q]['midi']-M[L[0]]['midi'])>.5];q=alt[0]
    else:rr[f]=rr.get(f,0)+1;q=same[rr[f]%len(same)]
    x,pk,body,sr=load(q);r=2**((midi-M[q]['midi'])/12)*sr/SR;n=min(int((dur+rel)*SR),int((len(x)-3)/r-skip*SR))
    if n<200:return
    y=cubic(x,(np.arange(n)+skip*SR)*r).astype('f4')/(body if f in('cel','trem','bas','tb','hn','hs','cho') else pk*.42)
    e=np.ones(n,'f4');a=min(int(at*SR),n);e[:a]=np.linspace(0,1,a)**(1.4 if at>.2 else 1);z=min(int(rel*SR),n);e[-z:]*=np.cos(np.linspace(0,np.pi/2,z))**2
    if swell:u=np.arange(n)/n;e*=1-swell+swell*np.sin(np.pi*np.clip(u*1.08,0,1))
    s.add(pan(y*e[:,None]*g*.1,p),t-(0 if at>.1 else .004),wet)
def hit(s,path,t,g,p=0,wet=.4,rate=1,peak=False,cut=0,rel=.2):
    s.g='metal' if any(k in path for k in('ong','tamtam','chimes','TB_','piatti','cymbal','Nepal','Anvil')) else 'drums'
    x,pk,body,sr=load(path);n=int((len(x)-3)/rate)
    if cut:n=min(n,int(cut*SR))
    y=cubic(x,np.arange(n)*rate).astype('f4')/pk;z=min(int(rel*SR),n);y[-z:]*=np.linspace(1,0,z)[:,None]**1.5
    s.add(pan(y*g*.5,p),t-((M[path]['pt']-M[path]['on'])/rate if peak else 0),wet)
# ---- the piece
BASS=[38,36,34,33,38,31,39,33, 34,36,38,38,31,39,29,33, 38,39,38,39,31,29,39,38]
CH=[[50,53,57],[50,53,57],[46,53,58],[49,52,57],[50,57,62],[50,55,58],[51,55,58],[49,57,61],[53,58,62],[52,55,60],[53,57,62],[50,57,65],[50,58,62],[51,58,63],[53,58,62],[52,57,61],[50,57,62],[51,58,63],[50,57,62],[51,55,63],[50,55,58],[53,57,62],[51,58,63],[50,54,57]]
# the cello's song: (beat, length, note)
SONG={0:[(0,2.5,57),(2.5,.5,58),(3,1,57)],1:[(0,1,55),(1,1,53),(2,2,55)],2:[(0,1.5,53),(1.5,.5,51),(2,2,50)],3:[(0,2,49),(2,1,52),(3,1,45)],4:[(0,1.5,50),(1.5,.5,53),(2,2,57)],5:[(0,1.5,58),(1.5,.5,57),(2,1,55),(3,1,62)],6:[(0,2,63),(2,1,62),(3,1,58)],7:[(0,2,61),(2,2,57)],
 8:[(0,3,62),(3,1,60)],9:[(0,2,64),(2,1,60),(3,1,55)],10:[(0,2,65),(2,1,64),(3,1,62)],11:[(0,3.6,57)],12:[(0,1.5,58),(1.5,.5,60),(2,1,62),(3,1,55)],13:[(0,2,55),(2,1,58),(3,1,63)],14:[(0,1.5,62),(1.5,.5,60),(2,1,58),(3,1,53)],15:[(0,1,52),(1,1,57),(2,2,61)],
 16:[(0,1,62),(1,.5,62),(1.5,.5,63),(2,2,62)],17:[(0,1,63),(1,.5,62),(1.5,.5,63),(2,2,67)],18:[(0,1,66),(1,.5,63),(1.5,.5,62),(2,2,57)],19:[(0,1,58),(1,1,55),(2,2,51)],20:[(0,1,55),(1,1,58),(2,2,62)],21:[(0,1,53),(1,1,57),(2,1,62),(3,1,64)],22:[(0,2.5,63),(2.5,.5,62),(3,1,60)],23:[(0,1,54),(1,1,57),(2,2,62)]}
ACC=[0,3,6,8,11,14];J=lambda k=.006:(rnd.rand()-.5)*2*k
def calm():
    s=Stem()
    for b in range(BARS):
        t=b*BAR;r=BASS[b]
        note(s,'bas',r if r>28 else r+12,t+J(),BAR+.3,1.5,.5,1.1,-.1,.3,swell=.3);note(s,'cel',r+12 if r<36 else r,t+J(),BAR+.3,.55,.6,1.1,.25,.45,swell=.4,grp='low')
        c=CH[b]
        if b<8:v=[(c[0],1.15),(c[1],.8)]
        elif b<16:v=[(c[0],1.0),(c[1],.9),(c[2],.72)]
        else:v=[(c[0],1.25)]
        for i,(m,g) in enumerate(v):
            for o in(0,1):note(s,'cho',m,t+J(.03),BAR+.25,g*(.8 if o else 1),.75,1.2,(-.6 if (i+o)%2 else .6)*(.4+.3*i),.85,other=o,swell=.35)
        if b in(3,7,15,22):note(s,'trem',c[0],t,BAR,.5,1.2,1,-.4,.6,swell=.6)
        sing='cel' if b<8 or b>15 else 'hs'
        for bt,l,m in SONG[b]:
            if sing=='hs' and m>61:m-=0
            g=1.55 if sing=='cel' else 1.0;note(s,sing,m,t+bt*B+J(.012),l*B+.04,g,.09 if l>.6 else .05,.32,-.18 if sing=='cel' else .3,.5,swell=.18 if l>1 else 0)
        # a heart under the ground
        if b%2==0:
            for k,g in((0,.5),(.75,.3)):hit(s,BD+'bdrum_f_%d.wav'%(1+(k>0)),t+k*B,g,0,.5,.8)
        if b%8 in(0,4):hit(s,SSO+'Percussion/chimes-a3.wav',t,.20 if b%8==0 else .13,.5 if b%8 else -.45,1.5,2**(-7/12) if b%8==0 else 1.0)
        if b in(6,14,20):hit(s,V+'Percussion/TB_hit_G4_v4_rr1.wav',t+2*B,.07,.6,1.6,2**((62-66.89)/12))
        if b in(0,):hit(s,V+'VSCO_1_Percussion/varMetal/Gong/gong_hit_mf.wav',t,.26,-.2,.9)
        if b==16:hit(s,SSO+'Percussion/tamtam-b.wav',t,.10,.2,.9)
        if b in(7,15):hit(s,V+'Percussion/bassdrum_rub2_v1.wav',t+2*B,.28,.1,.8)
        if b in(2,10,18):hit(s,V+'Miscellania_Raw/Misc_2/NepaleseBells/fx3_short_r02_main.wav',t+3*B,.05,.7,1.2)
    return s
def drums(s,b,k=1):
    t=b*BAR;fill=b%8==7
    for i in range(16):
        x=t+i*B/4+J(.004);a=i in ACC
        if fill and i>=8:
            hit(s,GI+('mallet/EthnicLargeMallet_hit_ff_%d.wav'%(1+i%2)),x,(.42+.05*(i-8))*k,(-1)**i*.3,.35,.86+.03*(i%4));continue
        if i in(0,8):hit(s,BD+('bdrum_fff_%d.wav'%(1+(i>0))),x,.95*k,0,.35,.92);hit(s,GI+'mallet/EthnicLargeMallet_hit_ff_1.wav',x,.62*k,-.15,.3,.74)
        elif a:hit(s,GI+'mallet/EthnicLargeMallet_hit_ff_%d.wav'%(1+i%2),x,.50*k,.22,.3,.9);hit(s,BD+'bdrum_muted_ff_1.wav',x,.36*k,0,.25)
        elif i in(4,12):hit(s,GI+'sticks/EthnicLargeSticks_hit_f_%d.wav'%(1+(i>4)),x,.36*k,.4,.4)
        else:hit(s,GI+'hand/EthnicLargeHand_hit_mp_%d.wav'%(1+i%4),x,(.12+.06*rnd.rand())*k,-.45,.3)
def fight():
    s=Stem();T=SSO+'Percussion/'
    PAT='r r o r r 5 o r r 3 r r 5 r o 5'.split()
    for b in range(BARS):
        t=b*BAR;r=BASS[b];lo=r if r>=36 else r+12;c=CH[b];th=next((m for m in c if (m-r)%12 in(3,4)),r+15);th=lo+(th-lo)%12;fi=lo+(7 if (lo+7)%12 in[m%12 for m in c]+[(r+7)%12] else 6);drums(s,b)
        for i in range(16):
            x=t+i*B/4+J(.005);a=i in ACC;m={'r':lo,'o':lo+12,'5':fi,'3':th+(12 if th<lo+3 else 0)}[PAT[i]]
            note(s,'cs2' if a else 'cs1',m,x,.30 if a else .16,(1.35 if a else .72),.002,.09,-.3,.22)
            if a:note(s,'bs',r if r>=28 else r+12,x,.3,1.05,.002,.12,.12,.2)
            if b>=8:
                up=sorted({m+12*k for m in c for k in(0,1)});v=up[[0,2,1,3,2,4,3,2,1,3,2,4,3,5,4,3][i]%len(up)];note(s,'vio',v,x,.16,.62 if a else .4,.002,.08,.42,.3)
        # the men: dark long chords, and from the third part they strike with the drums
        for i,m in enumerate(c if b<16 else c[:2]):
            for o in(0,1):note(s,'cho',m,t+J(.012),BAR-.12,(1.25 if i==0 else .95)*(.8 if o else 1),.12,.4,(-.6 if (i+o)%2 else .6)*(.4+.3*i),.6,skip=.12,other=o)
        if b>=16:
            for i in(0,3,6,8,14):
                for j,m in enumerate(c):note(s,'cho',m+(12 if m+12<=65 and j==0 else 0),t+i*B/4+J(.01),.2,1.75,.018,.16,(-.6,.1,.6)[j%3],.6,skip=.3)
        tp={0:'c1',1:'c1',2:'c1',3:'ds1',4:'ds1',5:'fs1',6:'fs1',7:'fs1',8:'a1',9:'a1',10:'a1',11:'c1'}[r%12];pc={'c1':0,'ds1':3,'fs1':6,'a1':9}[tp];sh=(r-pc+6)%12-6
        for i,g in((0,.5),(6,.28)) if b%2==0 else((0,.42),(8,.24),(14,.3)):hit(s,T+'timpani-f-%s-%s.wav'%('lh' if i else 'rh',tp),t+i*B/4,g,.25,.45,2**(sh/12))
        if b%8==7:hit(s,T+'timpani-roll-crsc-a1.wav',t+BAR,.34,.25,.5,1,True,2.6);hit(s,T+'cymbal_roll-a-mf.wav',t+BAR,.22,-.3,.5,1,True,0,.9)
        if b%8==0:hit(s,T+'piatti.wav',t,.15,.3,.5)
        # the song rides on top, an octave of horns under the cellos
        if 8<=b<16:
            for bt,l,m in SONG[b]:note(s,'hs',m,t+bt*B,l*B,1.05,.04,.2,.35,.45)
    return s
def fury():
    s=Stem();T=SSO+'Percussion/'
    for b in range(BARS):
        t=b*BAR;r=BASS[b];c=CH[b];lo=r if r>=33 else r+12
        for i in ACC:
            for m,p in((lo,-.3),(lo+12,.05),(lo+19 if (r+7)%12 in[k%12 for k in c]+[r%12] else lo+18,.35)):note(s,'tbs',m,t+i*B/4+J(.006),.26,1.15 if i in(0,8) else .85,.002,.1,p,.35)
        note(s,'tb',lo,t,BAR*.9,.95,.03,.3,-.25,.4);note(s,'tb',lo+7 if (r+7)%12 in[k%12 for k in c] else lo+12,t,BAR*.9,.7,.03,.3,.3,.4)
        for bt,l,m in SONG[b]:
            note(s,'hn',m,t+bt*B+J(.008),l*B*.96,1.5,.02,.18,.25,.45);note(s,'cel',m+(12 if m+12<=77 else 0),t+bt*B+J(.01),l*B,1.05,.04,.2,-.35,.4)
            for o in(0,1):note(s,'cho',m if m<=65 else m-12,t+bt*B+J(.014),l*B*.94,2.0*(.75 if o else 1),.03,.22,(-.55,.55)[o],.6,skip=.22,other=o)
        top=[m+12 for m in c if m+12<=65]
        for m in top:note(s,'cho',m,t,BAR-.1,.9,.06,.35,.3,.6,skip=.2)
        for i in(0,8):hit(s,BD+'bdrum3_fff_1.wav',t+i*B/4,.62,0,.45,.8)
        for i in(4,12):hit(s,V+'Percussion/Anvil_Hit1_v3_Sum.wav',t+i*B/4,.085,.5,.5,.8)
        if b%8==0:hit(s,V+'VSCO_1_Percussion/varMetal/Gong/gong_hit_ff.wav',t,.34,-.2,.6)
        if b%8==4:hit(s,T+'tamtam-a.wav',t,.2,.3,.6)
        if b%4==3:hit(s,T+'cymbal_roll-a-f.wav',t+BAR,.2,.3,.5,1,True,0,.8)
    return s
# one blow of drum and gong: it opens a fight and closes it, with no note that could clash
def blow():
    s=Stem();hit(s,BD+'bdrum_fff_2.wav',.05,1.1,0,.8,.78);hit(s,GI+'mallet/EthnicLargeMallet_hit_ff_1.wav',.05,.8,0,.6,.66);hit(s,SSO+'Percussion/tamtam-a.wav',.05,.3,.2,.8,.8);hit(s,V+'VSCO_1_Percussion/varMetal/Gong/gong_hit_ff.wav',.03,.35,-.2,.7,.8);return s
# ---- a dark stone hall: noise that dies faster the brighter it is
def hall(sec=3.6):
    n=int(sec*SR);r=np.random.RandomState(9).randn(n,2);X=np.fft.rfft(r,axis=0);f=np.fft.rfftfreq(n,1/SR);t=np.arange(n)/SR;y=np.zeros((n,2))
    for lo,hi,rt in((60,250,3.4),(250,900,3.0),(900,2600,2.1),(2600,7000,1.2)):
        w=np.clip((f-lo*.8)/(lo*.4),0,1)*np.clip((hi*1.2-f)/(hi*.4),0,1);y+=np.fft.irfft(X*w[:,None],n,axis=0)*(10**(-3*t/rt))[:,None]
    y*=np.clip(t/.03,0,1)[:,None];y=np.concatenate([np.zeros((int(.022*SR),2)),y]);return(y/np.sqrt((y**2).sum(0).mean())).astype('f4')
def kweight(x):
    f=np.fft.rfftfreq(len(x),1/SR);w=1j*2*np.pi*np.maximum(f,1e-3);h=(w/(w+2*np.pi*38))**2;g=10**(4/20);sh=(1+g*(w/(2*np.pi*1650)))/(1+w/(2*np.pi*1650));return np.fft.irfft(np.fft.rfft(x,axis=0)*(h*sh)[:,None],len(x),axis=0)
def lufs(x):
    k=kweight(x)**2;n=int(.4*SR);h=n//4;c=np.cumsum(np.vstack([np.zeros((1,2)),k]),0);z=((c[n::h][:len(c[:-n:h])]-c[:-n:h][:len(c[n::h])])/n).sum(1);L=-.691+10*np.log10(z+1e-12);z=z[L>-70];L=L[L>-70];return -.691+10*np.log10(z[L>-.691+10*np.log10(z.mean())-10].mean())
def master(s,target,name,W8,loop=True):
    D0=np.zeros((N,2),'f4');W0=np.zeros((N,2),'f4')
    for g,(d,w) in list(s.G.items()):k=10**((W8[g]-20-lufs(d+.4*w))/20);D0+=d*k;W0+=w*k;print('  ',g,'x%.2f'%k,end='');del s.G[g]
    s.d,s.w=D0,W0;print();ir=hall();W=np.fft.rfft(s.w,axis=0)*np.fft.rfft(ir,N,axis=0);f=np.fft.rfftfreq(N,1/SR);D=np.fft.rfft(s.d,axis=0)+W*.9
    eq=(f/np.sqrt(f*f+32**2))**2*(1-.20*np.exp(-((np.log2(np.maximum(f,1)/280))/.7)**2))*(1-.22*np.exp(-((np.log2(np.maximum(f,1)/2600))/.8)**2));x=np.fft.irfft(D*eq[:,None],N,axis=0)
    for _ in range(3):
        x*=10**((target-lufs(x))/20);a=np.abs(x).max(1);k=int(.004*SR);n=len(a)//k*k;e=a[:n].reshape(-1,k).max(1);e=np.maximum(np.maximum(e,np.roll(e,1)),np.roll(e,-1));g=np.minimum(1,.84/np.maximum(e,1e-6));g=np.convolve(np.pad(g,(12,12),'wrap'),np.hanning(27)[1:-1]/np.hanning(27).sum(),'same')[12:-12];x*=np.interp(np.arange(N),np.arange(len(g))*k+k/2,g,period=N)[:,None]
    x=np.clip(x,-.97,.97);print(name,'LUFS %.1f peak %.2f'%(lufs(x),np.abs(x).max()),'seam',float(np.abs(x[0]-x[-1]).max().round(4)),flush=True)
    if loop:q=int(.25*SR);x=np.vstack([x[-q:],x,x[:q]])
    else:x=x[:int(5.5*SR)]*np.clip((5.5-np.arange(int(5.5*SR))/SR)/1.5,0,1)[:,None]
    import wave;p=os.path.join(OUT,name+'.wav');w=wave.open(p,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype('<i2').tobytes());w.close();subprocess.run(['ffmpeg','-v','error','-y','-i',p,'-c:a','libmp3lame','-b:a','160k',os.path.join(OUT,name+'.mp3')],check=True)
for k,fn,tg,nm,W8 in(('a',calm,-20,'salt-a',dict(song=0,choir=-3,low=-4,drums=-8,metal=-9)),('b',fight,-16,'salt-b',dict(drums=1.5,run=-3,choir=-6,song=-5,metal=-11)),('c',fury,-16.5,'salt-c',dict(brass=0,song=-.5,choir=-1,drums=-2,metal=-7)),('h',blow,-15,'salt-blow',dict(drums=0,metal=-4))):
    if k in ONLY:master(fn(),tg,nm,W8,k!='h')
