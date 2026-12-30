// The menu is a place. Every choice hangs from a beam on two ropes. The board he stands under lights up and one key takes it.
// The sword is only for play here: it rocks the boards and never chooses.
// At the end of the yard an old well throws things at him, and it remembers his best.
import * as T from 'three';
const TOP=4.3,Z=-1.32,G=13,rnd=Math.random;
export function makeYard({W,game,ui,sound,buzz,keep}){
 const root=new T.Group();root.visible=false;W.scene.add(root);let X=0,on=false,gone=0,boards=[],pots=[],t=0,goal=null,hover=null,best=keep('best')||0,n=0,wake=0,next=0,miss=0,wx=0,label=null,tip=null,near=null,flashW=0,choice=null;
 // ---- the frame: beam, posts and the well
 const beam=W.cast(new T.Mesh(W.boxy(19,.24,.24,0),W.woodM)),posts=[4.9,-4.1,-14].map(x=>{const m=W.cast(new T.Mesh(W.boxy(.24,TOP+.5,.24,.12),W.woodM));m.position.set(x,0,Z-.14);root.add(m);return m});beam.position.set(-4.55,TOP-.02,Z);root.add(beam);
 const wellG=new T.Group();root.add(wellG);W.wellAt(wellG,0,0,1.02,true);wellG.position.set(-12.5,0,-1.55);
 // ---- ropes: one mesh for all of them
 const RN=14,rp=new T.BufferAttribute(new Float32Array(RN*12),3).setUsage(T.DynamicDrawUsage),rg=new T.BufferGeometry();{const ix=[],q=new Float32Array(RN*12);for(let i=0;i<RN;i++){ix.push(i*4,i*4+1,i*4+2,i*4+1,i*4+3,i*4+2);for(let j=0;j<4;j++)q[i*12+j*3+2]=1}rg.setAttribute('position',rp);rg.setAttribute('normal',new T.BufferAttribute(q,3));rg.setIndex(ix)}
 const ropes=new T.Mesh(rg,new T.MeshLambertMaterial({color:0x6a4a2c,emissive:0x2a1a10,side:T.DoubleSide}));ropes.frustumCulled=false;ropes.castShadow=true;root.add(ropes);
 const rope=(i,x0,y0,x1,y1)=>{const dx=x1-x0,dy=y1-y0,l=Math.hypot(dx,dy)||1,w=.032,nx=-dy/l*w,ny=dx/l*w;[[x0-nx,y0-ny],[x0+nx,y0+ny],[x1-nx,y1-ny],[x1+nx,y1+ny]].forEach(([a,b],j)=>rp.setXYZ(i*4+j,a,b,Z+.05));rp.needsUpdate=true};
 // ---- a board: old planks, painted by hand
 function paint(b){const w=640,h=Math.round(640*b.h/b.w),c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),r=rng(b.text.length*7+3),m=14;const p=P(`M${m} ${m+18}L${w*.3} ${m}L${w*.62} ${m+10}L${w-m-8} ${m+2}L${w-m} ${h*.4}L${w-m-12} ${h-m-6}L${w*.55} ${h-m}L${w*.2} ${h-m-12}L${m+6} ${h-m}L${m-6} ${h*.55}Z`);solid(g,p,b.main?'#8f1a26':'#cdb68e',7);g.save();g.clip(p);
  for(let i=1;i<3;i++){pen(g,0,h*i/3,w,h*i/3+(r()-.5)*12,5,3,'rgba(20,10,10,.75)')}for(let i=0;i<70;i++){const y=r()*h,x=r()*w;pen(g,x,y,x+60+r()*170,y+(r()-.5)*8,1.6+r()*1.6,3,r()<.7?'rgba(30,14,10,.34)':'rgba(255,240,210,.22)')}for(let i=0;i<80;i++){g.fillStyle=r()<.5?'rgba(20,10,10,.35)':'rgba(255,244,224,.4)';g.fillRect(r()*w,r()*h,2+r()*6,2+r()*4)}
  const q=g.createLinearGradient(0,h*.3,0,h);q.addColorStop(0,'rgba(20,8,14,0)');q.addColorStop(1,'rgba(20,8,14,.42)');g.fillStyle=q;g.fillRect(0,0,w,h);g.restore();for(const x of[w*.1,w*.9]){g.fillStyle=INK;g.beginPath();g.arc(x,h*.16,9,0,7);g.fill()}
  g.direction='rtl';g.textAlign='center';g.textBaseline='middle';g.fillStyle=b.main?'#f5e9d0':'#1a1210';let s=b.sub?h*.40:h*.5;g.font=`700 ${s}px Plex`;const tw=g.measureText(b.text).width;if(tw>w*.8){s*=w*.8/tw;g.font=`700 ${s}px Plex`}g.fillText(b.text,w/2,h*(b.sub?.40:.52));if(b.sub){g.font=`400 ${h*.19}px Plex`;g.fillText(b.sub,w/2,h*.76)}
  const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=8;return tx}
 function hang(list){boards.forEach(b=>{root.remove(b.m);b.m.material.map.dispose();b.m.material.dispose();b.m.geometry.dispose()});boards=list.map(o=>{const b={w:1.95,h:.92,...o};b.L=TOP-2.02;const map=paint(b);b.m=W.cast(new T.Mesh(new T.PlaneGeometry(b.w,b.h),new T.MeshLambertMaterial({map,alphaTest:.5,side:T.DoubleSide,emissive:0xffffff,emissiveMap:map,emissiveIntensity:.5})));b.m.layers.enable(1);root.add(b.m);rest(b);b.up=1.1+rnd()*.3;return b})}
 const rest=b=>{b.r=[1,1];b.th=(rnd()-.5)*.06;b.om=0;b.ph=0;b.pv=0;b.free=0;b.dead=0;b.lit=0;b.back=0;b.m.visible=true};
 // a blow only rocks a board
 const rock=(b,dir,k)=>{b.om+=dir*(k>1.3?3.4:2);b.lit=.6;sound.wood?.(.7);buzz(16);const y=TOP-b.L;W.pix.spray('salt',X+b.x,y,10,{dir,v:120,up:60,size:2});for(let i=0;i<2;i++)W.alive.toss('splinter',X+b.x,y,Z+.2,{dir,up:2.4,s:.4})};
 // the one he takes: both ropes go and it comes down
 const take=b=>{if(!on||choice||!b||b.free||b.dead||b.up>0)return false;goal=null;cut(b,game.p.x<X+b.x?1:-1);return true};
 function cut(b,dir,k=1.2){b.om+=dir*(k>1.3?2.8:1.7);b.lit=1;sound.slice?.(.35);sound.wood?.(.8);buzz(24);const y=TOP-b.L;W.pix.spray('salt',X+b.x,y,16,{dir,v:150,up:80,size:2});for(let i=0;i<3;i++)W.alive.toss('splinter',X+b.x,y,Z+.2,{dir,up:3,s:.5});W.alive.toss('rope',X+b.x+dir*b.w*.35,TOP-.5,Z+.1,{dir,up:1.4,s:.6});
  b.r=[0,0];b.free=1;b.vx=dir*(1.1+k*.7);b.vy=1.6+k*.6;b.px=b.m.position.x;b.py=b.m.position.y;b.va=dir*(1.6+rnd());b.a=b.m.rotation.z;W.pix.spray('fire',X+b.x,y,24,{dir,v:200,up:120,size:3});W.wave(X+b.x,y,.5)}
 function land(b){b.dead=1;b.m.visible=false;const x=X+b.px;for(let i=0;i<7;i++)W.alive.toss(i%3?'plank':'splinter',x+(rnd()-.5)*1.4,.3+rnd()*.4,Z+.3+rnd()*.4,{up:4.4,s:.85});W.kick(x,.9);W.burst(x,.1,.2,18,{kind:'dust',v:5,up:3});sound.wood?.(1);sound.thud?.(.8);buzz([20,20,50]);if(!choice){choice=b;setTimeout(()=>{const c=choice;choice=null;if(on)c.act()},b.main?260:380)}}
 // ---- what the well throws
 const geo={jar:new T.LatheGeometry([[0,0],[.26,.02],[.4,.3],[.36,.62],[.18,.82],[.24,.94],[.2,.95]].map(a=>new T.Vector2(a[0]*.84,a[1]*.84)),14).translate(0,-.38,0),iron:new T.IcosahedronGeometry(.4,1),lamp:new T.CylinderGeometry(.16,.24,.5,6)},mat={jar:W.jarM,iron:W.ironM,lamp:new T.MeshBasicMaterial({color:new T.Color(4.2,1.7,.4)})};
 function toss(){const k=n<4?'jar':n<8?(rnd()<.24?'lamp':'jar'):rnd()<.2?'iron':rnd()<.28?'lamp':'jar',m=new T.Mesh(geo[k],mat[k]);m.castShadow=true;W.scene.add(m);const D=wake?Math.max(.86,1.42-.018*n):1.5,p=game.p,tx=wake?p.x+(rnd()-.5)*.9:wx+3.2,x=wx,y=1.35;pots.push({k,m,x,y,z:.05,vx:(tx-x)/D,vy:(.95-y+.5*G*D*D)/D,a:0,va:(rnd()-.5)*7,hit:null});flashW=1;sound.thud?.(.7);sound.swing?.(.5);W.kick(wx,.5);W.pix.spray('salt',wx,1.3,16,{v:90,up:170,size:2});W.burst(wx,1.2,-1.2,8,{kind:'dust',v:3,up:4})}
 const score=(a,q)=>{n+=a;miss=0;if(n>best){if(best&&n===best+a)ui.word('رقم جديد',q.x,q.y+.9);best=n;keep('best',best)}tell()},lose=()=>{if(n>2)ui.word('انقطعت',game.p.x,3);n=0;tell()},tell=()=>ui.tally(n,best);
 function smash(q,dir=1){q.dead=1;const lamp=q.k==='lamp';for(let i=0;i<(lamp?2:5);i++)W.alive.toss(lamp?'splinter':'clay',q.x,q.y,q.z,{dir,up:3.6,s:.42});W.pix.spray(lamp?'fire':'salt',q.x,q.y,lamp?50:26,{dir,v:200,up:120,size:3});W.pix.fx(lamp?'crit':'spark',q.x,q.y,{flip:dir<0});sound.jar();buzz(20)}
 function strike(x,r,y,dir,k=1,low,id){if(!on||choice)return;
  for(const q of pots){if(q.dead||q.hit===id||Math.abs(q.x-x)>r+.45||Math.abs(q.y-y)>2)continue;q.hit=id;wake=1;if(q.k==='lamp'){smash(q,dir);sound.fire?.();lose();continue}if(q.k==='iron'&&k<=1.3){q.vx=dir*2.2;q.vy=6.4;q.va=dir*9;sound.clang();W.pix.fx('parry',q.x,q.y);W.pix.spray('fire',q.x,q.y,14,{dir,v:190,up:90});buzz(30);continue}if(q.k==='iron'){q.dead=1;sound.heavy();sound.clang();W.pix.fx('crit',q.x,q.y);W.pix.spray('fire',q.x,q.y,50,{dir,v:260,up:120,size:3});W.wave(q.x,q.y,.8);score(3,q);continue}smash(q,dir);sound.hit(.7);score(1,q)}
  if(Math.abs(wx-x)<r+.6&&strike.w!==id){strike.w=id;if(!wake){wake=1;next=.7;ui.word('صحيت البئر',wx,2.9)}flashW=1;sound.clang();W.pix.spray('salt',wx,1.1,18,{dir,v:140,up:90,size:2})}
  let b=null,d=9;for(const o of boards){if(o.free||o.dead||o.up>0||o.id===id)continue;const e=Math.abs(X+o.x-game.p.x),front=(game.p.x-(X+o.x))*game.p.face;if(Math.abs(X+o.x-x)<r+.35&&front>-.5&&e<d){d=e;b=o}}if(b){b.id=id;rock(b,dir,k)}
  for(const o of boards)if(o!==b&&!o.free)o.om+=dir*.35/(1+Math.abs(X+o.x-x))}
 const swing0=W.strike;W.strike=(...a)=>{swing0(...a);strike(...a)};
 function frame(dt){if(!root.visible)return;t+=dt;if(gone){gone+=dt;const u=ease((gone-.25)/1.2);root.position.y=-u*6.4;if(rnd()<dt*26)W.burst(X-11+rnd()*16,.05,-1,2,{kind:'dust',v:3,up:2});if(gone>1.6){root.visible=false;gone=0;root.position.y=0}}
  const p=game.p;{let d=1.35;const old=near;near=null;if(on&&!choice)for(const b of boards){if(b.free||b.dead||b.up>0)continue;const e=Math.abs(p.x-X-b.x)-(b===old?.25:0);if(e<d){d=e;near=b}}if(near&&near!==old){near.om+=.5;sound.pen?.()}}
  let i=0;for(const b of boards){b.lit=Math.max(0,b.lit-dt*3);const hv=b===hover||b===goal||b===near;b.m.material.emissiveIntensity=.5+b.lit*.8+(hv?.28:0);
   if(b.up>0){b.up=Math.max(0,b.up-dt);if(!b.up)b.om=.5*(rnd()<.5?-1:1)}const drop=b.up>0?ease(Math.min(1,b.up))*3.4:0;
   if(b.dead){for(const s of[-1,1])rope(i++,b.x+s*b.w*.4,TOP,b.x+s*b.w*.4+Math.sin(t*2+b.x)*.05,TOP-.45);continue}
   if(b.free){b.vy-=G*dt;b.px+=b.vx*dt;b.py+=b.vy*dt;b.a+=b.va*dt;b.m.position.set(b.px,b.py,Z);b.m.rotation.z=b.a;for(const s of[-1,1])rope(i++,b.x+s*b.w*.4,TOP,b.x+s*b.w*.4+Math.sin(t*3+b.x)*.08,TOP-.5);if(b.py<.42)land(b);continue}
   const by=Math.abs(p.x-X-b.x)<1.4?Math.abs(W.alive.hero.v)*.02*Math.sign(W.alive.hero.v):0;b.om+=(-G/2.6*Math.sin(b.th)-b.om*1.15+by*4+Math.sin(t*.9+b.x)*.1+(b===hover?Math.sin(t*9)*.7:0))*dt;b.th=clamp(b.th+b.om*dt,-.8,.8);
   const one=!(b.r[0]&&b.r[1]),side=b.r[0]?-1:1,want=one?side*-1.02:0;b.pv+=((want-b.ph)*46-b.pv*5.2)*dt;b.ph+=b.pv*dt;if(one&&(b.back-=dt)<0){b.r=[1,1];sound.wood?.(.4)}
   const a=b.th+b.ph,c=Math.cos(a),s=Math.sin(a),hx=b.w*.4,hy=b.h*.42,L=b.L-hy;let cx,cy;
   if(one){const ax=b.x+side*hx+Math.sin(b.th)*L,ay=TOP-Math.cos(b.th)*L;cx=ax-(side*hx*c-hy*s);cy=ay-(side*hx*s+hy*c)}else{cx=b.x+Math.sin(b.th)*b.L;cy=TOP-Math.cos(b.th)*b.L}
   cy+=drop;b.m.position.set(cx,cy,Z);b.m.rotation.z=a;for(const q of[-1,1]){const k=q<0?0:1,x1=cx+q*hx*c-hy*s,y1=cy+q*hx*s+hy*c;b.r[k]?rope(i++,b.x+q*hx,TOP+drop,x1,y1):rope(i++,b.x+q*hx,TOP,b.x+q*hx+Math.sin(t*3+q)*.09,TOP-.55)}}
  while(i<RN)rope(i++,0,-9,0,-9.1);
  flashW=Math.max(0,flashW-dt*3);wellG.scale.set(1+flashW*.05,1-flashW*.09,1+flashW*.05);
  if(on&&!choice){next-=dt;if(!wake&&p.x<wx+3.4){wake=1;next=Math.min(next,.8)}if(wake&&p.x>wx+6.6&&!pots.length){wake=0;miss=0;n=0;next=9;tell()}if(next<0){toss();if(n>14&&rnd()<.3)setTimeout(()=>on&&toss(),260);next=wake?Math.max(.62,1.75-.05*n)+rnd()*.35:7}}
  for(const q of pots){if(q.dead)continue;q.vy-=G*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.a+=q.va*dt;q.m.position.set(q.x,q.y,q.z);q.m.rotation.set(q.a*.3,0,q.a);if(q.k==='lamp'&&rnd()<dt*30)W.pix.spray('fire',q.x,q.y,1,{v:20,up:26,size:1});
   if(on&&Math.abs(q.x-p.x)<.5&&q.y<p.y+2.05&&q.y>p.y+.1&&p.s!=='dodge'){smash(q,Math.sign(q.vx)||1);game.hurt(0,q.x-Math.sign(q.vx),'',9);lose();continue}
   if(q.y<.3){if(q.k==='lamp'){q.dead=1;W.pix.spray('fire',q.x,.3,18,{v:80,up:80});if(wake)score(1,q)}else{smash(q,1);if(q.k==='iron')W.kick(q.x,.8);if(wake){lose();if(++miss>2){wake=0;miss=0;next=9}}}}}
  pots=pots.filter(q=>{if(q.dead)W.scene.remove(q.m);return!q.dead});
  // he walks to a board that was pressed, then it opens
  if(goal){const b=goal,d=p.x-(X+b.x),k=d>0?1:-1,go=-d;if(b.dead||b.free||!on){goal=null;game.key.l=game.key.r=0}else if(Math.abs(d)>.9){game.key.l=go<0?1:0;game.key.r=go>0?1:0}else{game.key.l=game.key.r=0;p.face=k;if(!b.up)take(b)}}
  if(tip){const s=near&&!goal&&!wakeBy();tip.hidden=!s;if(s){const v=new T.Vector3(X+near.x,TOP-near.L-near.h*.5-.3,Z).project(W.cam);tip.style.left=(v.x+1)/2*innerWidth+'px';tip.style.top=(1-v.y)/2*innerHeight+'px'}}
  if(label){const v=new T.Vector3(wx,2.95,-1.5).project(W.cam),s=on&&!wake&&Math.abs(v.x)<.94;label.hidden=!s;if(s){label.style.left=(v.x+1)/2*innerWidth+'px';label.style.top=(1-v.y)/2*innerHeight+'px'}}}
 // while he fights the well, a click is a blow and nothing else
 const wakeBy=()=>wake&&game.p.x<wx+5.4;
 const pick=v=>on&&!wakeBy()?boards.find(b=>!b.dead&&!b.free&&Math.abs(v.x-b.m.position.x-X)<b.w*.6&&Math.abs(v.y-b.m.position.y)<b.h*.75):null;
 return{get on(){return on},get boards(){return boards},get pots(){return pots},get n(){return n},Z,frame,pick,strike,
  open(x,list){X=x;wx=X-12.5;root.position.set(X,0,0);root.visible=true;gone=0;on=true;goal=hover=choice=null;n=0;wake=0;miss=0;next=4.5;hang(list);tell();if(!label){label=document.createElement('span');label.textContent='اضرب البئر';label.style.animation='none';document.querySelector('#words').append(label);tip=document.createElement('span');tip.className='tip';tip.innerHTML=matchMedia('(pointer:coarse)').matches?'اضغط اللوحة':'<kbd>Enter</kbd> افتحها';document.querySelector('#words').append(tip)}},
  // a board that led to a screen and back is hung again
  again(){boards.forEach(b=>{if(b.dead){rest(b);b.up=1}});goal=null},
  close(now){on=false;goal=near=null;if(label)label.hidden=tip.hidden=true;pots.forEach(q=>W.scene.remove(q.m));pots=[];if(now)root.visible=false;else if(root.visible){gone=.001;sound.crumble?.();sound.slam?.();W.kick(X-6,1.4)}},
  // a hand on the walking keys takes him back
  nudge(){if(goal){goal=null;game.key.l=game.key.r=0}},choose(){return !wakeBy()&&take(near)},get near(){return near},press(v){const b=pick(v);if(!b)return false;goal=b;return true},over(v){const b=pick(v);hover=b||null;return!!b}}}
