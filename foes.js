// The ten newer Deaf Ones: what each one is made of, how he hunts, and how he is beaten.
// hp, v: walking speed, reach: where he likes to stand, dmg, h: height, fly: how high he hangs, gut: what comes out of him
export const NEW={
 crow:{hp:26,v:4.2,reach:4.2,dmg:10,wind:.6,rec:.7,h:1.9,fly:.55,gut:'blood',turn:1},
 digger:{hp:62,v:1.9,reach:2.1,dmg:13,wind:.6,rec:.8,h:1.7,gut:'salt'},
 puller:{hp:64,v:2,reach:4.6,dmg:11,wind:.65,rec:.8,h:2,gut:'blood'},
 shield:{hp:74,v:1.5,reach:2,dmg:14,wind:.65,rec:.9,h:2.1,gut:'blood',door:58},
 bloat:{hp:46,v:1.3,reach:2.3,dmg:9,wind:.7,rec:.8,h:1.7,gut:'gas'},
 stilt:{hp:80,v:1.8,reach:3.8,dmg:15,wind:.7,rec:.85,h:3.1,gut:'salt'},
 bell:{hp:88,v:1.7,reach:2.5,dmg:14,wind:.7,rec:.9,h:2.3,fly:.12,gut:'metal'},
 burnt:{hp:56,v:3.2,reach:2.4,dmg:12,wind:.5,rec:.7,h:2.1,gut:'fire'},
 drummer:{hp:78,v:2,reach:6.2,dmg:12,wind:.85,rec:.9,h:2,gut:'blood'},
 wheel:{hp:500,v:1.7,reach:3.3,dmg:9,wind:.8,rec:1,h:3.6,armor:1,gut:'wood',boss:'الناعور'}};
// what the page says the first time one shows up: how to beat him
export const HINT={crow:'غراب الملح: كسّر حجارته بسيفك',digger:'الحافر: ابعد عن الشق قبل ما يطلع',puller:'الدلّاي: اقطع حبله وهو ممدود',shield:'حامل الباب: كسّر بابه بالثقيلة',bloat:'النافخ: ينفجر، خلّه بينهم',stilt:'أبو عكاز: احصد رجوله بـ S و E',bell:'أبو جرس: نط فوق رنّته',burnt:'المحروق: لا توقف على ناره',drummer:'قارع الطبل: طيّحه أول واحد',wheel:'الناعور: تفاداه وهو يتدحرج'};
// w: drawn back, s: the blow, r: getting over it (seconds); d: share of his damage; from..to: the distance it suits; p: how often
const M={
 crow:{dive:{w:.62,s:.5,r:.8,d:1,from:1,to:7,p:3},drop:{w:.6,s:.2,r:.6,d:.8,from:0,to:4.4,p:2}},
 digger:{burst:{w:1.25,s:.34,r:1,d:1.25,from:2.6,to:12,p:3},scoop:{w:.55,s:.2,r:.65,d:.9,from:0,to:2.5,p:2},clap:{w:.7,s:.2,r:.7,d:1.1,from:0,to:2.5,p:1}},
 puller:{rope:{w:.72,s:.5,r:.95,d:.5,from:2.7,to:6.4,p:3},bash:{w:.55,s:.2,r:.7,d:1.2,from:0,to:2.7,p:2}},
 shield:{shove:{w:.6,s:.24,r:.8,d:.9,from:0,to:2.6,p:2},drop:{w:.95,s:.26,r:1.25,d:1.4,from:0,to:3,p:1},punch:{w:.42,s:.18,r:.6,d:.8,from:0,to:2.3,p:2}},
 bloat:{cloud:{w:.7,s:.4,r:.8,d:0,from:0,to:4,p:2},butt:{w:.6,s:.26,r:.8,d:1.2,from:0,to:2.6,p:1}},
 stilt:{thrust:{w:.7,s:.2,r:.8,d:1,from:1.4,to:4.5,p:3},stomp:{w:.75,s:.22,r:.9,d:1.2,from:0,to:2.4,p:2}},
 bell:{toll:{w:.85,s:.3,r:1,d:.9,from:0,to:7,p:2},claw:{w:.55,s:.2,r:.7,d:1,from:0,to:2.7,p:2},fall:{w:1.1,s:.22,r:1.25,d:1.6,from:0,to:7,p:2}},
 burnt:{rush:{w:.55,s:.42,r:.8,d:1,from:2.4,to:6.5,p:3},breath:{w:.7,s:.5,r:.8,d:.8,from:0,to:3.2,p:1},claw:{w:.42,s:.18,r:.55,d:.9,from:0,to:2.4,p:2}},
 drummer:{beat:{w:.8,s:.3,r:.8,d:0,from:3,to:14,p:3},ring:{w:.75,s:.25,r:.9,d:1.1,from:0,to:3,p:3}},
 wheel:{roll:{w:.95,s:1.15,r:1.1,d:1,from:2.6,to:20,p:3},sweep:{w:.75,s:.24,r:.85,d:1,from:0,to:3.9,p:3},drop:{w:1,s:.22,r:1.35,d:1.35,from:0,to:4.4,p:2}}};
export const MOVES_OF=M;
export function makeBrain(G){const{W,p,sound,ui,rnd,hurt,shock,later}=G,X=W.pix,T=W.T;let zones=[],shots=[],rings=[];
 const salt=new T.IcosahedronGeometry(.3,0),stoneM=W.jarM,ringG=new T.RingGeometry(.86,1,40),ringM=c=>new T.MeshBasicMaterial({color:new T.Color(...c),transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide});
 const inside=x=>{const l=G.st.lock;return G.st.arena?clamp(x,-10.3,10.8):clamp(x,l-9.2,l+9.2)};
 // ground that hurts for a while: the bloat's gas and the burnt one's fire
 function zone(kind,x,r,life){zones.push({kind,x,r,life,t:0,n:0});if(zones.length>7)zones.shift();if(kind==='fire')for(let i=-1;i<2;i++)X.fx('flame',x+i*r*.55,.05,{life:life*.92})}
 function ring(x,r,t,c=[4,.9,.2]){const m=new T.Mesh(ringG,ringM(c));m.rotation.x=-Math.PI/2;m.position.set(x,.05,.1);W.scene.add(m);rings.push({m,x,r,t:0,life:t});return m}
 function shot(x,y,vx,vy,dmg){const m=new T.Mesh(salt,stoneM);m.castShadow=true;W.scene.add(m);shots.push({x,y,vx,vy,m,dmg,t:0,by:1})}
 const front=(e,dir,r,b=.6)=>{const f=(p.x-e.x)*dir;return f>-b&&f<r},hit=(e,m,top)=>hurt(e.dm*m.d*(e.arm?.75:1),e.x,e.k,top);
 // a blow of the player's reaches this far: stones break or fly back, a stretched rope is cut
 function met(x0,x1,y,big){let n=0;const a=Math.min(x0,x1),b=Math.max(x0,x1);for(const s of shots)if(s.by&&s.x>a-.2&&s.x<b+.2&&Math.abs(s.y-y)<2.3){n++;const t=G.foes.filter(e=>e.s!=='die'&&e.s!=='rise').sort((q,w)=>Math.abs(q.x-s.x)-Math.abs(w.x-s.x))[0];s.by=0;s.t=0;sound.clang();X.fx('parry',s.x,s.y);X.spray('salt',s.x,s.y,14,{v:170});ui.buzz(20);if(t){const d=t.x-s.x,k=.34;s.vx=d/k;s.vy=((t.y||0)+t.K.h*.55-s.y)/k+4.5*k;s.to=t}else{s.vx=-p.face*13;s.vy=3}}
  for(const e of G.foes)if(e.k==='puller'&&e.rope&&!e.cutRope&&Math.min(e.x,e.rope)<b&&Math.max(e.x,e.rope)>a){n++;e.cutRope=1;e.f.thr=null;e.f.cut?.('bk',p.face*-3,3);if(e.f.hide)e.f.hide.rope=1;sound.snip();sound.slice(.6);X.spray('wood',(e.x+e.rope)/2,1.1,16,{v:150});ui.word('انقطع الحبل',e.x,2.8);e.s='stun';e.t=0;e.sl=1.3;e.vx=0;e.rope=0;G.deed('ring')}
  return n}
 const face=e=>{e.face=p.x-e.x<0?1:-1};
 function choose(e,ad){const L=M[e.k];let s=0;const C=[];for(const n in L){const m=L[n];if(ad<m.from||ad>m.to)continue;if(e.k==='shield'&&(e.door>0?n==='punch':n!=='punch'))continue;if(e.k==='puller'&&n==='rope'&&e.cutRope)continue;if(e.leg&&/burst|rush|stomp/.test(n))continue;if(n==='beat'&&!G.foes.some(o=>o!==e&&o.s!=='die'))continue;const w=m.p*(n===e.mv?.45:1);C.push([n,w]);s+=w}let r=rnd()*s;for(const[n,w]of C)if((r-=w)<=0)return n;return C[0]?.[0]}
 function begin(e,n,fast){const m=M[e.k][n];e.mv=n;e.m=m;e.s='wind';e.t=0;e.du=m.w/fast;e.gl=0;e.did=0;e.x0=e.x;sound.warn();if(e.k==='wheel'&&n==='roll')sound.roar()}
 // what happens while he draws back
 function wind(e,dt,u,dx){const n=e.mv;
  if(n==='burst'){e.under=u>.24;const k=u<.24?ease(u/.24):1;e.y=-2.3*k;if(u>.24&&u<.74){e.x+=clamp(p.x-e.x,-1,1)*7.5*dt;if(rnd()<dt*40)W.burst(e.x,.05,.3,3,{kind:'dust',v:2.6,up:2.4});if(rnd()<dt*9){W.track?.(e.x,.1,.7,.3,0,6);sound.thud?.(.35)}}if(u>.74&&!e.mk){e.mk=1;e.x=inside(e.x);ring(e.x,1.25,e.du*.26);sound.crumble?.()}if(u<.24&&rnd()<dt*30)X.spray('salt',e.x,.1,4,{v:120,up:120})}
  else if(n==='fall'){const k=ease(u/.45);e.y=.12+3.5*k;if(u<.72)e.x+=clamp(p.x-e.x,-1,1)*4.4*dt;else if(!e.mk){e.mk=1;ring(e.x,1.5,e.du*.28)}}
  else if(n==='dive'){e.y+=(1.7-e.y)*(1-Math.exp(-dt*5));if(u>.8&&!e.mk){e.mk=1;e.tx=p.x}}
  else if(n==='drop'&&e.k==='crow'){e.x+=clamp(p.x-e.x,-1,1)*5*dt;e.y+=(1.75-e.y)*(1-Math.exp(-dt*5))}
  else if(n==='cloud'){e.f.swell=u;if(rnd()<dt*20)X.spray('gas',e.x,1.2,2,{v:50,up:20})}
  else if(n==='breath'&&rnd()<dt*40)X.spray('fire',e.x-e.face*.4,1.7,2,{v:50,up:40});
  else if(n==='roll'&&rnd()<dt*30){X.spray('fire',e.x+e.face*.6,.1,2,{dir:e.face,v:120,up:70});W.burst(e.x,.1,.4,2,{kind:'dust',v:3,up:2})}
  if(!/burst|fall|roll|dive|drop/.test(n)&&u<.6)face(e)}
 // the blow itself
 function strike(e,dt,u,dir){const n=e.mv,m=e.m,once=(at,f)=>{if(!e.did&&u>=at){e.did=1;f()}};
  switch(e.k+'.'+n){
   case'crow.dive':{const x=e.jx,tx=inside((e.tx??p.x)+dir*2.6);e.x=lerp(x,tx,ease(u));e.y=1.7*(1-Math.sin(u*Math.PI))+.0;if(!e.did&&Math.abs(e.x-p.x)<.95&&hit(e,m,1.7))e.did=1;break}
   case'crow.drop':once(.3,()=>shot(e.x,e.y+.9,0,-1,e.dm*m.d));break;
   case'digger.burst':once(0,()=>{e.under=0;sound.slam();G.shake(.7);W.kick(e.x,1.4);W.wave(e.x,.6,.7);X.fx('dirt',e.x,.05,{life:.9});X.spray('salt',e.x,.3,50,{v:220,up:220,size:3});W.burst(e.x,.1,.3,26,{kind:'dust',v:6,up:7});W.track?.(e.x,.1,2,.8,0,16);if(Math.abs(p.x-e.x)<1.3)hit(e,m,1.7)});e.y=u<.5?lerp(-2.3,1.1,out(u*2)):lerp(1.1,0,ease(u*2-1));break;
   case'puller.rope':{const L=6.2,k=u<.5?out(u*2):1-ease(u*2-1),r=L*k;e.rope=e.x+dir*r;e.f.thr=[-r*200,-215+30*Math.sin(u*9)];if(!e.did&&u<.62&&(p.x-e.x)*dir>0&&Math.abs(p.x-e.rope)<.75&&p.y<1.5){if(hurt(e.dm*m.d,e.x,e.k,1.6)){e.did=1;e.pull=1;sound.clang()}}if(e.pull&&u>.5){p.x=lerp(p.x,e.x+dir*1.5,1-Math.exp(-dt*16));p.vx=0}break}
   case'puller.bash':case'digger.scoop':case'burnt.claw':case'bell.claw':case'shield.punch':once(.5,()=>{front(e,dir,m.to+.15)&&hit(e,m,2)});if(e.k!=='bell')e.x+=dir*2.4*dt;if(n==='scoop'&&!e.sp&&u>.4){e.sp=1;X.spray('salt',e.x+dir*1.2,.4,26,{dir,v:200,up:140,size:3})}break;
   case'digger.clap':once(.6,()=>{const x=e.x+dir*1.4;sound.slam();G.shake(.5);W.ripple(x,.2,1.6);X.fx('dirt',x,.05,{life:.7});shock(x,dir,7,e.dm*m.d*.8);front(e,dir,2.3)&&hit(e,m,1.4)});break;
   case'shield.shove':e.x+=dir*7.5*dt;if(!e.did&&front(e,dir,2.1)&&hit(e,m,2)){e.did=1;sound.wood?.(1);p.vx=dir*9}break;
   case'shield.drop':once(.6,()=>{const x=e.x+dir*1.5;sound.slam();sound.wood?.(1);G.shake(.8);W.kick(x,1.2);W.wave(x,.4,.8);X.fx('slam',x,.05,{life:1});W.burst(x,.1,.4,22,{kind:'dust',v:7,up:4});front(e,dir,3)&&hit(e,m,1.2)});break;
   case'bloat.cloud':once(.35,()=>{e.f.swell=0;sound.puff?.();X.spray('gas',e.x+dir,1.1,60,{dir:dir*.6,v:150,up:40,size:4});zone('gas',e.x+dir*1.7,1.9,3.6)});break;
   case'bloat.butt':e.x+=dir*6*dt;if(!e.did&&front(e,dir,1.9)&&hit(e,m,2))e.did=1;break;
   case'stilt.thrust':once(.45,()=>{const x=e.x+dir*4;sound.clang();X.spray('fire',x,.5,12,{dir,v:170,up:80});W.track?.(x,.1,.9,.2,0,8);front(e,dir,4.5,-.3)&&hit(e,m,1.6)});break;
   case'stilt.stomp':once(.5,()=>{const x=e.x+dir*.9;sound.slam();G.shake(.5);W.ripple(x,.2,1.6);W.kick(x);W.burst(x,.1,.4,16,{kind:'dust',v:5,up:4});if(Math.abs(p.x-x)<1.6)hit(e,m,1.1)});break;
   case'bell.toll':once(.25,()=>{sound.toll?.();sound.gong();G.shake(.4);W.wave(e.x,1.4,1.3);for(let i=0;i<3;i++)later(i*.09,()=>ring(e.x,2+i*1.6,.55,[3,2.2,.7]));shock(e.x,1,8.5,e.dm*m.d);shock(e.x,-1,8.5,e.dm*m.d)});break;
   case'bell.fall':e.y=lerp(3.6,0,Math.min(1,u*u*1.6));once(.78,()=>{sound.toll?.();sound.slam();G.shake(1);W.kick(e.x,1.6);W.wave(e.x,.5,1.2);X.fx('slam',e.x,.05,{life:1.1});W.burst(e.x,.1,.4,30,{kind:'dust',v:8,up:5});if(Math.abs(p.x-e.x)<1.55)hit(e,m,2.4)});break;
   case'burnt.rush':e.x=lerp(e.jx,inside(e.jx+dir*5.6),ease(u));if(rnd()<dt*60)X.spray('fire',e.x,.6,3,{v:70,up:70});if(!e.did&&Math.abs(p.x-e.x)<1&&hit(e,m,1.6))e.did=1;if((e.fz=(e.fz||0)+dt)>.17){e.fz=0;X.fx('sflame',e.x,.05,{life:.6})}if(u>.94&&!e.sp){e.sp=1;zone('fire',lerp(e.jx,e.x,.6),1.1,2.4)}break;
   case'burnt.breath':if(rnd()<dt*90)X.spray('fire',e.x+dir*.5,1.6,5,{dir:dir*1.5,v:230,up:-10,size:3});once(.3,()=>{sound.fire();zone('fire',e.x+dir*2,1.3,2.6);front(e,dir,3.2)&&hit(e,m,2)});break;
   case'drummer.beat':once(.5,()=>{sound.drum?.();G.shake(.35);W.wave(e.x,1.1,.9);ring(e.x,7,.6,[4,.4,.2]);for(const o of G.foes)if(o!==e&&o.s!=='die'){o.haste=4.5;X.spray('fire',o.x,(o.y||0)+o.K.h*.8,8,{v:90,up:90})}});break;
   case'drummer.ring':once(.45,()=>{sound.drum?.();sound.slam();G.shake(.6);W.wave(e.x,.8,1);X.fx('dirt',e.x,.05,{life:.7});shock(e.x+dir*.8,dir,7.5,e.dm*.8);if(Math.abs(p.x-e.x)<2.7&&hit(e,m,1.3))p.vx=dir*9});break;
   case'wheel.roll':{const v=u<.12?4:12.5;e.x+=dir*v*dt;e.spinW=(e.spinW||0)+dt;if(rnd()<dt*60)X.spray('fire',e.x-dir*.9,.1,3,{dir:-dir,v:180,up:120,size:3});if(rnd()<dt*22){W.kick(e.x,.5);W.burst(e.x,.05,.4,3,{kind:'dust',v:4,up:3})}G.shake(.28);if(!e.did&&Math.abs(p.x-e.x)<1.35&&hit(e,m,1.5))e.did=1;const q=inside(e.x);if(q!==e.x){e.x=q;sound.slam();sound.clang();G.shake(1.1);W.wave(e.x,1,1.2);X.fx('slam',e.x,.05,{life:1.1});X.spray('wood',e.x,1.6,50,{dir:-dir,v:240,up:170,size:4});e.s='stun';e.t=0;e.sl=1.9;e.vx=-dir*2;e.po=0;ui.word('الحين!',e.x,4)}break}
   case'wheel.sweep':once(.45,()=>{front(e,dir,3.9)&&hit(e,m,1.9)});e.x+=dir*2*dt;break;
   case'wheel.drop':once(.55,()=>{const x=e.x+dir*2;sound.slam();G.shake(1);W.kick(x,1.5);W.wave(x,.5,1.1);X.fx('slam',x,.05,{life:1.1});shock(x,dir,8,e.dm*.7);shock(e.x-dir,-dir,7,e.dm*.7);zone('fire',x+dir*1.4,1.3,2.8);if(Math.abs(p.x-x)<1.7)hit(e,m,1.5)});break}}
 function think(e,dt,fast,busy,mx,over){const K=e.K,dx=p.x-e.x,ad=Math.abs(dx),s=Math.sign(dx)||1;if(e.haste>0){e.haste-=dt;fast*=1.32;if(rnd()<dt*6)X.spray('fire',e.x,(e.y||0)+K.h*.85,1,{v:30,up:50})}
  if(e.k==='bloat')e.f.swell=(e.f.swell||0)*(1-dt*2);
  if(e.s==='walk'){e.under=0;e.mk=e.sp=e.pull=0;e.rope=0;if(e.f.thr)e.f.thr=null;face(e);e.cool-=dt*(e.haste>0?1.3:1);
   // where he wants to be
   let want=K.reach*.86,go=0;const sp=K.v*fast*(e.leg?.45:e.hp<e.max*.35&&!K.boss?.8:1);
   if(K.fly!=null){const hv=K.fly+(e.k==='crow'?.22*Math.sin(e.anim*2.3):.09*Math.sin(e.anim*2));e.y+=(hv-e.y)*(1-Math.exp(-dt*3.4))}
   if(e.k==='crow'){const side=e.sd||=rnd()<.5?-1:1;if(rnd()<dt*.25)e.sd=-side;const g=inside(p.x+side*(3.4+.8*Math.sin(e.anim)));go=clamp((g-e.x)*1.6,-1,1)}
   else if(e.k==='drummer'&&G.foes.some(o=>o!==e&&o.s!=='die')&&ad<5.2)go=-s*.9;
   else if(ad>want+.2)go=s;else if(e.cool>0&&ad<want*.55)go=-s*.6;
   e.x=inside(e.x+go*sp*dt);for(const o of G.foes)if(o!==e&&o.s!=='die'&&Math.abs(o.x-e.x)<.95&&(o.K.fly>.3)===(K.fly>.3))e.x+=(e.x>o.x?1:-1)*dt*1.1;
   if(e.cool<=0&&busy<mx&&!over){const n=choose(e,ad);if(n){begin(e,n,fast);}else e.cool=.12}return 0}
  if(e.s==='wind'){const u=Math.min(1,e.t/e.du);wind(e,dt,u,dx);if(u>.62&&!e.gl){e.gl=1;if(!e.under){const y=(e.y||0)+K.h*.86+(e.k==='crow'?.1:0);W.burst(e.x-e.face*.4,y,.4,9,{kind:'ember',v:3.4,up:.5,life:.35,g:2});X.fx('parry',e.x-e.face*.4,y,{life:.22})}}if(u>=1){if(!/burst|fall|roll/.test(e.mv)){if(e.mv!=='dive')face(e)}e.s='strike';e.t=0;e.du=e.m.s/(e.mv==='roll'?1:Math.min(1.25,fast));e.did=0;e.gl=0;e.jx=e.x;if(e.mv==='dive'||e.mv==='roll'||e.mv==='rush')face(e);sound.swing(K.boss||/drop|fall|stomp/.test(e.mv)?1.8:.7)}return .02+.48*u}
  if(e.s==='strike'){const u=Math.min(1,e.t/e.du),was=e.s;strike(e,dt,u,-e.face);if(e.s!==was)return 0;if(u>=1){e.s='rec';e.t=0;e.du=e.m.r/fast;e.cool=(K.boss?.25:.4+rnd()*.8)/fast;if(K.fly==null)e.y=0;e.under=0;if(e.f.thr&&!e.cutRope)e.f.thr=null;e.rope=0}return 1}
  if(e.s==='rec'){if(e.k==='bell'&&e.mv==='fall')e.y=0;if(e.t>e.du){e.s='walk';e.t=0}return .4}return 0}
 // the shield: light blows only eat the wood, and only from the front
 function blocked(e,A,hv,d,k0=1){if(!(e.door>0)||e.s==='down'||e.s==='air')return false;if(d*e.face>0===false)return false;if(d!==e.face)return false;if(A.trip||A.air)return false;const w=A.dmg*(hv||A.big?2.1:.8)*k0;e.door-=w;const x=e.x-e.face*.5;sound.wood?.(1);sound.clang();X.spray('wood',x,1.3,hv?34:14,{dir:d,v:190,up:100,size:3});X.fx('parry',x,1.4);for(let i=0;i<(hv?5:2);i++)W.alive?.toss('splinter',x,1+rnd(),.3,{dir:d,up:3,s:.6});e.f.jolt?.(d,.5);if(e.door<=0){e.f.cut?.('dr',d*4,4);if(e.f.hide)e.f.hide.dr=1;sound.crumble?.();G.shake(.6);X.spray('wood',x,1.3,60,{dir:d,v:260,up:190,size:4});for(let i=0;i<7;i++)W.alive?.toss(i%2?'plank':'splinter',x,.6+rnd()*1.2,.3,{dir:d,up:4,s:.8});ui.word('انكسر الباب',e.x,2.9);e.s='stun';e.t=0;e.sl=1.2;e.vx=d*4}else{if(e.s!=='strike'&&!(e.s==='wind'&&e.t>e.du*.5)){e.x+=d*.12}}return true}
 // whatever he was in the middle of is over
 function stop(e){e.under=0;e.rope=0;e.pull=0;if(e.f.thr)e.f.thr=null;if(e.k==='bloat')e.f.swell=0}
 // what is left when he dies
 function last(e){if(e.k==='bloat'){sound.puff?.();sound.fire();X.spray('gas',e.x,1.1,110,{v:260,up:60,size:5});G.shake(.7);W.wave(e.x,1,1);zone('gas',e.x,1.8,2.6);later(.06,()=>{for(const o of G.foes)if(o!==e&&o.s!=='die'&&o.s!=='rise'&&Math.abs(o.x-e.x)<2.7)G.damage(o,{dmg:26,push:6,lift:4},false,1);if(Math.abs(p.x-e.x)<1.35)hurt(9,e.x,'bloat',1.7)})}
  else if(e.k==='burnt'){zone('fire',e.x,1.1,2.4);sound.fire()}else if(e.k==='bell')sound.toll?.();else if(e.k==='crow')for(let i=0;i<9;i++)W.burst(e.x,1.3,.3,1,{kind:'ink',v:4,up:3})}
 function step(dt){for(const z of zones){z.t+=dt;z.n-=dt;const k=1-Math.max(0,z.t/z.life-.75)*4;if(rnd()<dt*(z.kind==='gas'?26:16)*k)X.spray(z.kind,z.x+(rnd()-.5)*2*z.r,.1+rnd()*(z.kind==='gas'?1.3:.3),2,{v:26,up:z.kind==='gas'?10:60,size:z.kind==='gas'?4:2});if(z.n<=0&&Math.abs(p.x-z.x)<z.r&&p.y<(z.kind==='gas'?1.4:.7)&&p.s!=='dodge'&&!G.over&&z.t<z.life*.92){z.n=.45;p.hp=Math.max(1,p.hp-(z.kind==='gas'?3.5:5));ui.sting?.(z.kind);X.spray(z.kind,p.x,1.2,8,{v:80,up:40})}}zones=zones.filter(z=>z.t<z.life);
  for(const s of shots){s.t+=dt;s.vy-=(s.by?13:9)*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.m.position.set(s.x,s.y,.05);s.m.rotation.set(s.t*5,s.t*3,s.t*7);let end=0;if(s.by){if(Math.abs(s.x-p.x)<.6&&s.y<p.y+2.1&&s.y>p.y-.1){hurt(s.dmg,s.x-.1,'crow',9);end=1}}else if(s.to&&s.to.s!=='die'&&Math.abs(s.x-s.to.x)<.7&&s.t>.12){G.damage(s.to,{dmg:26,push:4,lift:3},false,1);end=1}if(s.y<.1||s.t>3)end=1;if(end){W.scene.remove(s.m);s.gone=1;sound.thud?.(.6);X.spray('salt',s.x,Math.max(.1,s.y),18,{v:140,up:90});W.burst(s.x,.1,.3,8,{kind:'dust',v:3,up:2})}}shots=shots.filter(s=>!s.gone);
  for(const r of rings){r.t+=dt;const u=r.t/r.life;r.m.scale.setScalar(Math.max(.01,r.r*(r.r<1.6?1.25-.25*u:ease(u))));r.m.material.opacity=r.r<1.6?.5+.5*Math.sin(r.t*30):1-u;if(u>=1){W.scene.remove(r.m);r.m.material.dispose();r.gone=1}}rings=rings.filter(r=>!r.gone)}
 const clear=()=>{for(const s of shots)W.scene.remove(s.m);for(const r of rings){W.scene.remove(r.m);r.m.material.dispose()}zones=[];shots=[];rings=[]};
 return{think,begin,stop,step,clear,met,blocked,last,get zones(){return zones},get shots(){return shots},warm:[[salt,stoneM],[ringG,ringM([4,1,.2])]]}}
