# The score of the whole world: every place has a walk and a fight on the same bars, so one can turn into the other on
# a beat. Original tunes. ضاري's own theme (THEME) opens the game, returns under his brother, and closes it.
#   python world.py <folder with raw/ meas.json meas2.json> <out folder> [names]
import sys,json,os
from band import *
OUT=sys.argv[2]
THEME='''D4:1.5 Eb4:.5 F#4:1 A4:1 | Bb4:1.5 A4:.5 F#4:2 | G4:1 Bb4:.5 A4:.5 G4:1 Eb4:1 | F#4:1 Eb4:.5 D4:2.5 | G4:1 A4:.5 Bb4:1.5 D5:1 | C5:1.5 Bb4:.5 G4:2 | Bb4:1 A4:.5 G4:.5 Eb4:1 G4:1 | F#4:3 D4:1 |
 D5:1.5 Eb5:.5 D5:1 C5:1 | Bb4:1 D5:1 G4:2 | Eb5:1.5 D5:.5 C5:1 Bb4:1 | C5:1 Bb4:.5 A4:.5 G4:1 Eb4:1 | D5:2 Bb4:1 G4:1 | G4:1 Bb4:1 Eb5:2 | D5:1 C5:.5 A4:.5 F#4:1 Eb4:1 | D4:4'''
THC='D D Eb D Gm Cm Eb D Bb Gm Eb Cm Gm Eb D D'
# riff: a number is a struck chord that many half steps over the bar's root, held through '-'; x a muted low note; . silence
P=dict(
 salt=dict(bpm=148,ch=THC,tune=THEME,A=['0 - x x 0 x x 1 - x x 0 x x 4 1','0 - x x 0 x x 1 - x 4 - 1 - 0 x'],C=['0 x x 0 x x 0 x x 1 x x 4 - 1 -','0 x x 0 x x 0 x x 7 - 5 - 4 - 1'],
  K=('x..x..x.x..x..x.','x.xxx.xxx.xxx.xx'),S='....x.......x...',cym='hq',run='cs',walk='song'),
 town=dict(bpm=126,ch='Em F Em F Am F Dm Em C Dm Em F Am G F Em',tune='''E4:1 F4:1 G4:2 | A4:1.5 G4:.5 F4:2 | B4:2 G4:1 E4:1 | F4:1 A4:1 C5:2 | B4:1 C5:.5 B4:.5 A4:2 | A4:1 G4:.5 F4:.5 C4:2 | D4:1 F4:1 A4:1 D5:1 | B4:4 |
 C5:1.5 B4:.5 G4:2 | A4:1 D5:1 F4:2 | E5:1.5 D5:.5 B4:2 | C5:1 A4:1 F4:2 | E4:1 A4:1 C5:1 E5:1 | D5:1.5 C5:.5 B4:1 G4:1 | F4:1 G4:.5 A4:.5 C5:1 F4:1 | E4:4''',A=['0 - - x x 0 x . 1 - 0 x x x 0 x','0 - - x x 0 x . 6 - 5 - 1 - 0 x'],C=['0 x 0 x x 0 x x 1 - 0 x x 0 x x','0 x 0 x x 0 x x 6 - 5 - 3 - 1 -'],
  K=('x..x.x....x..x..','x.xx.xx.x.xx.xx.'),S='........x.......',S2='....x.......x...',cym='bell',run='vio',walk='lyre',bells=1),
 palms=dict(bpm=112,div=3,ch='Cm Cm Ab Cm Fm Db G Cm Ab Bb Cm Eb Fm Db G Cm',tune='''C4:.667 Eb4:.333 G4:2 F4:1 | Eb4:.667 F4:.333 D4:1 C4:2 | C4:.667 Eb4:.333 Ab4:2 G4:1 | G4:3 Eb4:1 | F4:.667 G4:.333 Ab4:1 C5:2 | Db5:1 C5:.667 Ab4:.333 F4:2 | B4:.667 C5:.333 D5:1 B4:1 G4:1 | C5:4 |
 Eb5:2 C5:1 Ab4:1 | D5:.667 C5:.333 Bb4:1 F4:2 | G4:.667 C5:.333 Eb5:2 D5:1 | Bb4:2 G4:1 Eb4:1 | Ab4:.667 G4:.333 F4:1 C5:1 F5:1 | F5:1 Db5:1 Ab4:2 | G4:.667 Ab4:.333 G4:1 F4:1 D4:1 | C4:4''',A=['0 - x x x 0 x x 1 0 - x','0 - x x x 0 3 - 2 0 - x'],C=['0 x x 0 x x 0 x x 1 - 0','0 x x 0 x x 7 - 6 3 - 1'],
  K=('x....xx....x','x.xx.xx.xx.x'),S='......x.....',S2='...x.....x..',cym='hc',run='cs',walk='roll',giant=1),
 bells=dict(bpm=120,ch='Bm Bm C Bm Em C Am Bm G Am Bm D Em C F#m Bm',tune='''B3:1 C4:1 D4:1 F#4:1 | F#4:1.5 E4:.5 D4:2 | E4:1 G4:1 C5:2 | B4:3 F#4:1 | G4:1 F#4:.5 E4:.5 B4:2 | C5:1 B4:.5 G4:.5 E4:2 | A4:1 C5:1 E5:1 C5:1 | D5:1 B4:3 |
 D5:1.5 C5:.5 B4:1 G4:1 | A4:1 E5:1 C5:2 | F#5:1.5 E5:.5 D5:1 B4:1 | A4:1 D5:1 F#5:2 | G5:1.5 F#5:.5 E5:1 B4:1 | E5:1 C5:1 G4:2 | F#4:1 A4:1 C#5:2 | B4:4''',A=['0 - - - x x 0 x 0 - - - 1 - 0 -','0 - - - x x 0 x 6 - 5 - 3 - 1 -'],C=['0 x x x 0 x x x 1 - x x 0 x x x','0 x x x 0 x x x 7 - 6 - 3 - 1 -'],
  K=('x...x.x.x...x.x.','x.xxx.xxx.xxx.xx'),S='........x.......',S2='....x.......x...',cym='bell',run='vio',walk='choir',bells=2),
 kilns=dict(bpm=170,ch='F# G F# Em F# G Bm F# D Em F# G Bm G Em F#',tune='''F#4:1 G4:.5 F#4:.5 A#4:2 | B4:1 A#4:.5 G4:.5 D4:2 | C#4:1 F#4:1 A#4:1 C#5:1 | B4:1.5 G4:.5 E4:2 | F#4:.5 G4:.5 A#4:1 C#5:2 | D5:1 B4:1 G4:2 | D5:1.5 C#5:.5 B4:1 F#4:1 | A#4:3 G4:1 |
 A4:1 D5:1 F#5:2 | E5:1.5 D5:.5 B4:1 G4:1 | C#5:2 A#4:1 F#4:1 | G4:1 B4:1 D5:2 | F#5:1.5 E5:.5 D5:1 B4:1 | D5:1 B4:.5 G4:.5 D4:2 | E4:1 G4:1 B4:1 G4:1 | F#4:4''',A=['0 x x x 0 x x x 1 x 0 x 4 - 1 -','0 x x x 0 x x x 7 - 5 - 4 - 1 -'],C=['0 0 x x 0 x x 0 0 x x 1 - 0 x x','0 0 x x 0 x x 0 7 - 6 - 4 - 1 -'],
  K=('x.x.x.x.x.x.x.x.','xxxxxxxxxxxxxxxx'),S='....x.......x...',cym='hq',run='cs',walk='forge',anvil=1),
 deep=dict(bpm=136,ch='C#m C#m D C#m F#m D Bm C#m A Bm C#m E F#m D G C#m',tune='''C#4:2 D4:1 C#4:1 | G#4:2 E4:2 | F#4:1 A4:1 D5:2 | C#5:3 G#4:1 | A4:1.5 G#4:.5 F#4:2 | F#4:1 D4:1 A4:2 | B4:1 D5:1 F#4:2 | E4:1 G#4:3 |
 E5:1.5 D5:.5 C#5:1 A4:1 | D5:1 B4:1 F#4:2 | E5:2 C#5:1 G#4:1 | B4:1 E5:1 G#4:2 | A4:1 C#5:1 F#5:2 | D5:1.5 C#5:.5 A4:2 | B4:1 G4:1 D5:2 | C#5:4''',A=['0 - . x 0 . x 0 - . x x 1 - . x','0 - . x 0 . x 0 - . 6 - 5 - 1 -'],C=['0 x . 0 x x 0 . x 0 x x 1 - 0 x','0 x . 0 x x 0 . 7 - 6 - 3 - 1 -'],
  K=('x..xx..x...x..x.','x..xx.xx.xxx.xxx'),S='........x.......',S2='....x.......x...',cym='hq',run='cs',walk='dark',giant=1),
 boss1=dict(bpm=158,ch='Dm Eb Dm Gm Bb Eb Cm D Gm Bb F Eb Cm Gm Eb D',tune='''A4:1 Bb4:.5 A4:.5 D5:2 | Bb4:1 G4:1 Eb4:2 | A4:1.5 F4:.5 D4:2 | G4:1 Bb4:1 D5:2 | D5:1 F5:1 D5:1 Bb4:1 | Eb5:1.5 D5:.5 Bb4:1 G4:1 | C5:1 Eb5:.5 D5:.5 C5:1 G4:1 | F#4:2 A4:1 C5:1 |
 Bb4:1 D5:1 G5:2 | F5:1.5 D5:.5 Bb4:2 | C5:1 A4:1 F5:2 | Eb5:1 G5:1 Bb4:2 | Eb5:1.5 D5:.5 C5:1 G4:1 | D5:1.5 C5:.5 Bb4:1 G4:1 | Bb4:1 G4:1 Eb4:1 Bb4:1 | A4:4''',A=['0 x 0 x x 0 x x 1 - 0 x x 0 x x','0 x 0 x x 0 x x 7 - 6 - 3 - 1 -'],C=['0 x x 0 x x 0 x 0 x x 1 - 0 1 -','0 x x 0 x x 0 x 7 - 8 - 6 - 3 1'],
  K=('x..xx.x.x..xx.x.','x.xxx.xxxxxxx.xx'),S='....x.......x...',cym='hq',run='vio',bells=1,giant=1,wild=1),
 boss2=dict(bpm=182,ch=THC,tune=THEME,tr=2,A=['0 x x 0 x x 0 x x 1 x x 4 - 1 -','0 x x 0 x x 0 x 7 - 5 - 4 - 1 -'],C=['0 0 x 0 x x 0 0 x 0 x x 1 - 4 -','0 0 x 0 x x 0 0 7 - 8 - 7 - 4 1'],
  K=('x.xxx.x.x.xxx.x.','xxxxxxxxxxxxxxxx'),S='....x.......x...',cym='hq',run='vio',bells=1,giant=1,wild=1))
SS=SSO+'Percussion/';GONG=V+'VSCO_1_Percussion/varMetal/Gong/gong_hit_%s.wav'
def bell(s,midi,t,g=1,p=0):s.hit(SS+'chimes-a3.wav',t,.3*g,p,2**((midi-57)/12),'metal')
def pool(s,b,bt,l):return s.BAR*b+bt*s.B
def setup(n):
    c=P[n];tr=c.get('tr',0);s=Song(c['bpm'],c.get('bars',32),4,c.get('div',4),seed=len(n)*7+3);s.ch=chords(c['ch'],tr);mel,L=tune(c['tune'],tr);assert abs(L-64)<.1,(n,L);s.mel=[[] for _ in range(16)]
    for t,l,m in mel:s.mel[int(t+1e-6)//4].append((t%4 if t%4<3.999 else 0,l,m))
    return c,s
def low(r,a=36):return r+12*int(np.ceil((a-r)/12))
def sing(s,f,b,oct,g,bus,lo=0,p=0,**k):
    for bt,l,m in s.mel[b%16]:
        m+=12*oct
        while lo and m<lo:m+=12
        s.note(f,m,b*s.BAR+bt*s.B+s.J(.008),l*s.B*k.get('len',.98),g,bus,at=k.get('at',.04 if l>.7 else .015),rel=k.get('rel',.2),p=p,skip=k.get('skip',0),other=k.get('other',0),swell=k.get('swell',0))
def drums(s,c,b,sec,last):
    T=s.BAR*b;K,S_=c['K'][1 if sec=='C' else 0],c['S'];n=s.n;q=s.div
    if sec=='C' and 'S2' in c:S_=c['S2']
    if sec=='B':K='x......x..x.....'[:16] if n==16 else 'x....x..x...';S_='........x.......' if n==16 else '......x.....'
    for i in range(n):
        t=T+i*s.st;fill=last and i>=n//2
        if K[i]=='x' and not(fill and i%2):s.kit('kick',t,1 if i%q==0 else .8)
        if fill:
            d=('t14','t14','t18','t18','t18','t22','t22','t22')[int((i-n//2)/(n//2)*8)];s.kit(d,t,.7+.3*(i%2==0),{'t14':-.4,'t18':.1,'t22':.45}[d],1)
            if i%q==0:s.kit('snare',t,.75)
            continue
        if S_[i]=='x':
            s.kit('snare',t)
            if sec=='B':s.hit(GI+'mallet/EthnicLargeMallet_hit_ff_1.wav',t,.8,0,.7,'giant')
        elif i%4==3 and sec!='B' and s.rnd.rand()<.4:s.kit('ghost',t,.35)
        if sec=='B':
            if i%q==0:s.kit('bell',t,.5,.4)
        elif sec=='C':
            if i%q==0:s.kit('china' if c.get('wild') else 'crash',t,.55,.5,cut=1.0)
            elif i%2==0:s.kit('hq',t,.4,-.4,cut=.4)
        elif i%(q if q==3 else 2)==0:s.kit(c['cym'],t,.8 if i%q==0 else .5,-.4,cut=.5)
    if b%8==0 or(sec=='B' and b%4==0):s.kit('crash',T,1,-.5);s.kit('china',T,.5,.6)
    if c.get('giant') or sec=='B':
        for i in ((0,3,6,8,11,14) if n==16 else (0,2,3,5,6,8,9,11)):s.hit(GI+'mallet/EthnicLargeMallet_hit_ff_%d.wav'%(1+i%2),T+i*s.st+s.J(),(.8 if i%q==0 else .5),(-1)**i*.35,.82 if i%q==0 else .95,'giant')
def fight(n):
    c,s=setup(n)
    for b in range(s.bars):
        r,ch,iv=s.ch[b%16];T=b*s.BAR;sec=('A','A','B','C')[b//8];g0=low(r,38);last=b%8==7;drums(s,c,b,sec,last)
        # guitars, one on each side, each playing its own take, and the bass under them
        pat=(c['C'] if sec=='C' else c['A'])[b%2].split()
        if sec=='B':pat=['0']+['-']*(s.n-1) if b%2==0 else ['0']+['-']*(s.n//2-1)+['1' if iv[1]==4 or b%4==1 else '3']+['-']*(s.n//2-1)
        for i,k in enumerate(pat):
            if k in'-.':continue
            t=T+i*s.st;L=1
            while i+L<len(pat) and pat[i+L]=='-':L+=1
            off=0 if k=='x' else int(k)
            for bus,p in(('gl',-.9),('gr',.9)):
                tt=t+s.J(.005)
                if k=='x':s.note('pm',g0,tt,s.st*.9,.8,bus,rel=.03)
                elif L==1:
                    for j,(o,a) in enumerate(((0,1),(7,.9),(12,.7))):s.note('pm',g0+off+o,tt,s.st,a*1.15,bus,rel=.05)
                else:
                    for j,(o,a) in enumerate(((0,1),(7,.85),(12,.7))):s.note('gt',g0+off+o,tt+j*.004,L*s.st-.02,a*1.1,bus,rel=.06)
            s.note('bg',low(r,26)+off,t+s.J(.003),L*s.st*.95,1 if k!='x' else .8,'bass',rel=.05)
            if k!='x' and sec!='B' and(L>1 or i==0) and i%2==0:
                for o,p in((0,-.3),(7 if iv[2]==7 else 6,.1),(12,.35)):s.note('tbs',low(r,38)+off+o,t+s.J(),.28,1,'brass',p=p)
        # strings running under everything
        up=sorted({m+12*k for m in ch for k in(0,1)})
        if sec!='B':
            for i in range(s.n):
                if c['run']=='vio':s.note('vio',up[[0,2,1,3,2,4,3,2,1,3,2,4,3,5,4,3][i%16]%len(up)],T+i*s.st+s.J(),s.st*1.2,.9 if i%s.div==0 else .6,'run',p=.4,rel=.06)
                else:s.note('cs',[low(r,38),low(r,38),low(r,38)+12,low(r,38)+iv[2]][(i*3)%4 if i%s.div else 0],T+i*s.st+s.J(),s.st*1.2,1 if i%s.div==0 else .6,'run',p=-.4,rel=.06)
        else:
            for i,m in enumerate(ch):s.note('trem',m,T,s.BAR,.8,'run',at=.2,rel=.4,p=(-.5,.1,.5)[i])
        # the men
        if sec=='B':
            for i,m in enumerate(ch+[ch[0]+12] if ch[0]+12<=66 else ch):
                for o in(0,1):s.note('cho',m,T+s.J(.01),s.BAR*.97,1 if i==0 else .85,'choir',at=.06,rel=.35,p=(-.6 if (i+o)%2 else .6)*(.4+.2*i),skip=.18,other=o)
            sing(s,'cel',b,-1,1.2,'song',p=-.2);sing(s,'hn',b,-1,.8,'horn',p=.3)
            if b%2==1:s.shout('hey',T+(s.n-s.div)*s.st);
            if b%4==0:s.shout('oh',T)
        else:
            hits=(0,6,12) if s.n==16 else (0,5,9)
            if b>=4 or c.get('wild'):
                for i in hits if b%2==0 else hits[:1]:
                    for j,m in enumerate(ch):s.note('cho',m+(12 if j==0 and m+12<=66 else 0),T+i*s.st+s.J(.006),.2,1.2,'stab',at=.012,rel=.14,p=(-.6,.1,.6)[j],skip=.3)
            if b>=8:
                for o in(0,1):sing(s,'cho',b,-1,1.1*(.8 if o else 1),'choir',lo=49,p=(-.45,.45)[o],at=.03,rel=.2,skip=.22,other=o,len=.94)
                sing(s,'hn',b,-1,1,'horn',p=.25)
            if sec=='C':
                sing(s,'gt',b,0,1,'lead',lo=58,at=.003,rel=.08);sing(s,'cel',b,-1,1,'song',p=-.35)
                for i in ((s.div,3*s.div) if b%2 else (3*s.div,)):s.shout('hey' if b%4<2 else 'oi',T+i*s.st)
            elif c.get('wild') and b%2:
                s.shout('hey',T+2*s.div*s.st);s.shout('hey',T+3*s.div*s.st)
            elif b%4==3:s.shout('oh',T+3*s.div*s.st)
        if last:s.hit(SS+'cymbal_roll-a-mf.wav',T+s.BAR,.6,-.3,1,'cym',True,0,.9);s.shout('argh',T+s.BAR-1.5*s.B)
        if b%8==0:s.hit(GONG%'ff',T,1,-.2,1,'metal')
        if c.get('bells')==2:
            for bt,l,m in s.mel[b%16]:
                if l>=1:bell(s,m if m<74 else m-12,T+bt*s.B,.8,.5)
        elif c.get('bells') and b%2==0:bell(s,low(r,50),T,1,.5)
        if c.get('anvil'):
            for i in ((4,12,14) if b%2 else (4,12)):s.hit(V+'Percussion/Anvil_Hit1_v3_Sum.wav',T+i*s.st,.4,.55,.85,'metal')
    W8=dict(kick=-4,snare=-4.5,toms=-7,cym=-15,hat=-19,giant=-8,gl=-6.5,gr=-6.5,lead=-6,bass=-5.5,choir=-3,stab=-6,shout=-8.5,song=-6,horn=-6.5,low=-10,run=-12,brass=-10,metal=-14)
    return s,W8
def walk(n):
    c,s=setup(n);k=c['walk']
    for b in range(s.bars):
        r,ch,iv=s.ch[b%16];T=b*s.BAR;h=b//8;r0=low(r,33)
        if b%2==0 or s.ch[b%16][0]!=s.ch[(b-1)%16][0]:
            s.note('bas',low(r,28),T+s.J(),s.BAR*2,1,'low',at=.5,rel=1,swell=.3)
        s.note('cel',r0+(12 if r0<36 else 0),T+s.J(),s.BAR+.3,.5,'low',at=.6,rel=1.1,p=.25,swell=.4)
        if h in(1,3) or k in('choir','dark'):
            for i,m in enumerate(ch if k!='dark' else [ch[0]]):
                for o in(0,1):s.note('cho',m,T+s.J(.03),s.BAR+.25,(1,.85,.7)[i]*(.8 if o else 1),'choir',at=.7,rel=1.2,p=(-.6 if (i+o)%2 else .6)*(.4+.3*i),other=o,swell=.35)
        # a lyre, or the low lute rolling, keeps his feet moving
        up=sorted({m+12*q for m in ch for q in(0,1,2)});ly=[m for m in up if 57<=m<=78]
        if k in('song','lyre','choir'):
            seq=[0,2,1,3,2,4,3,1] if k!='lyre' else [0,3,2,4,1,3,2,5]
            for i in range(8):
                if k=='choir' and i%2:continue
                s.note('lyr',ly[seq[i]%len(ly)],T+i*s.B/2+s.J(.008),1.4,(1 if i==0 else .7)*(.8+.3*s.rnd.rand()),'lyre',rel=.5,p=.35)
        if k in('roll','forge','song','dark'):
            pats={'roll':'0..00.7.00.7','forge':'0.0.0.0.0.0.1.4.','song':'0.....0.........','dark':'0..0............'}[k]
            for i,q in enumerate(pats[:s.n]):
                if q!='.':s.note('hp',low(r,38)+int(q),T+i*s.st+s.J(.005),.5,1 if i==0 else .7,'pulse',rel=.1,p=-.2)
        # the tune
        if k in('song','dark'):sing(s,'cel',b,-1,1.2 if h!=1 else .9,'song',p=-.15,at=.08,rel=.35,swell=.15)
        if k=='lyre' and h!=0:sing(s,'hn' if h==2 else 'cel',b,-1,1,'song',p=-.2,at=.08,rel=.35,swell=.2)
        if k=='roll':sing(s,'hn' if h%2==0 else 'cel',b,-1,1,'song',p=.2,at=.06,rel=.3)
        if k=='choir':
            for o in(0,1):sing(s,'cho',b,-1,1*(.8 if o else 1),'song',lo=49,p=(-.4,.4)[o],at=.12,rel=.5,other=o,skip=.05)
        if k=='forge':sing(s,'tb' if h%2==0 else 'cel',b,-1,1,'song',p=.15,at=.05,rel=.3)
        if h==3 and k not in('roll',):sing(s,'hn',b,-1,.6,'horn',p=.4,at=.08,rel=.35)
        # far drums
        if s.n==16:
            for i,g in {'song':((0,.8),(3,.4)),'lyre':((0,.7),(10,.35)),'choir':((0,.9),),'forge':((0,.9),(4,.5),(8,.8),(12,.5),(14,.4)),'dark':((0,1),(2,.6))}[k]:s.hit(BD+'bdrum_f_%d.wav'%(1+(i>0)),T+i*s.st,g,0,.8,'giant')
        else:
            for i,g in((0,.9),(5,.4),(6,.6),(9,.4),(11,.5)):s.hit(GI+'hand/EthnicLargeHand_hit_mp_%d.wav'%(2+i%3),T+i*s.st+s.J(),g,(-1)**i*.4,.9,'giant')
        if k=='forge' and b%2==0:s.hit(V+'Percussion/Anvil_Hit1_v3_Sum.wav',T+12*s.st,.35,.6,.8,'metal')
        if(k in('lyre','choir') and b%4==0)or(k=='song' and b%8==0):bell(s,low(r,50),T,1 if b%8==0 else .7,.5 if b%8 else -.45)
        if k=='dark' and b%4==0:s.hit(SS+'tamtam-b.wav',T,.9,.2,.8,'metal')
        if b%16==0:s.hit(GONG%'mf',T,.8,-.2,.9,'metal')
        if h in(1,3) and b%8==7:s.hit(GI+'mallet/EthnicLargeMallet_hit_ff_1.wav',T+3*s.B,.6,.2,.8,'giant');s.hit(SS+'cymbal_roll-a-mf.wav',T+s.BAR,.35,-.3,1,'metal',True,0,.9)
    return s,dict(song=0,horn=-7,choir=-4.5,low=-4,lyre=-6,pulse=-7,giant=-8,metal=-13)
def menu(end=0):
    # the theme, slowly: a cello alone, then the men, then the horns over drums
    tr=0;s=Song(72,16 if not end else 10,4,4,5);s.ch=chords(THC,tr);mel,_=tune(THEME,tr);s.mel=[[] for _ in range(16)]
    for t,l,m in mel:s.mel[int(t+1e-6)//4].append((t%4,l,m))
    for b in range(s.bars):
        q=b if not end else (b+8)%16;r,ch,iv=s.ch[q];T=b*s.BAR;big=b>=8 or end;e=end and b>=8
        if e:q=15;r,ch=2,[50,57,62]
        s.note('bas',low(r,28),T,s.BAR+.4,1,'low',at=.4,rel=1);s.note('cel',low(r,36),T,s.BAR+.3,.6,'low',at=.5,rel=1,p=.3)
        for i,m in enumerate(ch):
            for o in(0,1):s.note('cho',m,T+s.J(.02),s.BAR+.2,(1,.85,.75)[i]*(1 if big else .7),'choir',at=.6,rel=1.1,p=(-.6 if (i+o)%2 else .6)*(.4+.3*i),other=o)
        if not e:
            for bt,l,m in s.mel[q]:
                t=T+bt*s.B;s.note('cel',m-12,t+s.J(.01),l*s.B,1.3,'song',at=.08,rel=.4,p=-.15,swell=.15)
                if big:s.note('hn',m-12,t+s.J(.01),l*s.B,1,'horn',at=.06,rel=.35,p=.3);[s.note('cho',m-12 if m-12>=49 else m,t+s.J(.012),l*s.B,1,'stab',at=.08,rel=.4,p=p,other=o) for o,p in((0,-.4),(1,.4))]
            ly=[m for m in sorted({m+12*k for m in ch for k in(0,1,2)}) if 57<=m<=78]
            for i in range(8):s.note('lyr',ly[[0,2,4,3,1,3,2,4][i]%len(ly)],T+i*s.B/2+s.J(.01),1.6,1 if i==0 else .65,'lyre',rel=.6,p=.35)
        if b%4==0 or e:bell(s,50,T,1,-.4)
        if big:
            for i,g in((0,1),(6,.5),(8,.8),(14,.6)):s.hit(GI+'mallet/EthnicLargeMallet_hit_ff_%d.wav'%(1+i%2),T+i*s.st,g,(-1)**(i//2)*.3,.75,'giant')
            if b%4==3:s.hit(SS+'timpani-roll-crsc-a1.wav',T+s.BAR,.7,.25,1,'giant',True,2.6)
        else:
            for i,g in((0,.6),(3,.3)):s.hit(BD+'bdrum_f_%d.wav'%(1+(i>0)),T+i*s.st,g,0,.8,'giant')
        if b in(0,8):s.hit(GONG%'ff',T,1,-.2,.8,'metal')
        if b==7 or b==15:s.hit(SS+'cymbal_roll-a-mf.wav',T+s.BAR if b<15 else T+s.BAR-.1,.7,-.3,1,'metal',True,0,.9)
    return s,dict(song=0,horn=-5,stab=-3,choir=-4,low=-4,lyre=-7,giant=-6,metal=-11)
def blow():
    s=Song(60,2);t=.05
    s.hit(BD+'bdrum_fff_2.wav',t,1.1,0,.78,'giant');s.hit(GI+'mallet/EthnicLargeMallet_hit_ff_1.wav',t,.9,0,.66,'giant');s.hit(SS+'tamtam-a.wav',t,.6,.2,.8,'metal');s.hit(GONG%'ff',t,.8,-.2,.8,'metal');s.kit('crash',t,1,.3);s.kit('t22',t,1,0,.8);s.shout('hey',t,1,5);return s,dict(giant=0,metal=-6,cym=-9,toms=-3,shout=-5)
if __name__=='__main__':
    want=sys.argv[3].split(',') if len(sys.argv)>3 else [k+x for k in P for x in(('-w','-f') if 'walk' in P[k] else ('-f',))]+['menu','end','blow']
    import time
    for w in want:
        a=time.time();k,_,x=w.partition('-')
        if w=='menu':s,W=menu();tg=-19
        elif w=='end':s,W=menu(1);tg=-18
        elif w=='blow':s,W=blow();tg=-15
        elif x=='w':s,W=walk(k);tg=-20
        else:s,W=fight(k);tg=-14.5 if 'boss' in k else -15.5
        y=master(s,tg,W,1.25 if x=='w' or w in('menu','end') else .75,0 if x!='f' else .35);y=lift(y,tg) if x=='f' else y;L=lufs(y,1)
        if w in('end','blow'):n=len(y);z=int((3 if w=='end' else 1.5)*SR);y=y if w=='end' else y[:int(5*SR)];y[-z:]*=np.linspace(1,0,z)[:,None]**1.3
        save(y,OUT,w,w not in('end','blow'));print(w,'%.2fs'%(len(y)/SR),'LUFS %.1f'%lufs(y),'range %.1f..%.1f'%(np.percentile(L,5),np.percentile(L,95)),'peak %.2f'%np.abs(y).max(),'took %.0fs'%(time.time()-a),flush=True)
        open(os.path.join(HERE,'out',w+'.used.json'),'w').write(json.dumps(sorted(used)))
        json.dump({'len':s.N/SR,'beat':s.B},open(os.path.join(HERE,'out',w+'.len.json'),'w'))
