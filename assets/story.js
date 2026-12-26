// 이야기: 빈 땅, 공장(마지막에 불이 꺼진다), 다시 빈 땅 (three.js r128)
try{
const T=THREE,cv=document.getElementById('c'),R=new T.WebGLRenderer({canvas:cv,antialias:true});
R.setPixelRatio(Math.min(devicePixelRatio,2));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
const S=new T.Scene(),cam=new T.OrthographicCamera(-10,10,10,-10,-100,200);
const hemi=new T.HemisphereLight('#fff4ea','#c98d74',.75),sun=new T.DirectionalLight('#fff1d8',.95);S.add(hemi,sun);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:-40,far:80});sun.shadow.bias=-.0006;
const M=c=>new T.MeshLambertMaterial({color:c}),m={sand:M('#eeb18f'),slab:M('#e9e2da'),steel:M('#c8402f'),wall:M('#fbf6ef'),roof:M('#3b6fb5'),glass:M('#7fb7d9'),mach:M('#2f8f86'),belt:M('#3a3a46'),trunk:M('#7a4b3a'),leaf:M('#5f9150'),leaf2:M('#7aa857'),road:M('#8a7a80'),gate:M('#c8402f'),tank:M('#2b2b36'),box:M('#e3a85a'),skin:M('#7b4a35')};
const still=[],G=[];// [객체, 시작, 끝, 방식]
const box=(w,h,d,mt,x,y,z)=>{const g=new T.BoxGeometry(w,h,d);g.translate(0,h/2,0);const o=new T.Mesh(g,mt);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;S.add(o);return o};
const at=(o,a,b=a+.35,k='y')=>{G.push([o,a,b,k]);return o};
const ground=new T.Mesh(new T.PlaneGeometry(400,400),m.sand);ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;S.add(ground);
box(60,.04,2.6,m.road,0,0,10.5);
const tree=(x,z,s)=>{const g=new T.Group();const t=new T.Mesh(new T.CylinderGeometry(.1,.16,1.4,6),m.trunk);t.position.y=.7;g.add(t);[[0,1.9,0,.85],[.5,1.6,.2,.6],[-.5,1.65,-.2,.62]].forEach(([a,b,c,r],i)=>{const l=new T.Mesh(new T.IcosahedronGeometry(r,1),i?m.leaf2:m.leaf);l.position.set(a,b,c);g.add(l)});g.traverse(o=>o.castShadow=true);g.position.set(x,0,z);g.scale.setScalar(s);S.add(g);return g};
[[-11,7,1.3],[-13,-3,1],[12,7.6,1.1],[13.5,-5,1.4],[-9,-9,.9],[8,-10,1.1],[-15,3,.8],[16,2,.9]].forEach(a=>{const o=tree(...a);o.userData.s=a[2];o.userData.x=a[0];still.push(o)});
[[-9,3,.7],[-7.6,7.4,.6],[9.6,6.8,.7],[10.2,2,.6]].forEach((a,i)=>at(tree(...a),3.6+i*.1));
// 기초
at(box(14,.3,10,m.slab,0,0,0),.35,.7);
// 기둥과 보 (3층)
for(let f=0;f<3;f++)for(let i=0;i<5;i++)for(let j=0;j<4;j++){if(f>0&&i>2)continue;at(box(.24,2,.24,m.steel,-6.6+i*3.3,.3+f*2.1,-4.6+j*3.07),.75+f*.25+i*.03+j*.02,1.05+f*.25+i*.03)}
for(let f=0;f<3;f++){const L=f?6.84:13.44,cx=f?-3.3:0;[-4.6,-1.53,1.54,4.61].forEach(z=>at(box(L,.12,.24,m.steel,cx,2.28+f*2.1,z),1.1+f*.25,1.4+f*.25,'x'))}
// 벽: 뒤와 왼쪽은 막고, 앞쪽은 창 아래 벽만
for(let f=0;f<3;f++){const L=f?6.84:13.44,cx=f?-3.3:0,y=.3+f*2.1,t=1.7+f*.16;
 at(box(L,2.1,.16,m.wall,cx,y,-4.76),t);at(box(.16,2.1,9.5,m.wall,-6.78,y,0),t+.05);
 at(box(L,.6,.14,m.wall,cx,y,4.76),t+.1);at(box(.14,.6,9.5,m.wall,f?.1:6.78,y,0),t+.1);
 for(let i=0;i<(f?2:4);i++)at(box(2.7,1.1,.06,m.glass,-4.95+i*3.3,y+.7,-4.66),t+.2);
 if(f<2)at(box(6.9,.12,9.5,m.slab,-3.35,y+2.02,0),t+.12)}
at(box(7.1,.18,9.8,m.roof,-3.35,6.6,0),2.2,2.5,'x');
for(let i=0;i<4;i++){const s=new T.Shape();s.moveTo(0,0);s.lineTo(1.62,0);s.lineTo(0,1);const g=new T.ExtrudeGeometry(s,{depth:3.2,bevelEnabled:false});const o=new T.Mesh(g,m.roof);o.position.set(.25+i*1.63,2.4,-4.7);o.castShadow=true;S.add(o);at(o,2.25+i*.06,2.6+i*.06)}
{const t=new T.Mesh(new T.CylinderGeometry(.55,.55,1,18).translate(0,.5,0),m.tank);t.castShadow=true;t.position.set(-5.4,6.78,-3.2);S.add(t);at(t,2.5);const u=t.clone();u.position.x=-4;S.add(u);at(u,2.55)}
// 설비
at(box(5.6,.5,.8,m.belt,3.6,.3,2.6),2.3,2.6,'x');at(box(5.6,.5,.8,m.belt,3.6,.3,.4),2.35,2.65,'x');
[[-5.2,2.8],[-3.2,2.8],[-5.2,.2],[-3.2,.2]].forEach(([x,z],i)=>{at(box(1.2,1.1,1.1,m.mach,x,.3,z),2.3+i*.05);at(box(.5,.35,.5,m.steel,x,1.4,z),2.35+i*.05)});
const mov=[];for(let i=0;i<8;i++){const b=box(.42,.42,.42,m.box,0,.8,i%2?.4:2.6);b.userData.o=i/8;mov.push(b);at(b,3.5,3.7,'s')}
// 사람
const shirts=['#3b6fb5','#e9537a','#f4b43a','#2f8f86','#fbf6ef','#8a5bd0'],ppl=[];
const man=(x,z,y,c,i)=>{const g=new T.Group(),b=new T.Mesh(new T.CylinderGeometry(.15,.2,.62,10),M(c));b.position.y=.42;const h=new T.Mesh(new T.SphereGeometry(.15,12,10),m.skin);h.position.y=.88;g.add(b,h);g.traverse(o=>o.castShadow=true);g.position.set(x,y,z);g.userData={x,z,i};S.add(g);ppl.push(g);return g};
[[1.6,3.5],[3,3.5],[4.4,3.5],[5.6,3.5],[1.8,1.5],[3.4,1.5],[5,1.5],[-4.2,1.6],[-2.1,3.2],[-2.2,.6],[2,6.6],[3,7.4],[-1,7],[-4,6.9],[.4,8.2],[-6,8]].forEach(([x,z],i)=>at(man(x,z,z>5?0:.3,shirts[i%6],i),2.4+i*.035,2.65+i*.035,'s'));
[[-5,2],[-3,3.4],[-1.4,1],[-4.6,-1]].forEach(([x,z],i)=>at(man(x,z,2.5,shirts[(i+2)%6],20+i),2.8+i*.04,3+i*.04,'s'));
const last=man(1.2,8.2,0,'#fbf6ef',99);ppl.pop();
// 실내등
const lamps=[];[[-3.3,1.8,2],[3.4,1.8,1.6],[-3.3,3.9,1],[-3.3,6,1]].forEach(([x,y,z])=>{const l=new T.PointLight('#ffc36b',0,11,1.6);l.position.set(x,y,z);S.add(l);lamps.push(l)});

const N0=G.length;G.forEach(g=>{const o=g[0];if(o.type==='Group'&&!ppl.includes(o)&&!mov.includes(o))g[4]=1;if(o.position.x<0)g[4]=0}); // 심은 나무는 남긴다
// 다시 빈 땅: 작업실과 우체통
const hut=new T.Group(),pb=new T.Group(),mk=(p,w,h,d,mt,x,y,z)=>{const g=new T.BoxGeometry(w,h,d);g.translate(0,h/2,0);const o=new T.Mesh(g,mt);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
const wood=M('#b9764a'),dk=M('#2b2140'),wh=M('#ffffff'),lit=new T.MeshBasicMaterial({color:'#ffd98a'});
mk(hut,5.4,.2,4.2,m.slab,0,0,0);mk(hut,4.8,2.3,3.4,m.wall,0,.2,0);mk(hut,1,1.7,.1,wood,1.35,.2,1.72);mk(hut,.1,.1,.1,m.tank,1.68,1,1.8);
mk(hut,1.9,1.1,.1,dk,-1,.95,1.7);mk(hut,1.7,.9,.12,lit,-1,1.05,1.7);mk(hut,.08,.9,.14,dk,-1,1.05,1.71);mk(hut,2.2,.1,.3,wood,-1,.85,1.82);mk(hut,.12,1.1,1.6,m.glass,2.36,.95,0);
{const s=new T.Shape();s.moveTo(-2.1,0);s.lineTo(2.1,0);s.lineTo(0,1.5);const g=new T.ExtrudeGeometry(s,{depth:4.8,bevelEnabled:false});g.translate(0,0,-2.4);g.rotateY(Math.PI/2);const o=new T.Mesh(g,m.wall);o.scale.z=.82;o.position.y=2.5;o.castShadow=true;hut.add(o);
 const an=Math.atan2(1.5,2.1);[1,-1].forEach(k=>{const r=new T.Mesh(new T.BoxGeometry(5.5,.16,2.75),m.roof);r.position.set(0,3.24,k*.98);r.rotation.x=k*an*.96;r.castShadow=true;hut.add(r)})}
mk(hut,.5,1.5,.5,m.steel,-1.5,3.1,-.7);
mk(hut,2.2,.12,.9,wood,-1.2,.75,3.3);[[-2.1,3],[-.3,3],[-2.1,3.6],[-.3,3.6]].forEach(([x,z])=>mk(hut,.1,.75,.1,wood,x,0,z));mk(hut,.42,.42,.42,m.box,-1.8,.87,3.3);mk(hut,.3,.3,.3,m.steel,-1.2,.87,3.2);mk(hut,.6,.08,.16,m.mach,-.6,.87,3.4);
hut.position.set(-3.6,0,-1.2);S.add(hut);
mk(pb,.9,.16,.9,m.slab,0,0,0);mk(pb,.22,.9,.22,m.tank,0,.1,0);mk(pb,1.05,1.25,.8,m.steel,0,1,0);
{const g=new T.CylinderGeometry(.525,.525,.8,24,1,false,0,Math.PI);g.rotateX(Math.PI/2);g.rotateZ(Math.PI/2);const o=new T.Mesh(g,m.steel);o.position.y=2.25;o.castShadow=true;pb.add(o);const c=new T.Mesh(new T.CircleGeometry(.525,24,0,Math.PI),m.steel);c.position.set(0,2.25,.402);pb.add(c)}
mk(pb,.7,.1,.06,dk,0,2.08,.4);mk(pb,.7,.46,.05,wh,0,1.35,.4);{const e=mk(pb,.5,.34,.04,wh,.05,2.05,.55);e.rotation.x=-.5}
pb.position.set(4.2,0,2.6);pb.rotation.y=.35;S.add(pb);
const st=[];for(let i=0;i<9;i++){const s=new T.Mesh(new T.CylinderGeometry(.34,.38,.08,9),m.slab);s.position.set(-2+i*.72,.04,2.5+Math.sin(i*.7)*.5);s.receiveShadow=true;S.add(s);st.push(s)}
const late=[[hut,5.5,5.85],[pb,5.65,5.95],...st.map((s,i)=>[s,5.6+i*.03,5.75+i*.03])];
const bg=['#f6cdb4','#f8d9b8','#bfe0ea','#a9d8ea','#ffbf8a','#3a2a5e','#c5e3ea'],gd=['#eeb18f','#efb890','#e9b592','#eab28c','#f0a878','#6a4d96','#eeb18f'],li=[.85,.88,.92,.92,.9,.28,.84],EN=6;
const cl=v=>Math.max(0,Math.min(1,v)),col=(a,p)=>{const i=Math.min(EN-1,p|0);return new T.Color(a[i]).lerp(new T.Color(a[i+1]),cl(p-i))},num=(a,p)=>{const i=Math.min(EN-1,p|0);return a[i]+(a[i+1]-a[i])*cl(p-i)};
const $=i=>document.getElementById(i),secs=[...document.querySelectorAll('.ch')],dots=$('dots'),head=document.querySelector('header'),story=$('story'),tags=[[$('tg1'),hut,4.6],[$('tg2'),pb,3.1]];
dots.innerHTML=secs.map((s,i)=>`<a href="#s${i}" aria-label="${s.querySelector('h1,h2').textContent}"></a>`).join('');
const ST=[0,4,6];let idx=0,p=0,W=0,H=0;const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,v3=new T.Vector3();
function target(){const mid=innerHeight*.5;let r=0;secs.forEach((s,i)=>{const b=s.getBoundingClientRect(),c=b.top+b.height/2;if(c<=mid||i===0){const n=secs[i+1];if(n){const nb=n.getBoundingClientRect(),nc=nb.top+nb.height/2;r=i+cl((mid-c)/(nc-c))}else r=i}});idx=r;const k=Math.min(ST.length-2,r|0);return ST[k]+(ST[k+1]-ST[k])*cl(r-k)}
const ease=t=>1-(1-t)**3;
function frame(t){requestAnimationFrame(frame);const sb=story.getBoundingClientRect().bottom,out=sb<90;head.classList.toggle('solid',out);dots.hidden=sb<innerHeight*.75;const g=target();p+=calm?g-p:(g-p)*.08;
 if(out&&W)return;
 if(cv.clientWidth!==W||cv.clientHeight!==H){W=cv.clientWidth;H=cv.clientHeight;R.setSize(W,H,false)}
 const nar=W<760,zm=num([1,1,1,1,1,1,nar?.86:.6],p),z=(nar?13.5:Math.max(9.8,17.5*H/W))*zm,a=W/H;
 cam.left=-z*a;cam.right=z*a;cam.top=z;cam.bottom=-z;const th=.72+Math.min(p,5)*.07-Math.max(0,p-5)*.75;cam.position.set(Math.sin(th)*30,24,Math.cos(th)*30);cam.lookAt(0,1.5,0);
 const ox=nar?-z*a*.12*cl(p-5):-z*a*.37,oy=nar?z*.3:0;cam.left+=ox;cam.right+=ox;cam.top+=oy;cam.bottom+=oy;cam.updateProjectionMatrix();
 S.background=col(bg,p);m.sand.color=col(gd,p);const L=num(li,p);sun.intensity=.95*L;hemi.intensity=.75*Math.max(.42,L);
 const h=num([.9,.7,.5,.35,1.15,1.35,.5],p);sun.position.set(-14*Math.sin(h)-4,18*Math.cos(h)+4,12);
 const off=Math.max(0,p-4.25)/.75,gone=1-cl((p-5)*4);
 lamps.forEach((l,i)=>{const on=cl((p-3.5)*1.6),k=i===1?0:.25+i*.2;l.intensity=on*(p>4.3?1-cl((off-k)*5):1)*1.5*gone});lamps[0].intensity=Math.max(lamps[0].intensity,p>4.4?1.3*gone:0);
 for(const[o,s,e,k,keep]of G){let v=ease(cl((p-s)/(e-s)));if(ppl.includes(o))v*=1-ease(cl((p-4.3-(o.userData.i%12)*.03)/.2));if(mov.includes(o)&&p>4.4)v*=Math.max(0,1-(p-4.4)*6);if(!keep&&p>5)v*=1-ease(cl((p-5.05-(3-Math.min(3,s))*.12)/.25));o.visible=v>.002;const q=Math.max(.001,v);if(k==='y')o.scale.y=q*(o.userData.s||1);else if(k==='x')o.scale.x=q;else o.scale.setScalar(q)}
 for(const[o,s,e]of late){const v=ease(cl((p-s)/(e-s)));o.visible=v>.002;o.scale.setScalar(Math.max(.001,v))}
 still.forEach(o=>{if(o.userData.x<-10)o.scale.setScalar(Math.max(.001,o.userData.s*(1-ease(cl((p-5.1)/.35)))))});
 secs.forEach(s=>{const d=s.firstElementChild;d.style.opacity=nar?1:cl((d.getBoundingClientRect().top-34)/60)});
 const w=ease(cl((p-5.2)/.6));last.visible=p>4.4;last.position.set(1.2,0,8.2-w*4.4);
 if(!calm){mov.forEach(b=>b.position.x=.9+((t/7000+b.userData.o)%1)*5.3);ppl.forEach(o=>{o.position.x=o.userData.x+Math.sin(t/1300+o.userData.i*2)*.13;o.rotation.y=Math.sin(t/1700+o.userData.i)})}else mov.forEach(b=>b.position.x=.9+b.userData.o*5.3);
 const cur=Math.round(idx);[...dots.children].forEach((d,i)=>d.setAttribute('aria-current',i===cur));head.style.color=dots.style.color=story.style.color=p>4.5&&p<5.62&&!out?'#fff':'';
 R.render(S,cam);const on=p>5.8;tags.forEach(([el,o,y])=>{el.classList.toggle('on',on);el.tabIndex=on?0:-1;if(on){v3.copy(o.position);v3.y=y;v3.project(cam);el.style.transform=`translate(calc(${(v3.x+1)/2*W}px - 50%),calc(${(1-v3.y)/2*H}px - 100%))`}})}
requestAnimationFrame(frame);
}catch(e){document.documentElement.classList.add('flat');console.warn('입체 그림을 그릴 수 없어 글만 표시합니다.',e)}
