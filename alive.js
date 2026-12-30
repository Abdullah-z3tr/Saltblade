// The world answers him: grass that stays cut, crates and drying racks that break, flags that lose their pole,
// crows that leave when he comes near, small stories in the distance, and one hidden place for the curious.
import * as T from 'three';
const G=15,rnd=Math.random,dist=Math.abs;
const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
// ---- a handful of small drawings on one sheet, thrown about as falling pieces: one draw call for all of them
const BITS=['plank','splinter','salt','bone','blade','clay','rope','rag'];
function bitSheet(){const[c,g]=canvas(512,256),r=rng(5);BITS.forEach((n,i)=>{g.save();g.translate(64+i%4*128,64+(i>>2)*128);
  if(n==='plank'){solid(g,P('M-50 -13L44 -17L51 -4L38 14L-46 15L-54 4Z'),'#6a4a34',4);for(let k=0;k<5;k++)pen(g,-44,-9+k*5,42,-11+k*5,1.8,2)}
  else if(n==='splinter'){solid(g,P('M-52 -3L10 -10L52 2L8 7Z'),'#7d5a3c',3.4);pen(g,-36,-2,36,-1,1.8)}
  else if(n==='salt'){solid(g,P('M-30 22L-38 -6L-12 -32L20 -28L38 -2L26 24Z'),'#f4ecea',4.4);g.fillStyle='#8fa9bd';g.fill(P('M20 -28L38 -2L26 24L6 22L8 -8Z'));hatch(g,P('M8 -26L38 -2L26 24L2 22Z'),[0,-30,40,54],.9,7,2.4,r,INK,30)}
  else if(n==='bone'){pen(g,-46,0,44,0,6);for(let k=0;k<7;k++){pen(g,-30+k*10,0,-38+k*10,-19+Math.abs(k-3)*3,3.4,4);pen(g,-30+k*10,0,-38+k*10,19-Math.abs(k-3)*3,3.4,-4)}solid(g,P('M38 -13L58 0L38 13L28 0Z'),'#efe5cd',3);g.fillStyle=INK;g.fillRect(42,-3,5,5)}
  else if(n==='blade'){for(let k=0;k<6;k++)pen(g,-30+k*3,24,-6+k*9+r()*8,-44+r()*16,4.4,9,k%3===1?'#a4462f':INK)}
  else if(n==='clay'){solid(g,P('M-34 18L-26 -20L14 -34L36 -6L18 26Z'),'#a5704f',4.4);pen(g,-24,-8,28,-16,3.4,4);hatch(g,P('M4 -28L36 -6L18 26L-4 22Z'),[-6,-34,44,62],.9,7,2.4,r,INK,30)}
  else if(n==='rope'){for(let k=0;k<3;k++)pen(g,-44,k*3-3,44,6-k*4,4,18-k*9,k%2?'#8d6a42':INK)}
  else{solid(g,P('M-44 -20L34 -28L48 6L18 24L-6 12L-30 26Z'),'#a01a2c',4);for(let k=0;k<5;k++)pen(g,-34+k*15,-20,-38+k*17,16,2.4,3)}
  g.restore()});return c}
const BIRDS=4;function crowSheet(){const[c,g]=canvas(512,128);const body=(o='')=>solid(g,P('M-30 6C-22 -14 4 -20 20 -12C28 -22 42 -20 43 -10L56 -5L42 0C38 14 14 22 -8 16L-44 26L-38 12Z'+o),INK,2.4,'#c9b8a4');
 for(let i=0;i<BIRDS;i++){g.save();g.translate(64+i*128,72);if(i<2){g.save();if(i===1){g.rotate(.5);g.translate(4,2)}body();g.restore();pen(g,-2,16,-4,38,3.4);pen(g,8,15,8,38,3.4);g.fillStyle='#ffb54a';g.fillRect(i?33:31,i?4:-13,4,4)}
  else{body();const u=i===2?-1:1,w=P(`M-14 -6C-30 ${u*34} -44 ${u*50} -58 ${u*56}L-30 ${u*48}L-26 ${u*58}L-10 ${u*44}L-2 ${u*52}C8 ${u*30} 14 ${u*10} 12 -8Z`);solid(g,w,INK,2.4,'#c9b8a4')}g.restore()}return c}
const texOf=c=>{const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=2;return t};
// many flat drawings in one mesh, each moved by hand
function quads(n,map,cols,rows,self=.42){const g=new T.BufferGeometry(),p=new T.BufferAttribute(new Float32Array(n*12),3).setUsage(T.DynamicDrawUsage),u=new T.BufferAttribute(new Float32Array(n*8),2).setUsage(T.DynamicDrawUsage),q=new Float32Array(n*12),ix=[];for(let i=0;i<n;i++){ix.push(i*4,i*4+1,i*4+2,i*4+1,i*4+3,i*4+2);for(let j=0;j<4;j++)q[i*12+j*3+2]=1}g.setAttribute('position',p);g.setAttribute('uv',u);g.setAttribute('normal',new T.BufferAttribute(q,3));g.setIndex(ix);
 const m=new T.Mesh(g,new T.MeshLambertMaterial({map,alphaTest:.5,side:T.DoubleSide,emissive:0xffffff,emissiveMap:map,emissiveIntensity:self}));m.frustumCulled=false;m.castShadow=true;m.layers.enable(1);
 m.userData.put=(i,x,y,z,s,a,c,f=1,sq=1)=>{const co=Math.cos(a)*s,si=Math.sin(a)*s;for(let j=0;j<4;j++){const lx=(j&1)-.5,ly=(j>>1)-.5;p.setXYZ(i*4+j,x+(lx*co-ly*si)*f,y+(lx*si+ly*co)*sq,z);u.setXY(i*4+j,(c%cols+(j&1))/cols,1-((c/cols|0)+1-(j>>1))/rows)}p.needsUpdate=u.needsUpdate=true};m.userData.hide=i=>{for(let j=0;j<4;j++)p.setXYZ(i*4+j,0,-9,0);p.needsUpdate=true};for(let i=0;i<n;i++)m.userData.hide(i);return m}
// the hero is drawn with a fine nib, so his world is too; then dirt and shade go over the finished drawing
const sl=(g,p,c,w=3,e)=>solid(g,p,c,w*.56,e),pn=(g,a,b,c,d,w=3,q,k)=>pen(g,a,b,c,d,w*.66,q,k);
const grime=(g,r,dark=.5)=>{const c=g.canvas,W=c.width,H=c.height,k=g.getTransform().a;g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-atop';let q=g.createLinearGradient(W*.2,0,W,H*.35);q.addColorStop(0,'rgba(14,8,20,0)');q.addColorStop(1,`rgba(14,8,20,${dark})`);g.fillStyle=q;g.fillRect(0,0,W,H);q=g.createLinearGradient(0,H*.45,0,H);q.addColorStop(0,'rgba(20,8,12,0)');q.addColorStop(1,`rgba(20,8,12,${dark*1.2})`);g.fillStyle=q;g.fillRect(0,0,W,H);
 for(let i=0;i<130;i++){const x=W*(.38+r()*.62),y=H*r(),l=(5+r()*13)*k;pen(g,x,y,x-l*.62,y+l,1.1*k*(.6+r()),1,'rgba(12,7,12,.42)')}for(let i=0;i<90;i++){const x=W*r(),y=H*r(),z=k*(.5+r()*1.3);g.fillStyle=r()<.6?'rgba(12,8,12,.38)':'rgba(240,226,204,.30)';g.fillRect(x,y,z*(1+r()*2),z)}g.restore()};
// ---- things that break: [width, height, blows it takes, pieces, drawing]
const THINGS={
 crate:{w:1.7,h:1.7,hp:1,bits:['plank','plank','splinter','salt','salt','splinter'],snd:'wood',draw(g,r){sl(g,P('M-34 0L-36 -46L32 -49L35 -2Z'),'#6a4a34',4.4);for(let i=1;i<4;i++)pn(g,-35,-i*12,33,-i*12-2,3,1);sl(g,P('M-38 -44L-30 -45L-29 2L-37 2Z'),'#7d5a3c',3);sl(g,P('M26 -47L35 -48L37 0L28 0Z'),'#7d5a3c',3);pn(g,-28,-6,26,-42,4);sl(g,P('M-32 -47C-20 -66 -6 -74 2 -72C16 -70 24 -58 31 -49Z'),'#f4ecea',3.4);for(let i=0;i<6;i++)pn(g,4+i*4,-66+i*3,10+i*4,-51,2.4,2,ASH)}},
 rack:{w:3,h:2.7,hp:2,bits:['splinter','bone','bone','rope','plank','bone','splinter'],snd:'wood',draw(g,r){for(const s of[-1,1]){pn(g,s*56,2,s*44,-118,8,2,'#4a3222');pn(g,s*34,2,s*50,-118,8,-2,'#4a3222')}pn(g,-62,-112,62,-114,7,3,'#4a3222');pn(g,-52,-72,52,-73,4,6,'#8d6a42');for(let k=0;k<7;k++){const x=-46+k*15,y=k%2?-70:-110,l=30+r()*9;pn(g,x,y,x+2,y+l,3.4,2);for(let i=1;i<6;i++)pn(g,x-7+i*.6,y+i*5+2,x+9-i*.6,y+i*5,2.2,0,i%2?INK:'#d8ccb0');sl(g,P(`M${x-6} ${y+l}l8 14l7 -14Z`),'#e6dabf',2.6)}}},
 sack:{w:2,h:1.4,hp:1,bits:['rag','salt','salt','salt','rope'],snd:'salt',draw(g,r){const s=(x,y,k,c)=>{const p=P(`M${x-26*k} ${y}C${x-36*k} ${y-26*k} ${x-20*k} ${y-42*k} ${x-5*k} ${y-42*k}L${x-9*k} ${y-54*k}L${x+8*k} ${y-54*k}L${x+5*k} ${y-42*k}C${x+24*k} ${y-40*k} ${x+34*k} ${y-22*k} ${x+27*k} ${y}Z`);sl(g,p,c,4);pn(g,x-7*k,y-43*k,x+7*k,y-43*k,4,0,'#a3182a');for(let i=0;i<6;i++)pn(g,x+(4+i*4)*k,y-36*k+i*3,x+(6+i*4)*k,y-6,2.4,4)};s(20,0,.95,'#a08d74');s(-17,0,1.08,'#b8a489');pn(g,-34,-2,36,-1,3)}},
 cairn:{w:1.6,h:1.9,hp:1,bits:['salt','salt','salt','clay'],snd:'salt',draw(g,r){let y=0;for(const[w,h]of[[34,20],[27,17],[20,15],[14,12],[8,10]]){const x=(r()-.5)*8;sl(g,P(`M${x-w} ${y}C${x-w-4} ${y-h*.6} ${x-w*.6} ${y-h} ${x} ${y-h}C${x+w*.7} ${y-h} ${x+w+3} ${y-h*.5} ${x+w} ${y}Z`),y?'#e6dcd8':'#cfc2c4',4);hatch(g,P(`M${x+w*.1} ${y-h}C${x+w*.7} ${y-h} ${x+w+3} ${y-h*.5} ${x+w} ${y}L${x+w*.2} ${y}Z`),[x,y-h,w,h],1,6,2.2,r,INK,24);y-=h-1}pn(g,0,y,6,y-16,3);sl(g,P(`M5 ${y-16}l15 4l-13 6Z`),'#a3182a',2)}}};
const chalk=(g,r)=>{// two children drew themselves here, before the sea went
 const w=P('M-104 0L-108 -62L-84 -78L-60 -70L-34 -96L4 -90L30 -100L62 -78L84 -84L104 -48L108 0Z');sl(g,w,'#6d5a5e',5);g.save();g.clip(w);for(let i=0;i<30;i++){const x=-104+r()*200,y=-r()*96;pn(g,x,y,x+16+r()*22,y-1,2.4,0,r()<.5?INK:'#8a7478')}
 const C='#f7efe2',L=(a,b,c,d,b2=0,k=3)=>pn(g,a,b,c,d,k,b2,C),boy=(x,h)=>{g.strokeStyle=C;g.lineWidth=2.6;g.beginPath();g.arc(x,-h-7,7,0,7);g.stroke();L(x,-h,x,-h*.45);L(x,-h*.45,x-7,-4);L(x,-h*.45,x+7,-4)};boy(-30,46);boy(4,34);L(-30,-36,-14,-30);L(4,-26,-12,-30);
 // one sword between them, bigger than both
 L(-13,-30,-13,-80,0,7);L(-21,-38,-5,-38);g.strokeStyle=C;g.lineWidth=2.6;g.beginPath();g.arc(66,-62,9,0,7);g.stroke();for(let i=0;i<8;i++){const a=i/8*6.3;L(66+Math.cos(a)*13,-62+Math.sin(a)*13,66+Math.cos(a)*19,-62+Math.sin(a)*19,0,2)}for(let i=0;i<4;i++)L(34+i*15,-20,48+i*15,-20,i%2?-7:7);L(46,-8,64,-8,-8);L(46,-8,64,-8,8);L(64,-8,71,-13);L(64,-8,71,-3);g.restore();pn(g,-60,-70,-52,-30,3,6);pn(g,62,-78,70,-44,3,-6)};
const boat=(g,r)=>{sl(g,P('M-86 -8C-70 6 60 8 92 -30L104 -66L84 -48C40 -34 -40 -32 -92 -46Z'),'#5b3f2a',5);for(let i=0;i<4;i++)pn(g,-86+i*3,-38+i*10,88-i*8,-46+i*13,2.6,9);for(let i=0;i<7;i++)pn(g,-64+i*22,-34,-60+i*20,-2,3,2);
 for(const[x,h,a]of[[-34,74,-.14],[-6,56,.12]]){g.save();g.translate(x,-34);g.rotate(a);sl(g,P(`M-6 0L-5 ${-h}L0 ${-h-9}L6 ${-h}L6 0Z`),'#a07a4e',3.4);pn(g,-15,-16,15,-17,6,0,'#4a3222');pn(g,0,-24,0,-h+6,2);g.restore()}
 pn(g,38,-40,38,-86,5,0,'#4a3222');pn(g,38,-86,56,-84,4);sl(g,P('M48 -82L64 -82L61 -58L51 -58Z'),'#ffb54a',3.4);sl(g,P('M46 -82L56 -92L66 -82Z'),INK,2);strands(g,-80,-10,20,-88,8,30,6,r,3)};
const mound=(g,r)=>{const p=P('M-104 6C-86 -34 -62 -44 -48 -78C-34 -100 -12 -98 4 -104C24 -98 32 -74 52 -64C74 -50 88 -24 106 6Z');sl(g,p,'#f1e8e4',5);g.fillStyle='#9fb0c2';g.fill(P('M4 -104C24 -98 32 -74 52 -64C74 -50 88 -24 106 6L42 6C50 -30 26 -60 4 -104Z'));hatch(g,P('M4 -104C24 -98 32 -74 52 -64C74 -50 88 -24 106 6L36 6C44 -30 22 -60 4 -104Z'),[0,-104,106,110],1,9,3,r,INK,46);
 // the crack that gives it away, and the tip of a prow
 pn(g,-22,-84,-34,-52,6,6,'#ff9a3c');pn(g,-34,-52,-20,-30,5,-6,'#ffb54a');pn(g,-20,-30,-30,-6,4,4,'#ff9a3c');sl(g,P('M74 -34L98 -66L92 -28Z'),'#5b3f2a',4)};
const caravan=(g,r)=>{for(let i=0;i<9;i++){const x=-180+i*42+r()*9,h=46+r()*14,m=i>2&&i<6;solid(g,P(`M${x-10} 0C${x-12} ${-h*.5} ${x-8} ${-h} ${x} ${-h-9}C${x+8} ${-h} ${x+12} ${-h*.5} ${x+11} 0Z`),INK,1);if(m)pen(g,x,-h*.7,x+4,-78,4)}solid(g,P('M-66 -76L64 -80L68 -92L-68 -88Z'),INK,1);pen(g,-190,-50,-202,-66,4);g.fillStyle='#ffb54a';g.fillRect(-208,-66,11,15)};

export function makeAlive({scene,U,lamps}){
 const bits=[],BN=52,bitM=quads(BN,texOf(bitSheet()),4,2),crowM=quads(18,texOf(crowSheet()),BIRDS,1,.2),hop=(()=>{const[c,g]=canvas(384,128);for(let i=0;i<3;i++){g.save();g.translate(64+i*128,100);const y=[-22,-14,-34][i];// a salt jerboa: ears, long feet, a tail with a white flag
   pen(g,-20,y+4,-58,[6,-30,-12][i]+y,3.4,[-16,18,8][i]);solid(g,P(`M-66 ${[6,-30,-12][i]+y-6}l14 -3l2 12l-16 2Z`),PAPER,2.4);solid(g,P(`M-26 ${y+12}C-32 ${y-14} -4 ${y-26} 12 ${y-14}C18 ${y-26} 38 ${y-24} 42 ${y-8}C44 ${y+2} 26 ${y+4} 20 ${y+2}C18 ${y+16} -8 ${y+24} -26 ${y+12}Z`),'#efe3d2',3.6);for(const s of[0,9])solid(g,P(`M${16+s} ${y-20}C${6+s} ${y-46} ${16+s} ${y-56} ${22+s} ${y-54}C${28+s} ${y-44} ${26+s} ${y-28} ${25+s} ${y-20}Z`),'#d9a58c',3);g.fillStyle=INK;g.fillRect(29,y-14,6,6);pen(g,-10,y+16,[-16,-26,-38][i],[0,-2,4][i],5,-6);pen(g,[-16,-26,-38][i],[0,-2,4][i],[10,2,-52][i],[0,0,12][i],5);g.restore()}return quads(1,texOf(c),3,1,.5)})();
 bitM.visible=crowM.visible=hop.visible=false;scene.add(bitM,crowM,hop);
 let W=null,cur=null,flare=0,flareX=0,time=0,found=()=>{},rare=null;const crows=[];
 const say=(n,...a)=>W?.sound?.[n]?.(...a);
 const toss=(kind,x,y,z,o={})=>{if(bits.length>=BN)bits.shift();const d=o.dir||0;bits.push({c:BITS.indexOf(kind),x,y,z,vx:(rnd()-.5)*4+d*(1.6+rnd()*4.4),vy:(o.up??4)*(.5+rnd()*.8),a:rnd()*6,va:(rnd()-.5)*17,s:(o.s||.55)*(.65+rnd()*.7),t:0,l:7+rnd()*4,n:0});bitM.visible=true};
 // ---- what each place holds. Only the first one is dressed until this stage is approved
 const PLACE={pans(g,k){
   const X=(list,kind,z,s=1)=>{const o=THINGS[kind],at=list.map((x,i)=>[x,Array.isArray(z)?z[i%z.length]:z,s*(.92+(i*37%17)/100),i%2?-1:1]),e=k.cards(g,{w:o.w,h:o.h,px:72,lum:.9,draw:q=>{o.draw(q,rng(o.w*31|0));grime(q,rng(7))},at});at.forEach((a,i)=>g.userData.things.push({e,i,o,x:a[0],z:a[1],h:o.h*.7*a[2],hp:o.hp}))};
   X([-43,-51.3,-58.9,-65,-72.6,-20,6.6],'crate',[-1.15,-1.4]);X([-50.4,-61.9,-76.4,-9],'rack',[-1.75,-1.5]);X([-39.9,-52.4,-60,-71.4,-78.3,-30.5],'sack',[-1.05,-1.25]);X([-45.2,-56.8,-63.4,-70.1,-75.3,-5.4],'cairn',[-.95,-1.2]);
   k.cards(g,{w:4.6,h:2.3,px:80,lum:.95,draw:q=>{chalk(q,rng(12));grime(q,rng(9),.34)},at:[[-54.6,-3.05,1]]});
   // far away somebody carries another lid. They stop when he fights
   const far=k.cards(g,{w:9.4,h:2.3,px:44,dark:0x180c14,draw:q=>caravan(q,rng(19)),at:[[0,-12.4,.8]]});g.userData.far=far;far.position.x=-46;
   // and at night something much bigger walks behind the mountains
   const big=k.matte(g,{z:-52,w:26,h:19,px:16,x0:-13,x1:13,lum:.55,draw(q,w){q.translate(w/2,30);q.scale(.92,.95);k.colossus(q,rng(6))}});big.visible=false;g.userData.big=big;
   // the hidden place
   const s={x:-67.2,z:-1.75,hp:3};k.cards(g,{w:4.8,h:2.4,px:84,self:.62,draw:q=>{boat(q,rng(3));grime(q,rng(5),.3)},at:[[s.x,s.z-.12,.92]]});s.e=k.cards(g,{w:4.6,h:2.6,px:80,self:.5,draw:q=>{mound(q,rng(8));grime(q,rng(6),.26)},at:[[s.x,s.z,1]]});g.userData.secret=s;
   const P0=g.userData.perch=[];for(const[x,z]of[[-41.4,-3.2],[-48.6,-3.6],[-60.4,-3.1],[-71.8,-3.4],[-36,-3.3],[-24,-3.1],[-14.6,-3.4],[3.4,-3.2]])P0.push([x,4.18,z]);for(const x of[-57.6,-55.4,-34.2,-31.9,-78.3,4.8])P0.push([x,4.42,-6.4]);for(const x of[-46.6,-64.4,-30.2,-81.8])P0.push([x,1.62,-4.3]);P0.push([-54.6,1.98,-3],[-53.6,1.72,-3],[-67.4,2.05,-1.7],[-66.5,1.6,-1.7]);
   g.userData.rare={from:-58.2,to:s.x}}};
 // a card disappears by folding all its corners into one; it comes back from the copy
 const fold=(e,i)=>{const p=e.geometry.attributes.position;e.userData.was||=p.array.slice();for(let j=1;j<4;j++)p.setXYZ(i*4+j,p.getX(i*4),p.getY(i*4),p.getZ(i*4));p.needsUpdate=true};
 const unfold=e=>{for(const[k,n]of[['was','position'],['wasU','uv']])if(e.userData[k]){e.geometry.attributes[n].array.set(e.userData[k]);e.geometry.attributes[n].needsUpdate=true;e.userData[k]=null}};
 function breakIt(b,dir,k){b.gone=1;fold(b.e,b.i);for(const n of b.o.bits)for(let j=0;j<(k>1.3?2:1);j++)toss(n,b.x+(rnd()-.5)*b.o.w*.5,.25+rnd()*b.h,b.z+rnd()*.5,{dir,up:3.4+k*2.4,s:n==='plank'?.95:n==='bone'?.7:.55});W.pix.spray('salt',b.x,b.h*.5,18,{dir,v:150,up:120,size:2});W.burst(b.x,b.h*.5,b.z,10,{kind:'dust',v:4,up:2.4});W.kick(b.x,.5);b.o.snd==='wood'?say('wood',1):say('crumble')}
 function open(s,dir){s.gone=1;fold(s.e,0);for(let i=0;i<20;i++)toss('salt',s.x+(rnd()-.5)*3,.3+rnd()*1.8,s.z+rnd()*.7,{dir:dir*.4,up:7,s:.7});W.burst(s.x,.6,-1,40,{kind:'paper',v:7,up:5});W.pix.spray('salt',s.x,1.2,70,{v:220,up:180,size:3});W.kick(s.x,1.5);W.wave(s.x,1,1);say('slam');say('crumble');found(s)}
 // ---- his blade passed here. id is one per swing, so a thing is hurt once by each
 function strike(x,r,y,dir,k=1,low=0,id=null){if(!cur)return;const u=cur.userData;let cut=0;
  if(y<2.1||low)for(const m of u.grass||[]){const p=m.e.geometry.attributes.position,q=m.e.geometry.attributes.uv;m.cut||=new Set();m.at.forEach((a,i)=>{if(m.cut.has(i)||dist(a[0]-x)>r+.3||a[1]<-2.5||a[1]>2.7)return;m.cut.add(i);m.e.userData.was||=p.array.slice();m.e.userData.wasU||=q.array.slice();const v=.2+rnd()*.22,h=m.h*(a[2]||1);for(const j of[2,3]){p.setY(i*4+j,h*v);q.setY(i*4+j,v)}p.needsUpdate=q.needsUpdate=true;if(cut++<4)toss('blade',a[0],h*.4,a[1]+.05,{dir,up:3.6,s:.55*(a[2]||1)+.2})})}
  if(cut){W.burst(x,.35,.4,Math.min(16,cut*4),{kind:'ink',dir,v:3.6,up:3,size:.8,life:.8});say('snip')}
  for(const b of u.things||[]){if(b.gone||b.id===id&&id||dist(b.x-x)>r+.35||y>b.h+1.5)continue;b.id=id;b.hp-=k>1.3?2:1;if(b.hp<=0)breakIt(b,dir,k);else{for(let i=0;i<3;i++)toss(b.o.bits[i],b.x,b.h*.7,b.z+.1,{dir,up:4});say('wood',.6)}}
  const s=u.secret;if(s&&!s.gone&&!hero.busy&&s.id!==id&&dist(s.x-x)<r+.8&&y<2.6){s.id=id;s.hp-=k>1.3?2:1;if(s.hp<=0)open(s,dir);else{for(let i=0;i<6;i++)toss('salt',s.x+(rnd()-.5)*2,.4+rnd()*1.2,s.z+.2,{dir,up:5});W.pix.spray('fire',s.x-.6,1,14,{v:90,up:60});say('crumble');say('clang')}}
  for(const f of u.fires||[])if(dist(f-x)<r*.7&&time-(f===flareX?flare:-9)>.35&&y>.6){flare=time;flareX=f;W.pix.spray('fire',f,2.5,34,{dir,v:210,up:90,size:3});for(let i=0;i<3;i++)W.pix.fx('flame',f+dir*(.5+rnd()*1.9),.05,{life:.7+rnd()*.8});say('fire')}
  const c=u.cloth;if(c&&(k>1.3||y>1.9))c.list.forEach(([fx,fy,fz],i)=>{if(c.cut.has(i)||fz<-5||dist(fx+.5-x)>r+.2)return;c.cut.add(i);const a=c.e.geometry.attributes.cutT,n=a.count/c.list.length;for(let j=0;j<n;j++)a.array[i*n+j]=time;a.needsUpdate=true;toss('rag',fx+.3,fy-.4,fz,{dir,up:3});say('slice',.3)});
  scare(x,5.2+k)}
 // ---- crows
 const seat=c=>{const L=(cur?.userData.perch||[]).filter(p=>!crows.some(o=>o!==c&&o.p===p)&&dist(p[0]-W.cam.position.x)<19&&dist(p[0]-hero.x)>(c.t?7:3));return L[rnd()*L.length|0]};
 const scare=(x,r)=>{for(const c of crows)if(c.s==='sit'&&dist(c.x-x)<r){c.s='up';c.w=dist(c.x-x)*.045+rnd()*.12;c.d=c.x>x?1:-1}};
 function flock(n){crows.length=0;for(let i=0;i<n;i++){const c={s:'gone',t:0,w:0,x:0,y:-9,z:0,f:1,h:rnd()*9};const p=seat(c);if(p){c.p=p;[c.x,c.y,c.z]=p;c.x+=(rnd()-.5)*.2;c.s='sit';c.f=rnd()<.5?1:-1}else c.w=3+rnd()*6;crows.push(c)}crowM.visible=n>0}
 const hero={x:0,y:0,v:0};
 function birds(dt){crows.forEach((c,i)=>{c.t+=dt;c.h+=dt;if(c.s==='sit'){if(dist(hero.x-c.x)<3.1&&dist(hero.v)>2.4)scare(c.x,1.6);if(dist(c.x-W.cam.position.x)>22){c.s='gone';c.w=1;c.p=null;crowM.userData.hide(i);return}if(rnd()<dt*.25)c.f*=-1;crowM.userData.put(i,c.x,c.y,c.z,.92,0,Math.sin(c.h*1.7+i*2)>.72?1:0,c.f);return}
   if(c.s==='up'){c.w-=dt;if(c.w>0)return;c.s='fly';c.t=0;c.p=null;c.vx=c.d*(2.6+rnd()*2.6);c.vy=3.4+rnd()*2;c.vz=-.3-rnd()*.9;c.f=c.d;if(i%2)say('flap')}
   if(c.s==='fly'){c.vy+=dt*(1.1+Math.sin(c.h*2)*1.2);c.x+=c.vx*dt;c.y+=c.vy*dt;c.z+=c.vz*dt;if(c.y>11||c.t>6){c.s='gone';c.w=8+rnd()*10;crowM.userData.hide(i);return}}
   else if(c.s==='gone'){c.w-=dt;if(c.w>0)return;const p=seat(c);if(!p){c.w=2;return}c.p=p;c.s='land';c.t=0;const d=rnd()<.5?-1:1;c.x0=p[0]+d*7;c.y0=p[1]+6;c.f=-d;return}
   else if(c.s==='land'){const u=Math.min(1,c.t/2.1),e=ease(u);c.x=lerp(c.x0,c.p[0],e);c.y=lerp(c.y0,c.p[1],1-(1-u)**1.6);c.z=c.p[2];if(u>=1){c.s='sit';return}}
   crowM.userData.put(i,c.x,c.y,c.z,1.05,0,Math.sin(c.h*(c.s==='land'?17:25))>0?2:3,c.f)})}
 // ---- the rare one: a salt jerboa. Frighten it and it runs to what it guards
 function jerboa(dt){const r=rare;if(!r)return;r.t+=dt;const d=dist(hero.x-r.x);if(r.s==='wait'){if(r.y<=0&&d<4.4||r.push){r.push=0;r.s='run';r.n=0}}else if(r.s==='run'&&r.y<=0){if(dist(r.x-r.to)<.8){r.s='gone';hop.visible=false;W.burst(r.x,.2,-1,16,{kind:'paper',v:3,up:3});say('crumble');return}if(d>7.4&&r.n>1){r.s='wait'}else{r.n++;r.vy=4+rnd()*1.4;r.y=.01;r.vx=(r.to<r.x?-1:1)*(4.8+rnd()*1.6);W.burst(r.x,.05,r.z,3,{kind:'dust',v:1.6,up:1,life:.4})}}
  if(r.y>0){r.vy-=16*dt;r.y+=r.vy*dt;r.x+=r.vx*dt;if((r.to-r.x)*(r.vx)<0)r.x=r.to;if(r.y<0)r.y=0}const air=r.y>.02,f=r.s==='wait'?(hero.x>r.x?1:-1):r.to<r.x?-1:1;if(r.s!=='gone'&&rnd()<dt*4)W.pix.spray('salt',r.x,r.y+.5,1,{v:26,up:30,size:1});hop.userData.put(0,r.x,.42+r.y,r.z,1.25,air?clamp(r.vy*.05,-.4,.4)*f:0,air?2:Math.sin(r.t*3)>.8?1:0,f)}
 function step(dt,t){time=t;if(!cur||!W)return;const u=cur.userData;
  if(bits.length){bits.forEach(b=>{b.t+=dt;if(b.y>.12||b.vy>0){b.vy-=G*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.a+=b.va*dt;if(b.y<=.12){b.y=.12;if(b.vy<-2.2&&b.n<3){b.n++;b.vy*=-.34;b.vx*=.6;b.va*=-.55}else{b.vy=0;b.vx=0;b.va=0;b.rest=1}}}});for(let i=bits.length;i--;)if(bits[i].t>bits[i].l)bits.splice(i,1);for(let i=0;i<BN;i++){const b=bits[i];if(!b){bitM.userData.hide(i);continue}const e=clamp((b.l-b.t)*2);bitM.userData.put(i,b.x,b.y*(b.rest?.7:1),b.z,b.s*e,b.a,b.c,1,b.rest?.5:1)}bitM.visible=bits.length>0}
  if(crows.length)birds(dt);jerboa(dt);
  const fl=time-flare;if(fl<.9&&fl>=0)for(const l of lamps)if(dist(l.position.x-flareX)<1)l.intensity*=1+1.5*(1-fl/.9);
  if(u.far){u.stop=Math.max(0,(u.stop||0)-dt);const go=u.stop>0?0:1;u.farV=(u.farV??1)+(go-(u.farV??1))*Math.min(1,dt*3);u.far.position.x-=.32*u.farV*dt;u.far.position.y=Math.abs(Math.sin(t*2.6))*.05*u.farV;if(u.far.position.x<W.cam.position.x-26)u.far.position.x=W.cam.position.x+24}
  if(u.big){const n=U_night();u.big.visible=n>.04;if(u.big.visible){u.big.position.x=W.cam.position.x-9+Math.sin(t*.045)*15;u.big.position.y=9.4-17*(1-ease(n))+Math.abs(Math.sin(t*.5))*.42;u.big.rotation.z=Math.sin(t*.5)*.016}}}
 let U_night=()=>0;
 return{THINGS,toss,strike,step,scare,crows,bits,get cur(){return cur},get rare(){return rare},hero,
  link(w,o){W=w;if(o.night)U_night=o.night},set found(f){found=f},
  dress(g,p,kit){g.userData.things=[];PLACE[p.id]?.(g,kit);g.userData.fires=p.fires?.[0]==='torch'&&p.id==='pans'?p.fires[1]:[]},
  // he is walking in: everything stands again
  enter(g){cur=g;bits.length=0;for(let i=0;i<BN;i++)bitM.userData.hide(i);const u=g?.userData;if(!u||!u.things)return;for(const b of u.things){b.hp=b.o.hp;b.gone=0;b.id=null;unfold(b.e)}for(const m of u.grass||[]){m.cut=new Set();unfold(m.e)}if(u.secret){u.secret.hp=3;u.secret.gone=0;unfold(u.secret.e)}if(u.cloth){u.cloth.cut=new Set();const a=u.cloth.e.geometry.attributes.cutT;a.array.fill(1e9);a.needsUpdate=true}flare=-9;for(let i=0;i<18;i++)crowM.userData.hide(i);flock(u.perch&&W?14:0);rare=u.rare&&W?{x:u.rare.from,to:u.rare.to,y:0,vy:0,vx:0,z:.75,s:'wait',t:0,n:0}:null;hop.visible=!!rare},
  halt(){if(cur?.userData.far)cur.userData.stop=2.4}}}
