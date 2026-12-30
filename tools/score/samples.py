# reading recorded samples with numpy only; every note measured, never trusted by name
import numpy as np,os,struct,json,re
SR=44100;HERE=os.path.dirname(os.path.abspath(__file__));RAW=os.path.join(HERE,'raw')
def wav(p):
    b=open(p,'rb').read();i=12;fmt=None
    while i<len(b)-8:
        k=b[i:i+4];n=struct.unpack('<I',b[i+4:i+8])[0]
        if k==b'fmt ':fmt=struct.unpack('<HHIIHH',b[i+8:i+24]);sub=struct.unpack('<H',b[i+32:i+34])[0] if fmt[0]==0xFFFE else fmt[0]
        elif k==b'data':d=b[i+8:i+8+n];break
        i+=8+n+(n&1)
    ch,sr,bits=fmt[1],fmt[2],fmt[5]
    if sub==3:x=np.frombuffer(d[:len(d)//4*4],'<f4').astype('f4')
    elif bits==16:x=np.frombuffer(d[:len(d)//2*2],'<i2').astype('f4')/32768
    elif bits==24:
        a=np.frombuffer(d[:len(d)//3*3],'u1').reshape(-1,3).astype('i4');x=((a[:,0]<<8|a[:,1]<<16|a[:,2]<<24)>>8).astype('f4')/8388608
    else:x=np.frombuffer(d[:len(d)//4*4],'<i4').astype('f4')/2147483648
    x=x[:len(x)//ch*ch].reshape(-1,ch)
    if ch==1:x=np.repeat(x,2,1)
    return x[:,:2],sr
def cubic(x,pos):
    i=pos.astype('i8');f=(pos-i).astype('f4')[:,None];n=len(x)-1;a=x[np.clip(i-1,0,n)];b=x[np.clip(i,0,n)];c=x[np.clip(i+1,0,n)];d=x[np.clip(i+2,0,n)]
    return b+.5*f*(c-a+f*(2*a-5*b+4*c-d+f*(3*(b-c)+d-a)))
def f0(m,sr,lo=28,hi=1200):
    m=m-m.mean();n=1<<int(np.ceil(np.log2(len(m)*2)));F=np.fft.rfft(m*np.hanning(len(m)),n);r=np.fft.irfft(np.abs(F)**2)[:sr//lo];w=np.fft.irfft(np.abs(np.fft.rfft(np.hanning(len(m)),n))**2)[:sr//lo];r=r/(w/w[0]);r/=r[0]
    a=sr//hi;pk=[i for i in range(a+1,len(r)-1) if r[i]>r[i-1] and r[i]>=r[i+1]]
    if not pk:return 0,0
    M=max(r[i] for i in pk);i=next(i for i in pk if r[i]>.88*M);p=i+.5*(r[i-1]-r[i+1])/(r[i-1]-2*r[i]+r[i+1]);return sr/p,r[i]
if __name__=='__main__':
    P={'c':0,'d':2,'e':4,'f':5,'g':7,'a':9,'b':11};out={}
    for x in json.load(open(os.path.join(HERE,'pick.json'),encoding='utf8')):
        p=x[1];n=os.path.basename(p)[:-4];a,sr=wav(os.path.join(RAW,p));m=a.mean(1);e=np.sqrt(np.convolve(m*m,np.ones(441)/441,'same'));mx=e.max();on=int(np.argmax(e>mx*.12));last=len(e)-1-int(np.argmax(e[::-1]>mx*.05));o=dict(sr=sr,dur=round(len(m)/sr,2),on=round(on/sr,3),end=round(last/sr,2),pk=round(float(np.abs(a).max()),3),pt=round(int(np.argmax(e))/sr,3))
        t=re.search(r'(?:^|[_-])([A-Ga-g])(s?)(\d)(?=$|[_-])',n)
        if t and 'imp' not in n.lower():
            s=on+int(.12*sr if 'pic' in n or 'stac' in n else .5*sr);w=m[s:s+int(.45*sr if 'pic' in n or 'stac' in n else .8*sr)]
            if len(w)<sr*.15:w=m[on:on+int(.4*sr)]
            f,c=f0(w,sr);o['pc']=(P[t[1].lower()]+(t[2]=='s'))%12;o['oct']=int(t[3])
            if f>0:mi=69+12*np.log2(f/440);o['f']=round(f,1);o['midi']=round(mi,2);d=(mi-o['pc']+6)%12-6;o['off']=round(d,2);o['conf']=round(float(c),2)
        out[p]=o
    json.dump(out,open(os.path.join(HERE,'meas.json'),'w'),indent=0)
    import collections;g=collections.defaultdict(list)
    for p,o in out.items():g[os.path.dirname(p)[-28:]].append((os.path.basename(p)[:-4],o))
    for k,v in g.items():
        print('##',k,'sr',{o['sr'] for _,o in v})
        for n,o in v:
            if 'pc' in o:
                if '2' in n[-1] and ('RR2' in n or 'rr2' in n):continue
                print(n[-18:],o.get('midi'),'off',o.get('off'),o['oct'],'end',o['end'],'on',o['on'],'c',o.get('conf'),end=' | ')
            else:print(n[-20:],'on',o['on'],'pt',o['pt'],'end',o['end'],'pk',o['pk'],end=' | ')
        print()
