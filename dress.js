// The clothes: what each one gives, what it takes, and the screen where you see him move in them before you choose.
import {ATK} from './game.js';
// def: how much of a blow gets through, run / dash: how fast and how far, cost: what a dodge drinks, air: how fast breath returns, firm: small blows do not stop him
export const FITS={
 salt:{name:'رداء الملح',line:'لبسه الأول. خفيف، ويعرف جسمه.',plus:'متوازن، بلا مفاجآت',minus:'ما يتميّز في شي',def:1,run:1,dash:1,cost:1,air:1,bars:[3,3,3,3]},
 fort:{name:'قلعة الملح',line:'حديد أجراس مصهورة، ونقوش بيوت نجد.',plus:'الضربة الخفيفة ما توقفه، ويوصله ضرر أقل',minus:'خطوته ثقيلة، وتفاديه قصير',def:.8,run:.88,dash:.78,cost:1.3,air:.92,firm:1,bars:[5,2,2,2.5],after:0},
 rider:{name:'فارس السموم',line:'بشت أسود وعمامة، وحديد قليل.',plus:'أسرع، وتفاديه أطول، ونَفَسه يرجع بسرعة',minus:'اللي يصيبه يوجعه أكثر',def:1.1,run:1.15,dash:1.25,cost:.75,air:1.3,bars:[1.5,5,5,5],after:1},
 wind:{name:'ظلّ الريح',line:'قلنسوة ولفائف ونصف وجه من عظم.',plus:'ضرباته أسرع من عين الوحش',minus:'ضربته أخف، وجسمه مكشوف',def:1.14,run:1.1,dash:1.12,cost:.95,air:1.1,quick:1.16,light:.9,heavy:.9,bars:[1,4.5,4.5,3.5],after:2},
 tide:{name:'سيّد المدّ',line:'ألواح مطلية بلون الدم، وراية ما نزلت.',plus:'الضربات الكبيرة تهدّ أكثر بكثير',minus:'نَفَسه يرجع ببطء',def:.94,run:.96,dash:.95,cost:1.1,air:.7,heavy:1.24,bars:[4,3,2.5,1.5],after:3},
 keeper:{name:'حارس الثِّقَل',line:'برونز الجرس القديم، وشقوقه للحين حارة.',plus:'يشحن الهدّة بنص الوقت، وكل وحش يطيح يداويه',minus:'تفاديه غالي وقصير، وضربته الخفيفة أهدى',def:.92,run:.94,dash:.84,cost:1.35,air:1,charge:.5,heal:4,light:.92,bars:[4.5,2.5,1.5,3],after:4}};
const STAT=['الحماية','السرعة','التفادي','النَّفَس'];
// he shows every kind of movement, one after the other: [pose, seconds]
const SHOW=[['idle',1.5],['run',1.5],['s1',.44],['s2',.44],['s3',.8],['idle',.8],['spin',1.05],['idle',.6],['rise',.8],['hv',1.15],['idle',1],['dodge',.4],['thrust',.7]];
export function makeDress({W,hero,ui,sound,panel,shut,save}){let calm=0;
 const{T}=W;let on=null,list=[],i=0,k=0,u=0,rn=0,spin=0,seen={};
 // a well lid to stand on, and darkness behind it so nothing else speaks
 const g=new T.Group(),lid=new T.Mesh(new T.CylinderGeometry(1.45,1.5,.16,40),W.lidM),rim=new T.Mesh(new T.TorusGeometry(1.44,.07,8,48),W.ironM),
  back=new T.Mesh(new T.PlaneGeometry(40,24),new T.ShaderMaterial({uniforms:{k:{value:0}},vertexShader:'varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float k;varying vec2 u;void main(){float d=length((u-vec2(-.06,-.05))*vec2(3.4,2.5));vec3 c=mix(vec3(.105,.036,.022),vec3(.006,.005,.01),smoothstep(0.,1.,d));gl_FragColor=vec4(c*(.35+.65*k),1.);}'}));
 lid.position.y=.08;rim.rotation.x=Math.PI/2;rim.position.y=.16;lid.receiveShadow=lid.castShadow=true;back.position.set(0,3,-1.5);g.add(lid,rim,back);g.visible=false;W.scene.add(g);
 const bar=v=>`<i class="cells">${[1,2,3,4,5].map(n=>`<u style="--f:${Math.max(0,Math.min(1,v-n+1))*100}%"></u>`).join('')}</i>`;
 function draw(){const n=list[i],f=FITS[n],open=on.open(n),wearing=n===on.now;const p=panel(`<div class="fit"><p class="cap">${on.fresh&&n===on.first?'انفتح لبس جديد':'ملابس ضاري'}</p><div class="pick"><button class="arrow" id="prev" aria-label="السابق">‹</button><h2>${f.name}</h2><button class="arrow" id="next" aria-label="التالي">›</button></div><p class="line">${f.line}</p><p class="plus">${f.plus}</p><p class="minus">${f.minus}</p><div class="stats">${STAT.map((s,j)=>`<span>${s}</span>${bar(f.bars[j])}`).join('')}</div><div class="row"><button class="btn big" id="wear" ${open?'':'disabled'}>${!open?'مقفول':wearing?'لابسه الحين':'البسه'}</button><button class="btn" id="back">${on.fresh?'خلّه بعدين':'ارجع'}</button></div><p class="dots">${list.map((_,j)=>`<b class="${j===i?'on':''}"></b>`).join('')}</p></div>`);
  p.classList.add('dressing');p.querySelector('#prev').onclick=()=>turn(-1);p.querySelector('#next').onclick=()=>turn(1);p.querySelector('#wear').onclick=take;p.querySelector('#back').onclick=()=>close();p.querySelector('#wear').focus({preventScroll:true})}
 function turn(d){i=(i+d+list.length)%list.length;hero.wear(list[i]);k=1;u=0;spin=1;hero.push?.(1.3,d);sound.dodge?.();W.pix.spray('salt',g.position.x,1.4,26,{v:150,up:90,size:2});draw()}
 function take(){const n=list[i];if(!on.open(n))return;on.now=n;save(n);sound.gift?.();sound.clang?.();ui.buzz([20,30,60]);W.wave(g.position.x,1.6,.8);W.pix.spray('fire',g.position.x,1.2,50,{v:210,up:170,size:3});close(n)}
 function close(n){const o=on;W.post.draw.value=o.draw;hero.wear(o.now);hero.at(o.x,o.y,0);on=null;g.visible=false;document.querySelector('#panel').classList.remove('dressing');shut();o.done?.(n)}
 return{get on(){return!!on},FITS,
  // the first drawing of an outfit takes a moment, so it happens while nothing is moving
  async ready(){for(const n of Object.keys(FITS)){if(seen[n])continue;await W.bake(n);seen[n]=1;await new Promise(r=>setTimeout(r,60))}},
  open({x,y=0,now,first,open,done,fresh}){list=Object.keys(FITS);on={x,y,now,first,open,done,fresh,draw:W.post.draw.value};W.post.draw.value=2;i=Math.max(0,list.indexOf(first||now));hero.wear(list[i]);hero.face=1;k=0;u=0;g.position.set(x,0,5.8);g.visible=true;back.material.uniforms.k.value=0;draw();
   if(fresh){calm=performance.now()+900;sound.gong?.();sound.surge?.();ui.buzz([40,30,120]);W.wave(x,1.6,1.3)}},
  key(c){if(!on)return false;if(performance.now()<calm)return true;if(c==='KeyA'||c==='ArrowLeft')turn(1);else if(c==='KeyD'||c==='ArrowRight')turn(-1);else if(c==='KeyE'||c==='Enter')take();else if(c==='Escape')close();else return false;return true},
  frame(t,dt){const q=back.material.uniforms.k;q.value+=(1-q.value)*(1-Math.exp(-dt*7));const[n,d]=SHOW[k];u+=dt;if(n==='run')rn+=dt*1.75;hero.pose(n,n==='idle'?t*.55:n==='run'?rn:Math.min(1,u/(ATK[n]?ATK[n].d*.9:d)));if(u>=d){k=(k+1)%SHOW.length;u=0;if(/^s|hv|spin|rise|thrust/.test(SHOW[k][0]))sound.swing?.(.35)}
   const X=g.position.x,Z=g.position.z;hero.at(X,.16,Z);hero.lookAt=0;hero.flash=0;hero.step(dt);lid.rotation.y+=dt*.25;if(Math.random()<dt*2)hero.push?.(.35,Math.random()<.5?1:-1);
   const c=W.cam,a=c.aspect,wide=a>1.25,D=wide?8.4:Math.min(14,9.6/Math.max(.5,a)),ox=wide?1.75*Math.min(1.25,a/1.6):0;c.position.set(X+ox+Math.sin(t*.35)*.12,wide?1.95:2.4,Z+D);c.lookAt(X+ox,wide?1.62:.7,Z);
   W.spark.position.set(X+1.5,2.6+Math.sin(t*9)*.05,Z+2.2);W.spark.intensity=30+5*Math.sin(t*11)*Math.sin(t*6.3);W.crack.value=.9;W.trailFade();if(Math.random()<dt*9)W.pix.spray('fire',X+(Math.random()-.5)*3,.2,1,{v:16,up:46,size:2});W.render(t,dt,X)}}}
