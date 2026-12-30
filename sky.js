// The sky: engraved strokes, two decks of inked clouds that drift at their own speeds, a sun that sets and a moon that rises.
// The slow part (the strokes and the clouds) is drawn once into textures, so a full sky costs four texture reads.
import * as T from 'three';
export function noiseTex(){const N=256,C=32,d=new Uint8Array(N*N*4),r=rng(77),g=[0,1].map(()=>Float32Array.from({length:C*C},()=>r())),s=v=>v*v*(3-2*v),at=(q,x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=s(x-i),v=s(y-j),G=(a,b)=>g[q][((b%C+C)%C)*C+(a%C+C)%C];return lerp(lerp(G(i,j),G(i+1,j),u),lerp(G(i,j+1),G(i+1,j+1),u),v)};
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const X=x*C/N,Y=y*C/N,k=(y*N+x)*4;d[k]=at(0,X,Y)*255;d[k+1]=(at(1,X,Y)*.5+at(0,X*2+5,Y*2)*.3+at(1,X*4,Y*4+9)*.2)*255;d[k+2]=at(1,X+7,Y+3)*255;d[k+3]=r()*255}
 const t=new T.DataTexture(d,N,N);t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t}
// one number per point: how dark the sky must be before a pen stroke appears there. Second channel: stars
function strokes(){const W=1024,H=512,d=new Uint8Array(W*H*4),r=rng(5),rows=96,L=[];for(let j=0;j<rows;j++){const n=6+(r()*9|0);L.push({o:r()*n,n,v:Array.from({length:n},r)})}const wob=Array.from({length:64},r),W1=x=>{const i=Math.floor(x),u=x-i,s=u*u*(3-2*u);return lerp(wob[(i%64+64)%64],wob[((i+1)%64+64)%64],s)};
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const u=x/W,Y=y/H*rows+W1(u*16+y*.02)*1.7,j=((Math.floor(Y)%rows)+rows)%rows,q=L[j],p=(u*q.n+q.o)%q.n,i=p|0,f=p-i,s=f*f*(3-2*f),len=clamp((lerp(q.v[i],q.v[(i+1)%q.n],s)-.18)/.57),dd=Math.abs(Y-Math.floor(Y)-.5)*2,k=(y*W+x)*4;d[k]=clamp(dd/(1.25*len+.001))*255;d[k+3]=255}
 for(let i=0;i<420;i++){const x=r()*W|0,y=r()*H|0,k=(y*W+x)*4,b=90+r()*165;d[k+1]=b;if(r()<.16)for(const[a,c]of[[1,0],[-1,0],[0,1],[0,-1]])d[(((y+c+H)%H)*W+(x+a+W)%W)*4+1]=b*.5}
 const t=new T.DataTexture(d,W,H);t.wrapS=T.RepeatWrapping;t.wrapT=T.MirroredRepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.anisotropy=2;t.needsUpdate=true;return t}
// clouds: red is how much light they take, green is ink, alpha is the cloud
function clouds(seed,n,big){const W=2048,H=512,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d',{willReadFrequently:true}),r=rng(seed);
 const one=(cx,cy,w,h,sd)=>{const q=rng(sd),m=9+(w/34|0),top=[];for(let i=0;i<=m;i++){const u=i/m,e=Math.sin(u*Math.PI)**.6;top.push([cx-w/2+u*w+(q()-.5)*w/m*.7,cy-h*e*(.35+q()*.65)*(1-.35*Math.abs(u-.4))])}
  const puff=(k,dx,dy,v)=>{g.fillStyle=v;for(let i=0;i<=m;i++){const[x,y]=top[i],R=(cy-y)*.42+w/m*.75;g.beginPath();g.ellipse(x+dx*R,y+R*.5+dy*R,R*k*1.25,R*k*.86,0,0,TAU);g.fill()}};
  const body=new Path2D();body.moveTo(cx-w*.62,cy+2);for(let i=0;i<=m;i++){const[x,y]=top[i];body.lineTo(x,y+(cy-y)*.3)}body.lineTo(cx+w*.66,cy);body.quadraticCurveTo(cx+w*.2,cy+h*.26,cx-w*.1,cy+h*.13);body.quadraticCurveTo(cx-w*.35,cy+h*.2,cx-w*.62,cy+2);body.closePath();
  puff(1.05,0,0,'rgb(40,255,0)');g.fillStyle='rgb(58,0,0)';g.fill(body);puff(.97,0,.03,'rgb(66,0,0)');puff(.86,-.10,-.06,'rgb(120,0,0)');puff(.66,-.18,-.14,'rgb(185,0,0)');puff(.4,-.26,-.22,'rgb(245,0,0)');
  g.globalCompositeOperation='source-atop';g.lineCap='round';for(let i=0;i<w/4.2;i++){const u=q(),x=cx-w*.55+u*w*1.1,y=cy-h*.5*q()*q()+h*.16,l=14+q()*w*.13;g.strokeStyle=q()<.75?'rgb(40,255,0)':'rgb(170,0,0)';g.lineWidth=.8+q()*1.9;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+l/2,y-2-q()*4,x+l,y+q()*2);g.stroke()}
  for(let i=0;i<=m;i++){const[x,y]=top[i],R=(cy-y)*.42+w/m*.75;g.strokeStyle='rgb(40,255,0)';for(let j=0;j<4;j++){g.lineWidth=.8+q()*1.3;const a0=.15+q()*.5;g.beginPath();g.ellipse(x,y+R*.5,R*(1.2-j*.17),R*(.83-j*.12),0,-a0-.5,a0*.6);g.stroke()}}g.globalCompositeOperation='source-over'};
 for(let i=0;i<n;i++){const x=(i+.2+r()*.6)/n*W,y=big?H*(.5+r()*.42):H*(.25+r()*.68),k=r(),w=(big?300:120)+k*(big?420:330),h=(big?70:18)+k*(big?95:34),s=r()*1e6|0;for(const d of[-W,0,W])one(x+d,y,w,h,s)}
 const t=new T.CanvasTexture(c);t.wrapS=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.anisotropy=2;t.onUpdate=()=>{t.source.data={width:W,height:H};c.width=c.height=1;t.onUpdate=null};return t}
export function makeSky(U,NOISE){const u={uN:U.uN,time:U.time,uS:{value:strokes()},c1:{value:clouds(31,13,0)},c2:{value:clouds(92,6,1)},A:{value:new T.Color()},B:{value:new T.Color()},C:{value:new T.Color()},K:{value:new T.Color()},cL:{value:new T.Color()},cD:{value:new T.Color()},mC:{value:new T.Color()},sun:{value:new T.Vector3(0,.2,.1)},moon:{value:new T.Vector3(0,-1,.05)},night:{value:0},camx:{value:0},cov:{value:1}};
 const m=new T.Mesh(new T.SphereGeometry(200,32,16),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:u,vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w*.99999;}',
 fragmentShader:`varying vec3 d;uniform sampler2D uS,c1,c2;uniform vec3 A,B,C,K,cL,cD,mC,sun,moon;uniform float time,night,camx,cov;${NOISE}
 void main(){vec3 n=normalize(d);vec2 s=vec2(atan(n.x,-n.z),n.y);float a=distance(s,sun.xy),near=exp(-max(a-sun.z,0.)*3.2)*step(-.2,sun.y),mo=distance(s,moon.xy),mn=exp(-max(mo-moon.z,0.)*5.);
 float t=clamp((1.-smoothstep(-.02,.36,s.y))*.66+near*.62+mn*.3*night,0.,1.);vec3 col=mix(A,B,t);vec2 q=texture2D(uS,vec2(s.x*.74+.5,s.y*1.9)).rg;float w=(1.-t)*.92,fw=fwidth(q.x)+.02;col=mix(col,mix(K,A*.42,.6),(1.-smoothstep(w-fw,w+fw,q.x))*.8);
 col+=q.y*night*smoothstep(.08,.2,s.y)*vec3(.9,1.,1.2)*(.55+.45*sin(time*2.+s.x*90.));
 float e=fwidth(a)+1e-4,in1=1.-smoothstep(sun.z-e,sun.z+e,a),an=floor(atan(s.y-sun.y,s.x-sun.x)*38.);float ray=step(1.-.55*smoothstep(sun.z*.55,sun.z,a),h21(vec2(an,2.)))*step(sun.z*(.62+.33*h21(vec2(an,5.))),a);col=mix(col,mix(C,K,ray*.75),in1);col=mix(col,K,1.-smoothstep(0.,.004+e,abs(a-sun.z-.003)));
 float me=fwidth(mo)+1e-4,im=1.-smoothstep(moon.z-me,moon.z+me,mo);float cr=smoothstep(.5,.62,vn((s-moon.xy)*70.+9.))*.35+smoothstep(-.4,1.,((s.x-moon.x)+(moon.y-s.y))/moon.z)*.35;col=mix(col,mC*(1.-cr),im);col+=mC*.22*exp(-max(mo-moon.z,0.)*22.)*night*(1.-im);
 vec4 k1=texture2D(c1,vec2(s.x*.62+time*.0011+camx*.0009,(s.y-.05)*2.5)),k2=texture2D(c2,vec2(s.x*.46+.3+time*.0032+camx*.0022,(s.y-.015)*2.7));
 float on=step(.02,s.y)*cov;k1.a*=on*step(s.y,.45);k2.a*=on*step(s.y,.385);
 for(int i=0;i<2;i++){vec4 k=i==0?k1:k2;float L=k.r*(.62+near*.7+mn*.8*night);vec3 cc=mix(cD,cL,clamp(L,0.,1.4));cc=mix(cc,mix(K,cD,.35),k.g*.85);cc=mix(cc,col,i==0?.38:.06);col=mix(col,cc,k.a);}
 col=mix(col,B,exp(-max(s.y,0.)*26.)*.55);gl_FragColor=vec4(col,1.);}`}));m.renderOrder=5;m.frustumCulled=false;m.layers.enable(1);return{mesh:m,u}}
// ---- the weather, moved on the graphics card. One set per kind; amount says how much of it is in the air
const KIND={salt:0,rain:1,drip:2,spore:3,snow:4,ember:5};
export function makeAir(scene,U,NOISE){const sets={},wind={value:1},cx={value:0};
 const get=(k,n)=>sets[k]||=(()=>{const g=new T.InstancedBufferGeometry(),q=new T.PlaneGeometry(1,1),r=rng(5+KIND[k]);g.index=q.index;g.setAttribute('position',q.attributes.position);g.setAttribute('uv',q.attributes.uv);const s=new Float32Array(n*4);for(let i=0;i<n*4;i++)s[i]=r();g.setAttribute('s',new T.InstancedBufferAttribute(s,4));g.instanceCount=n;const u={uN:U.uN,time:U.time,wind,cx,amt:{value:0},col:{value:new T.Color(1,1,1)},op:{value:.8}};
  const m=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:u,vertexShader:`#define KIND ${KIND[k]}\nattribute vec4 s;uniform float time,wind,cx,amt;varying vec2 u;varying float f;
  float wr(float x){return cx+(fract((x-cx)/24.+.5)-.5)*24.;}
  void main(){u=uv;f=1.;float t=time,i=s.x*97.+s.w*31.;vec3 p=vec3(0.,0.,-7.+s.z*12.5);vec2 z;float r=0.;
  #if KIND==1
   if(s.y>.8){float T1=t/.34+s.x*9.,e=fract(T1),k=floor(T1);p.x=wr(fract(sin(k*12.9+i*78.2)*437.58)*24.);p.z=-6.+fract(sin(k*39.3+i*11.7)*937.51)*9.4;p.y=.03+.05*e;z=vec2(.05+.24*e,.05*(1.-e));f=.8;}else{float q=(1.2+wind)*.14;p.y=(1.-fract(s.y*1.25+t*(1.75+s.w*.6)))*9.;p.x=wr(s.x*24.+p.y*q);r=-q*.95;z=vec2(.013,.55+s.w*.5);f=.55+.4*s.z;}
  #elif KIND==4
   p.y=(1.-fract(s.y+t*(.11+s.w*.09)))*8.;p.x=wr(s.x*24.-t*(.6+s.w)*wind*2.+sin(t*1.3+i)*.35);r=t*(s.w-.5)*3.+i;z=vec2(.028+s.w*.045);
  #elif KIND==5
   p.y=fract(s.y+t*(.07+s.w*.1))*6.;p.x=wr(s.x*24.+t*(.5+s.w*1.4)*wind+sin(t*2.1+i)*.3+sin(t*.7+p.y*2.)*.4);r=t*3.+i;f=(.45+.55*sin(t*9.+i*2.4))*(1.-p.y/6.);z=vec2(.02+s.w*.03,.014+s.w*.018)*(.5+f);
  #elif KIND==3
   p.y=.2+fract(s.y+sin(t*.13+i)*.08)*6.;p.x=wr(s.x*24.+t*(.2+s.w*.5)*wind+sin(t*.7+i*1.7)*.6);z=vec2(.016+s.w*.028)*(.35+max(0.,sin(t*(.6+s.w)+i*3.1)));
  #elif KIND==2
   if(s.y<.3){p.y=(1.-fract(s.y*3.3+t*(1.1+s.w*.4)))*11.;p.x=wr(s.x*24.);z=vec2(.016,.34+s.w*.3);}else{p.y=(1.-fract(s.y+t*(.05+s.w*.06)))*8.;p.x=wr(s.x*24.+sin(t*.6+i)*.3);z=vec2(.012+s.w*.022);}
  #else
   p.y=(1.-fract(s.y+t*(.03+s.w*.05)))*6.5;p.x=wr(s.x*24.+t*(1.2+s.w*3.)*wind+sin(t*.9+i)*.5);r=.2*sin(t*2.+i);float q=.5+s.w*1.2;z=vec2(.045*q*(1.+wind),.013*q);f=.35+.65*s.z;
  #endif
   z*=step(s.w*.999,amt)*smoothstep(0.,.05,amt);vec2 c=position.xy*z;c=vec2(c.x*cos(r)-c.y*sin(r),c.x*sin(r)+c.y*cos(r));gl_Position=projectionMatrix*viewMatrix*vec4(p+vec3(c,0.),1.);}`,fragmentShader:'varying vec2 u;varying float f;uniform vec3 col;uniform float op;void main(){gl_FragColor=vec4(col,op*f*smoothstep(.5,.3,abs(u.x-.5)));}'}));m.frustumCulled=false;m.renderOrder=20;scene.add(m);return{m,u}})();
 const N={salt:170,rain:330,drip:110,spore:160,snow:250,ember:90},COL={salt:[1,.9,.72,.8],rain:[.62,.78,.95,.5],drip:[.7,.9,1,.7],spore:[.85,1.05,.35,.9],snow:[1,.97,1,.95],ember:[7,2,.3,1]};
 return{set(k,a,c){const q=get(k,N[k]);q.u.amt.value=a;q.m.visible=a>.01;const v=c||COL[k];q.u.col.value.setRGB(v[0],v[1],v[2]);q.u.op.value=v[3]??COL[k][3]},off(){for(const k in sets){sets[k].u.amt.value=0;sets[k].m.visible=false}},wind,cx}}
