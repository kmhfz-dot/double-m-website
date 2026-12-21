/* Double M — cinematic design showcase and an original, conceptual 3D villa. */
(()=>{
'use strict';
const dict={
 navExperience:['Villa experience','تجربة الفيلا'],showOver:['THE VILLA EXPERIENCE','تجربة الفيلا'],showTitle:['A home, in every light.','منزل في كل أوقاته.'],showDesc:['Discover the villa through a cinematic sequence of architectural views, interiors and evening atmosphere. Take your time or play the visual story.','اكتشف الفيلا عبر عرض سينمائي للواجهات والمساحات الداخلية والأجواء المسائية. تصفح المشاهد أو شغّل العرض.'],villaConcept:['Villa design concept','تصور تصميم الفيلا'],viewInTour:['Explore in 360° ↗','استكشف بجولة ٣٦٠° ↗'],playShow:['▶ Play','▶ تشغيل'],pauseShow:['Ⅱ Pause','Ⅱ إيقاف مؤقت'],showNote:['A sequence of illustrative villa design views, not a film of a completed property.','تسلسل من المشاهد التصورية للفيلا، وليس تصويراً لمشروع منفذ.'],openModel:['Explore the 3D villa ↓','استكشف الفيلا ثلاثية الأبعاد ↓'],
 modelOver:['INTERACTIVE VILLA MODEL','نموذج الفيلا التفاعلي'],modelTitle:['See the whole picture.','شاهد الصورة الكاملة.'],modelDesc:['Orbit the house, look down from above and lift away the roof to explore the furnished floors. Designed to help you imagine how the spaces connect.','أدر النموذج وشاهده من الأعلى وأزل السقف لاستكشاف الطوابق المؤثثة وتصور العلاقة بين المساحات.'],modelFull:['Full villa','الفيلا كاملة'],modelGround:['Ground floor','الطابق الأرضي'],modelUpper:['Upper floor','الطابق العلوي'],modelRoof:['Roof terrace','تراس السطح'],modelFullDetail:['Exterior, pool & garden','الواجهات والمسبح والحديقة'],modelGroundDetail:['Living, foyer & kitchen','المعيشة والبهو والمطبخ'],modelUpperDetail:['Bedrooms & bathrooms','غرف النوم والحمامات'],modelRoofDetail:['Outdoor seating','جلسات خارجية'],modelChoose:['Choose a view','اختر طريقة العرض'],modelOrbit:['Perspective','منظور'],modelFront:['Front','الأمام'],modelRear:['Rear','الخلف'],modelTop:['Top','من الأعلى'],modelHint:['Drag to orbit · scroll or pinch to zoom','اسحب للتدوير · مرّر أو قرّب بإصبعين للتكبير'],modelFallback:['This device cannot display the interactive model. You can still explore the villa in 360°.','لا يمكن لهذا الجهاز عرض النموذج التفاعلي. يمكنك استكشاف الفيلا بجولة ٣٦٠°.'],modelDisclaimer:['Conceptual 3D representation inspired by the virtual villa. The geometry, room arrangement and proportions are illustrative, not a measured architectural or construction model.','تصور ثلاثي الأبعاد مستوحى من الفيلا الافتراضية. الأبعاد وتوزيع الغرف والنسب توضيحية وليست مخططًا معماريًا أو إنشائيًا مقاسًا.']
};
Object.entries(dict).forEach(([k,v])=>copy[k]=L(...v));
const pair=(a,b)=>L(a,b), T=t, el=$;
const scenes=[
 {src:'tour-villa-cover',k:pair('ARRIVAL','الوصول'),title:pair('A grand first impression.','انطباع أول مميز.'),desc:pair('Warm stone, bronze detailing and an inviting entrance.','حجر دافئ وتفاصيل برونزية ومدخل يرحب بك.'),room:0,position:'center 55%'},
 {src:'tour-rear-exterior',k:pair('COURTYARD','الفناء'),title:pair('A private retreat.','ملاذ خاص.'),desc:pair('Landscaped gardens, still water and shaded spaces for gathering.','حدائق ومياه هادئة ومساحات مظللة للتجمع.'),room:2,position:'center 57%'},
 {src:'studio-000',k:pair('LIVING','المعيشة'),title:pair('Quiet, considered luxury.','فخامة هادئة ومدروسة.'),desc:pair('Soft textures, natural finishes and generous daylight.','ملمس ناعم وتشطيبات طبيعية وضوء نهار وفير.'),room:5,position:'center 52%'},
 {src:'tour-kitchen',k:pair('DINING','الطعام'),title:pair('Space to come together.','مساحة تجمعنا.'),desc:pair('An open, welcoming setting for everyday life and special moments.','أجواء رحبة للحياة اليومية واللحظات المميزة.'),room:6,position:'center 50%'},
 {src:'tour-rear-night',k:pair('AFTER DARK','بعد الغروب'),title:pair('The villa after sunset.','الفيلا بعد الغروب.'),desc:pair('Warm architectural lighting reflects across the water.','إضاءة معمارية دافئة تنعكس على سطح الماء.'),room:2,night:true,position:'center 55%'},
 {src:'tour-full-night',k:pair('EVENING ARRIVAL','الوصول مساءً'),title:pair('An evening to remember.','أمسية لا تُنسى.'),desc:pair('A striking façade revealed through subtle, layered illumination.','واجهة مميزة تبرزها طبقات من الإضاءة الهادئة.'),room:0,night:true,position:'center 55%'}
];
const cinema=el('cinema'),stages=[el('cinemaImageA'),el('cinemaImageB')], reduced=matchMedia('(prefers-reduced-motion: reduce)');
let current=0,showLayer=0,requested=0,requestId=0,playing=false,frame=0,start=0,cinemaVisible=false,pending=false,expanded=false;
const duration=6500;
function showCopy(){
 const s=scenes[current]; el('cinemaKicker').textContent=T(s.k);el('cinemaTitle').textContent=T(s.title);el('cinemaCaption').textContent=T(s.desc);stages[showLayer].alt=T(s.title);
 el('cinemaStatus').textContent=(current+1)+' / '+scenes.length+' · '+T(s.k);
 [...el('cinemaThumbs').children].forEach((b,i)=>{b.setAttribute('aria-pressed',String(i===current));b.setAttribute('aria-label',T(scenes[i].k));b.querySelector('span').textContent=T(scenes[i].k)});
}
function playLabel(){el('cinemaPlay').innerHTML='<span>'+tr(playing?'pauseShow':'playShow')+'</span>';el('cinemaPlay').setAttribute('aria-pressed',String(playing));cinema.classList.toggle('is-playing',playing)}
function schedule(){cancelAnimationFrame(frame);start=performance.now();el('cinemaProgress').style.width='0%';if(playing)frame=requestAnimationFrame(tick)}
function tick(now){if(!playing)return;const progress=Math.min(1,(now-start)/duration);el('cinemaProgress').style.width=(progress*100)+'%';if(progress>=1&&!pending){go(current+1);return}frame=requestAnimationFrame(tick)}
function stop(){playing=false;cancelAnimationFrame(frame);el('cinemaProgress').style.width='0%';playLabel()}
function go(index){
 index=(index+scenes.length)%scenes.length;requested=index;
 if(index===current&&!pending){schedule();return}
 const token=++requestId,s=scenes[index],image=new Image();pending=true;image.onload=()=>{
   if(token!==requestId)return;
   const old=stages[showLayer],next=stages[1-showLayer];next.src=image.src;next.style.objectPosition=s.position;next.alt=T(s.title);
   next.removeAttribute('aria-hidden');old.setAttribute('aria-hidden','true');old.classList.remove('is-current');next.classList.add('is-current');
   showLayer=1-showLayer;current=index;pending=false;showCopy();schedule();
 };
 image.onerror=()=>{if(token!==requestId)return;pending=false;requested=current;stop();el('cinemaStatus').textContent=lang==='ar'?'تعذر تحميل المشهد.':'Could not load this view.'};
 image.src=assetUrl(s.src);
}
el('cinemaThumbs').innerHTML=scenes.map((s,i)=>'<button type="button" class="cinema-thumb" data-scene="'+i+'" aria-pressed="'+(i===0)+'"><img src="'+assetUrl(s.src)+'" alt="" loading="lazy" decoding="async"><span>'+escape(T(s.k))+'</span></button>').join('');
el('cinemaThumbs').onclick=e=>{const b=e.target.closest('[data-scene]');if(b)go(Number(b.dataset.scene))};
el('cinemaPrev').onclick=()=>go(requested-1);el('cinemaNext').onclick=()=>go(requested+1);
el('cinemaPlay').onclick=()=>{if(playing)stop();else{playing=true;playLabel();schedule()}};
function fullLabel(){const full=expanded||document.fullscreenElement===cinema;el('cinemaFull').textContent=full?'×':'⛶';el('cinemaFull').setAttribute('aria-label',lang==='ar'?(full?'إنهاء ملء الشاشة':'ملء الشاشة'):(full?'Exit fullscreen':'Fullscreen showcase'));el('cinemaFull').title=el('cinemaFull').getAttribute('aria-label')}
function expandFallback(){expanded=true;cinema.classList.add('cinema-expanded');document.body.classList.add('cinema-lock');fullLabel()}
function closeExpanded(){if(expanded){expanded=false;cinema.classList.remove('cinema-expanded');document.body.classList.remove('cinema-lock');fullLabel()}if(document.fullscreenElement===cinema)document.exitFullscreen?.().catch(()=>{});}
el('cinemaFull').onclick=async()=>{if(expanded||document.fullscreenElement===cinema){closeExpanded();return}try{if(!cinema.requestFullscreen){expandFallback();return}await cinema.requestFullscreen()}catch{expandFallback()}fullLabel()};
document.addEventListener('fullscreenchange',fullLabel);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&expanded){closeExpanded();el('cinemaFull').focus()}});
cinema.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(requested+(e.key==='ArrowRight'?1:-1))}});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)stop()});
if('IntersectionObserver' in window){new IntersectionObserver(entries=>{cinemaVisible=entries[0].isIntersecting;if(!cinemaVisible&&playing&&!expanded&&document.fullscreenElement!==cinema)stop()},{threshold:0.1}).observe(cinema)}
el('cinemaTour').onclick=e=>{closeExpanded();if(playing)stop();const s=scenes[current];tourMode=s.night?'night':'day';selectRoom(s.room,true)};
stages[0].style.objectPosition=scenes[0].position;
showCopy();playLabel();

/* Geometry in metres-like concept units. The model is original, not surveyed.
   Every view is generated from real vertices; no pre-rendered turntable images. */
const palettes={stone:'#dcc5a5',light:'#eee0c5',sand:'#c3af91',floor:'#e8dcc8',dark:'#66533c',bronze:'#967246',glass:'#527a78',glassDark:'#354e4d',white:'#f2e7d4',wood:'#a67c51',linen:'#e7d9c3',green:'#66794b',leaf:'#557047',grass:'#87966a',water:'#419d9c',waterLight:'#73bdba',soil:'#a89272',trim:'#80684b',shadow:'#bcb19d'};
const C=k=>palettes[k]||k;
const hex=s=>{let v=parseInt(C(s).slice(1),16);return [(v>>16&255)/255,(v>>8&255)/255,(v&255)/255]};
let faces=[];
function normal(a,b,c){let u=b.map((x,i)=>x-a[i]),v=c.map((x,i)=>x-a[i]);let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],m=Math.hypot(...n)||1;return n.map(x=>x/m)}
function face(points,color){const n=normal(points[0],points[1],points[2]),brightness=.72+.28*Math.max(0,n[0]*-.38+n[1]*.87+n[2]*.31);const rgb=hex(color).map(x=>Math.min(1,x*brightness));faces.push({points,rgb})}
function box(x,y,z,w,h,d,c){
 if(w<=0||h<=0||d<=0)return;const a=x-w/2,b=x+w/2,f=z+d/2,k=z-d/2,u=y+h;
 const p=[[a,y,k],[b,y,k],[b,y,f],[a,y,f],[a,u,k],[b,u,k],[b,u,f],[a,u,f]];
 [[3,2,6,7],[1,0,4,5],[0,3,7,4],[2,1,5,6],[7,6,5,4],[0,1,2,3]].forEach(ids=>face(ids.map(i=>p[i]),c))
}
function cylinder(x,y,z,r,h,c,sides=16,topR=r){const low=[],high=[];for(let i=0;i<sides;i++){let a=i*2*Math.PI/sides;low.push([x+Math.cos(a)*r,y,z+Math.sin(a)*r]);high.push([x+Math.cos(a)*topR,y+h,z+Math.sin(a)*topR])}for(let i=0;i<sides;i++){let j=(i+1)%sides;face([low[j],low[i],high[i],high[j]],c)}face(high.slice().reverse(),c);face(low,c)}
function blob(x,y,z,rx,ry,rz,c,segments=9,rings=5){let rows=[];for(let j=0;j<=rings;j++){let p=-Math.PI/2+Math.PI*j/rings;rows.push(Array.from({length:segments},(_,i)=>{let a=i*2*Math.PI/segments;return [x+Math.cos(p)*Math.cos(a)*rx,y+Math.sin(p)*ry,z+Math.cos(p)*Math.sin(a)*rz]}))}for(let j=0;j<rings;j++)for(let i=0;i<segments;i++){const n=(i+1)%segments;face([rows[j][n],rows[j][i],rows[j+1][i],rows[j+1][n]],c)}}
function tree(x,z,scale=1,y=0){cylinder(x,y,z,.13*scale,1.25*scale,'wood',9,.09*scale);blob(x,y+1.6*scale,z,.66*scale,.79*scale,.67*scale,'leaf');blob(x-.4*scale,y+1.43*scale,z,.61*scale,.57*scale,.6*scale,'green');blob(x+.39*scale,y+1.5*scale,z-.17*scale,.55*scale,.66*scale,.59*scale,'#748351')}
function palm(x,z,s=1){cylinder(x,.02,z,.13*s,3.15*s,'wood',9,.08*s);for(let i=0;i<9;i++){let a=i*Math.PI*2/9;let pt=(r,y,side=0)=>[x+(Math.cos(a)*r-Math.sin(a)*side)*s,y*s,z+(Math.sin(a)*r+Math.cos(a)*side)*s];face([pt(0,3.15),pt(.75,3.42,.18),pt(1.55,3.02),pt(.75,3.25,-.18)],i%2?'green':'leaf');face([pt(0,3.15),pt(.75,3.25,-.18),pt(1.55,3.02)],'leaf')}}
function slab(x,y,z,w,d,h=.16,c='floor'){box(x,y,z,w,h,d,c)}
function frameWindow(x,y,z,w,h,side='front',arched=false){const sideX=side==='left'||side==='right';
 const add=(xx,yy,ww,hh,c,dep=.07)=>sideX?box(x,yy,z+xx,dep,hh,ww,c):box(x+xx,yy,z,ww,hh,dep,c);
 add(0,y,w+.15,h+.13,'bronze',.12);add(0,y+.08,w-.08,h-.1,'glassDark',.15);add(0,y+.08,w-.15,h-.18,'glass',.18);
 add(0,y+.08,.065,h-.12,'bronze',.21);add(0,y+h*.52,w-.06,.065,'bronze',.21);
 if(arched){const radius=w/2;let p=sideX?[[x,y+h,z-radius],[x,y+h,z+radius]]:[[x-radius,y+h,z],[x+radius,y+h,z]];for(let i=0;i<=12;i++){let a=Math.PI*i/12;p.push(sideX?[x,y+h+Math.sin(a)*radius,z+Math.cos(a)*radius]:[x+Math.cos(a)*radius,y+h+Math.sin(a)*radius,z]);}const offset=side==='left'||side==='rear'?-.125:.125;face(p.map(q=>sideX?[q[0]+offset,q[1],q[2]]:[q[0],q[1],q[2]+offset]),'bronze');const inner=p.map(q=>sideX?[q[0]+offset*1.3,y+h+(q[1]-y-h)*.83,z+(q[2]-z)*.83]:[x+(q[0]-x)*.83,y+h+(q[1]-y-h)*.83,q[2]+offset*1.3]);face(inner,'glassDark')}
}
function screen(x,y,z,w,h,side='front'){const sideX=side==='side';const add=(a,b,c,d,col)=>sideX?box(x,b,z+a,.12,d,c,col):box(x+a,b,z,c,d,.12,col);add(0,y,w,h,'dark');add(0,y,w+.14,.07,'bronze');add(0,y+h,w+.14,.07,'bronze');for(let i=0;i<=Math.floor(w/.27);i++)add(-w/2+i*.27,y,.055,h,'bronze');for(let j=.2;j<h;j+=.33)add(0,y+j,w,.06,'bronze')}
function railZ(x,y,z,w){box(x,y+.94,z,w,.09,.11,'bronze');box(x,y,z,w,.1,.11,'bronze');for(let p=-w/2;p<=w/2+.01;p+=.34)box(x+p,y,z,.045,1.02,.09,'bronze')}
function railX(x,y,z,w){box(x,y+.94,z,.11,.09,w,'bronze');box(x,y,z,.11,.1,w,'bronze');for(let p=-w/2;p<=w/2+.01;p+=.34)box(x,y,z+p,.09,1.02,.045,'bronze')}
function pergola(x,z,w,d,y=0,seat=false){for(let a of [-1,1])for(let b of [-1,1])box(x+a*(w/2-.15),y,z+b*(d/2-.15),.23,3.05,.23,'bronze');box(x,y+3.05,z+d/2,w,.2,.24,'bronze');box(x,y+3.05,z-d/2,w,.2,.24,'bronze');for(let i=-w/2+.1;i<w/2;i+=.42)box(x+i,y+3.13,z,.13,.13,d,'wood');if(seat){sofa(x,z-1.0,y,3.0,1.0);table(x,z+.4,y,.9,.7)}}
function sofa(x,z,y,w=2.6,d=1.0,rot=false){if(rot){box(x,y,z,d,.46,w,'linen');box(x-d/2+.12,y+.42,z,.24,.65,w,'linen');box(x,y+.4,z-w/2+.13,d,.28,.25,'white');box(x,y+.4,z+w/2-.13,d,.28,.25,'white');for(let p=-w/2+.42;p<w/2-.25;p+=.65)box(x-.08,y+.45,z+p,d*.65,.16,.58,'white')}else{box(x,y,z,w,.46,d,'linen');box(x,y+.43,z-d/2+.12,w,.63,.24,'linen');box(x-w/2+.13,y+.42,z,.25,.28,d,'white');box(x+w/2-.13,y+.42,z,.25,.28,d,'white');for(let p=-w/2+.42;p<w/2-.25;p+=.65)box(x+p,y+.45,z+.06,.58,.17,d*.65,'white')}}
function table(x,z,y,w=1.4,d=.8){for(let a of [-1,1])for(let b of [-1,1])box(x+a*w*.37,y,z+b*d*.35,.09,.42,.09,'dark');box(x,y+.42,z,w,.1,d,'wood')}
function bed(x,z,y,w=2,d=2.6){box(x,y,z,w,.34,d,'wood');box(x,y+.34,z,w-.07,.25,d-.05,'white');box(x,y+.57,z+.28,w-.1,.09,d-.7,'#ada28c');box(x,y,z-d/2+.04,w+.12,1.1,.15,'wood');for(let p of [-.45,.45])box(x+p*w*.55,y+.59,z-d/2+.4,.74,.15,.48,'white');for(let a of [-1,1]){box(x+a*(w/2+.37),y,z-d/2+.35,.55,.52,.65,'wood');cylinder(x+a*(w/2+.37),y+.52,z-d/2+.35,.1,.28,'bronze',8,.17)}}
function rug(x,y,z,w,d,c='#c1a78b'){box(x,y,z,w,.018,d,c)}
function groundSite(){box(0,-.48,0,26,.38,24,'#c5b8a0');box(0,-.1,0,25.7,.10,23.7,'floor');
 /* Paving joint grid and garden borders. */
 for(let x=-12;x<=12;x+=1.4)box(x,.002,6.5,.018,.008,10.5,'#cdbda5');
 for(let z=3.8;z<11.9;z+=1.4)box(0,.003,z,25.3,.008,.018,'#cdbda5');
 box(-10.8,.012,0,3,.07,21,'grass');box(10.8,.012,-6.6,3,.07,9,'grass');box(0,.012,-11.2,20.2,.07,1.15,'grass');
 /* pool with broad stone coping, water and shallow steps */
 box(0,.006,-7.5,15.2,.10,5.2,'sand');box(0,.12,-7.5,14.6,.025,4.6,'water');for(let n=0;n<3;n++)box(-6.4+n*.45,.15+n*.016,-7.5,.41,.02,3.9,'waterLight');
 for(let i=0;i<12;i++){let x=-6.3+i*1.13;box(x,.154,-7.5,.7,.002,.027,'#a6d4c5')}
 for(let x of [-11.4,11.5])for(let z of [-10.1,-3,5.0,10.05])if(!(x>0&&z===5))palm(x,z,.83);
 for(let x of [-9.7,9.5])for(let z of [-4.8,4.8])tree(x,z,.76);for(let i=0;i<6;i++){let x=-9.1+i*3.65;if(Math.abs(x)>7)tree(x,-10.9,.65);else blob(x,.3,-11.15,.6,.37,.4,'green')}
 for(let z=-9;z<=10;z+=1.55){blob(-12,.24,z,.45,.3,.55,z%2?'green':'#8b8754');if(z<0)blob(12,.24,z,.45,.3,.55,'green')}
 box(-12.9,.0,0,.17,.62,23.8,'stone');box(12.9,.0,0,.17,.62,23.8,'stone');box(0,.0,-11.9,25.9,.62,.17,'stone');
 for(let i=0;i<5;i++){let x=-5.6+i*2.8;box(x,.06,10.8,.17,.38,.17,'bronze');box(x,.44,10.8,.19,.08,.19,'white')}
}
function steps(){for(let i=0;i<4;i++)box(0,.04,4.5+i*.33,5.5+i*.18,.49-i*.12,.39,'stone')}
function lowerShell(){
 slab(0,.0,0,14.7,8.0,.52,'stone');box(0,.52,0,14.1,3.48,7.5,'stone');
 /* entrance canopy, recessed-looking framed door and decorative screens */
 box(0,.52,3.79,3.1,3.1,.19,'wood');box(.1,.62,3.91,.065,2.72,.08,'bronze');box(-.12,1.8,3.96,.12,.65,.08,'bronze');
 for(let x of [-2.9,2.9]){box(x,.51,4.2,.46,3.43,1.05,'light');box(x,.54,4.77,.61,3.4,.15,'stone')}
 box(0,3.88,4.45,6.4,.42,2.05,'light');box(0,3.82,4.53,5.9,.075,1.79,'wood');
 frameWindow(-5.22,.9,3.83,2.0,2.38);screen(-5.22,.83,3.99,1.94,2.5);frameWindow(4.92,.84,3.85,2.32,2.63);
 for(let x of [-4.84,0,4.85])frameWindow(x,.73,-3.82,x===0?3.9:3.0,2.87,'rear');
 for(let z of [-2.5,.1,2.45]){frameWindow(7.13,.89,z,1.66,2.46,'right');frameWindow(-7.14,.89,z,1.66,2.46,'left')}
 box(0,3.98,0,14.65,.36,8.0,'light');
 steps();pergola(9.65,2.05,4.45,4.65,.06,false);pergola(-5.4,-5.1,3.6,2.5,.06,true);
 /* Decorative planters beside the entrance. */
 for(let x of [-2.1,2.1]){cylinder(x,.49,4.74,.28,.53,'sand',12,.36);blob(x,1.15,4.74,.38,.45,.38,'green')}
}
function upperShell(){
 box(1.05,4.34,-.14,10.5,3.15,6.77,'stone');box(1.05,7.49,-.14,10.85,.28,7.05,'light');box(2.1,7.77,-.65,8.55,.25,5.9,'stone');
 for(let x of [-1.75,.05,3.0,4.72])frameWindow(x,4.72,3.27,1.05,1.9,'front',x<=.05);
 for(let x of [-2.5,-.05,2.6,4.85])frameWindow(x,4.67,-3.56,1.6,2.15,'rear',false);
 for(let z of [-2.35,.1,2.22]){frameWindow(6.37,4.65,z,1.3,2.1,'right');frameWindow(-4.28,4.65,z,1.3,2.1,'left')}
 screen(-5.9,4.35,-3.68,2.3,1.0);railZ(-5.65,4.31,3.77,2.35);railX(-7.21,4.31,0,7.3);
 railZ(0,4.31,3.83,13.7);railZ(0,4.31,-3.88,14);railX(7.23,4.31,0,7.45);
 /* Parapet/ribbon balustrades on stepped roof. */
 railZ(1.05,7.78,3.34,10.68);railZ(1.05,7.78,-3.61,10.68);railX(-4.32,7.78,-.13,6.83);railX(6.42,7.78,-.13,6.83);
 box(3.5,7.8,-1.55,2.5,.88,2.1,'stone');box(3.5,8.68,-1.55,2.7,.13,2.3,'light');
}
function lowWalls(x,z,w,d,y,h=.74){box(x,y,z-d/2,w,h,.17,'stone');box(x,y,z+d/2,w,h,.17,'stone');box(x-w/2,y,z,.17,h,d,'stone');box(x+w/2,y,z,.17,h,d,'stone');}
function livingFloor(){groundSite();slab(0,0,0,14.7,8,.5,'stone');slab(0,.5,0,14.1,7.5,.07,'white');const y=.57;lowWalls(0,0,14.1,7.5,y,.69);steps();
 /* Entrance and hallway: short partitions leave door openings. */
 box(-2.55,y,1.75,.16,.85,3.55,'stone');box(2.55,y,1.75,.16,.85,3.55,'stone');box(-4.62,y,-.55,4.68,.85,.16,'stone');box(4.65,y,-.55,4.68,.85,.16,'stone');
 rug(0,y+.003,1.75,2.9,3.1,'#c7b399');table(0,2.5,y,1.45,.55);cylinder(0,y+.53,2.5,.19,.29,'bronze',10,.12);
 /* Stair risers, foyer seating. */
 for(let i=0;i<9;i++)box(0,y,-1.5-i*.22,1.18,.16+i*.11,.24,'wood');box(-.7,y,-2.45,.07,1.26,1.96,'bronze');box(.7,y,-2.45,.07,1.26,1.96,'bronze');
 /* Majlis / main lounge */
 rug(-4.65,y+.011,1.82,3.8,2.95);sofa(-4.7,.65,y,3.2,1.0);sofa(-6.3,1.86,y,2.45,.93,true);table(-4.65,1.8,y,1.55,.8);box(-3.02,y,2.42,.32,1.1,1.24,'wood');
 /* Living / dining */
 rug(4.73,y+.008,1.75,3.78,2.95,'#d0baa0');sofa(4.75,.69,y,3.3,1);sofa(3.03,1.8,y,2.1,.85,true);table(4.75,1.86,y,1.6,.85);box(6.54,y,2.1,.26,.76,2.6,'wood');
 /* Rear kitchen */
 for(let i=0;i<5;i++)box(-6.41+i*.82,y,-3.18,.81,.89,.75,'wood');box(-4.77,y+.89,-3.18,4.22,.11,.82,'light');box(-4.7,y,-1.65,2.75,.91,.9,'wood');box(-4.7,y+.91,-1.65,2.89,.11,.99,'white');for(let i=0;i<3;i++){cylinder(-5.5+i*.8,y,-.95,.06,.53,'dark',8);cylinder(-5.5+i*.8,y+.53,-.95,.23,.1,'linen',12)}
 /* Dining table and seating */
 box(4.75,y,-2.05,2.2,.74,.95,'wood');box(4.75,y+.74,-2.05,2.5,.12,1.15,'light');
 for(let i=0;i<3;i++)for(let z of [-3,-1.12]){box(3.93+i*.81,y,z,.53,.43,.55,'linen');box(3.93+i*.81,y+.42,z+(z<-2?-.23:.23),.53,.42,.1,'wood')}
 /* visible bathroom and entry cutaways */
 for(let x of [-6.64,6.64])for(let z of [-3.35,3.35]){cylinder(x,y,z,.21,.44,'sand',10,.28);blob(x,y+.6,z,.32,.4,.32,'green')}
 pergola(-5.4,-5.1,3.6,2.5,.06,true);
}
function upperFloor(){slab(.4,-.14,0,15.4,8.6,.14,'sand');slab(0,0,0,14.2,7.6,.36,'stone');slab(0,.36,0,13.85,7.35,.06,'floor');const y=.42;lowWalls(0,0,13.8,7.3,y,.83);
 /* Main suites left and right, opening into a central landing. */
 box(-2.05,y,1.9,.17,.88,3.6,'stone');box(2.05,y,1.9,.17,.88,3.6,'stone');box(-2.05,y,-2.7,.17,.88,1.8,'stone');box(2.05,y,-2.7,.17,.88,1.8,'stone');box(-4.44,y,-.42,4.78,.83,.17,'stone');box(4.44,y,-.42,4.78,.83,.17,'stone');
 rug(-4.5,y+.003,1.45,3.7,3.6,'#ceb69a');bed(-4.48,1.25,y,2.15,2.5);box(-6.55,y,1.72,.42,.95,2.42,'wood');
 rug(4.52,y+.003,1.5,3.7,3.65,'#c8b6a0');bed(4.48,1.3,y,2.12,2.6);box(6.52,y,1.63,.46,1.08,2.5,'wood');
 /* Ensuite, second bedroom, landing */
 slab(-4.45,y,-2.05,4.58,2.9,.025,'white');box(-5.93,y+.02,-2.85,1.42,.47,.71,'white');box(-5.93,y+.49,-2.85,1.24,.05,.55,'#b0c8c2');box(-3.45,y,-3.08,1.38,.83,.37,'wood');box(-3.45,y+.83,-3.08,1.44,.1,.49,'white');cylinder(-6.21,y,-1.18,.25,.43,'white',12,.29);
 bed(4.55,-2.05,y,1.58,2.34);rug(0,y+.01,1.82,2.8,2.9,'#d3bca0');sofa(0,2.95,y,2.4,.85);table(0,1.8,y,.95,.62);for(let i=0;i<7;i++)box(0,y,-1.35-i*.24,1.17,.09+i*.09,.24,'wood');
 railZ(0,y,3.72,13.8); 
}
function roofFloor(){slab(0,-.16,0,14.4,8.0,.3,'stone');slab(0,.14,0,14.3,7.9,.08,'floor');const y=.22;railX(-7.1,y,0,7.7);railX(7.1,y,0,7.7);railZ(0,y,-3.92,14.1);railZ(0,y,3.92,14.1);box(3.9,y,-1.7,3.1,1.1,2.65,'stone');box(3.9,y+1.1,-1.7,3.3,.16,2.85,'light');pergola(-2.8,-.62,5.2,4.8,y,true);rug(2.95,y+.007,1.96,4,2.9,'#c1b095');sofa(2.95,.92,y,3.4,1.0);sofa(5,1.8,y,2.5,.9,true);table(2.95,1.9,y,1.3,.7);for(let x of [-6.2,6.2])for(let z of [-3.0,3.0]){cylinder(x,y,z,.38,.5,'sand',12,.42);blob(x,y+.85,z,.51,.53,.51,'green')}for(let x of [-5.5,-4.3,-3.1,-1.9]){box(x,y,3.1,.85,.44,1.1,'linen');box(x,y+.44,2.82,.84,.33,.17,'wood')}}
const models={};
function geometry(level){if(models[level])return models[level];faces=[];if(level==='full'){groundSite();lowerShell();upperShell()}else if(level==='ground')livingFloor();else if(level==='upper')upperFloor();else roofFloor();
 const data=[];for(let f of faces)for(let i=1;i<f.points.length-1;i++)for(let p of [f.points[0],f.points[i],f.points[i+1]])data.push(...p,...f.rgb);return models[level]={faces:faces.slice(),data:new Float32Array(data)}}
const levelInfo={
 full:{key:'modelFull',title:pair('Villa & landscape','الفيلا والحديقة'),detail:pair('Warm stone façades, bronze screens, shaded parking, a courtyard pool and landscaped grounds.','واجهات حجرية وشاشات برونزية ومواقف مظللة ومسبح وحدائق.'),rooms:[0,1,2,7],target:2.95,span:36.5},
 ground:{key:'modelGround',title:pair('Welcome & gathering','الاستقبال والتجمع'),detail:pair('An entry foyer connects formal seating, family living, kitchen and dining. The garden and pool extend the living spaces outdoors.','بهو يربط المجلس والمعيشة والمطبخ والطعام مع الحديقة والمسبح.'),rooms:[3,4,5,6,7],target:.8,span:39.0},
 upper:{key:'modelUpper',title:pair('Private spaces','المساحات الخاصة'),detail:pair('Two conceptual bedrooms, ensuite spaces and a central family landing are revealed in a furnished cutaway.','غرف نوم وحمامات خاصة وبهو عائلي في نموذج مؤثث.'),rooms:[8,9],target:.6,span:20.6},
 roof:{key:'modelRoof',title:pair('Open-air living','المعيشة في الهواء الطلق'),detail:pair('A shaded pergola and lounge with planted edges create an outdoor place to unwind.','جلسات وتراس مظلل ونباتات توفر مكاناً للاسترخاء.'),rooms:[10],target:.8,span:20.6}
};
const canvas=el('villaCanvas'),modelStage=el('modelStage');
let gl=null,ctx=null,program,buffer,loc={},level='full',yaw=.62,pitch=.55,zoom=1,cam='orbit',modelRaf=0,pointers=new Map(),lastPinch=0,modelReady=false,modelVisible=false,renderer='none';
function compile(type,source){const sh=gl.createShader(type);gl.shaderSource(sh,source);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));return sh}
function initRenderer(){
 try{
 gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false});if(gl){
 program=gl.createProgram();gl.attachShader(program,compile(gl.VERTEX_SHADER,'attribute vec3 p;attribute vec3 color;uniform float yaw;uniform float pitch;uniform float y0;uniform vec2 scale;varying vec3 vColor;void main(){float x=cos(yaw)*p.x-sin(yaw)*p.z;float z=sin(yaw)*p.x+cos(yaw)*p.z;float y=p.y-y0;float s=cos(pitch)*y-sin(pitch)*z;float depth=sin(pitch)*y+cos(pitch)*z;gl_Position=vec4(x*scale.x,s*scale.y,-depth/50.0,1.0);vColor=color;}'));gl.attachShader(program,compile(gl.FRAGMENT_SHADER,'precision mediump float;varying vec3 vColor;void main(){gl_FragColor=vec4(vColor,1.0);}'));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));gl.useProgram(program);
 buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);let p=gl.getAttribLocation(program,'p'),c=gl.getAttribLocation(program,'color');gl.enableVertexAttribArray(p);gl.vertexAttribPointer(p,3,gl.FLOAT,false,24,0);gl.enableVertexAttribArray(c);gl.vertexAttribPointer(c,3,gl.FLOAT,false,24,12);for(let name of ['yaw','pitch','y0','scale'])loc[name]=gl.getUniformLocation(program,name);
 gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.clearColor(0,0,0,0);renderer='webgl';
 }else{ctx=canvas.getContext('2d');renderer=ctx?'canvas':'none'}
 }catch(err){console.warn('3D model rendering:',err);renderer='none'}
 if(renderer==='none'){el('modelFallback').hidden=false;return false}
 canvas.dataset.renderer=renderer;modelReady=true;loadModel();return true
}
/* CPU z-buffer fallback: render the same 3D triangles with per-pixel depth,
   so glass, pool water and cutaway furniture remain correctly occluded. */
let rasterImage=null,rasterDepth=null,rasterWidth=0,rasterHeight=0;
function raster(data,w,h,scale,c,s,cp,sp,target){
 if(w!==rasterWidth||h!==rasterHeight){rasterWidth=w;rasterHeight=h;rasterImage=ctx.createImageData(w,h);rasterDepth=new Float32Array(w*h)}
 const pixels=rasterImage.data,depth=rasterDepth;pixels.fill(0);depth.fill(-Infinity);
 const originX=w/2,originY=h/2;const p=new Float32Array(9);
 for(let i=0;i<data.length;i+=18){
  for(let k=0;k<3;k++){const j=i+k*6,x=data[j],y=data[j+1]-target,z=data[j+2],xr=c*x-s*z,zr=s*x+c*z;p[k*3]=originX+xr*scale;p[k*3+1]=originY-(cp*y-sp*zr)*scale;p[k*3+2]=sp*y+cp*zr}
  const ax=p[0],ay=p[1],az=p[2],bx=p[3],by=p[4],bz=p[5],cx=p[6],cy=p[7],cz=p[8];
  const left=Math.max(0,Math.ceil(Math.min(ax,bx,cx)-.5)),right=Math.min(w-1,Math.floor(Math.max(ax,bx,cx)-.5)),top=Math.max(0,Math.ceil(Math.min(ay,by,cy)-.5)),bottom=Math.min(h-1,Math.floor(Math.max(ay,by,cy)-.5));
  if(left>right||top>bottom)continue;
  const d=(by-cy)*(ax-cx)+(cx-bx)*(ay-cy);if(Math.abs(d)<1e-7)continue;
  const wu=(by-cy)/d,wv=(cy-ay)/d,du=(cx-bx)/d,dv=(ax-cx)/d;
  const rr=Math.round(data[i+3]*255),gg=Math.round(data[i+4]*255),bb=Math.round(data[i+5]*255);
  for(let yy=top;yy<=bottom;yy++){
   let u=(wu*(left+.5-cx)+du*(yy+.5-cy)),v=(wv*(left+.5-cx)+dv*(yy+.5-cy));let pos=yy*w+left;
   for(let xx=left;xx<=right;xx++,pos++,u+=wu,v+=wv){
    if(u<-.0001||v<-.0001||u+v>1.0001)continue;
    const z=cz+u*(az-cz)+v*(bz-cz);if(z<depth[pos])continue;
    depth[pos]=z;const offset=pos*4;pixels[offset]=rr;pixels[offset+1]=gg;pixels[offset+2]=bb;pixels[offset+3]=255;
   }
  }
 }
 ctx.putImageData(rasterImage,0,0)
}
function dimensions(){const box=modelStage.getBoundingClientRect(),ratio=Math.min(devicePixelRatio||1,renderer==='canvas'?Math.min(1.6,1200/Math.max(1,box.width),900/Math.max(1,box.height)):2);let w=Math.max(1,Math.round(box.width*ratio)),h=Math.max(1,Math.round(box.height*ratio));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}return [w,h]}
function loadModel(){const g=geometry(level);if(gl&&renderer==='webgl'){gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,g.data,gl.STATIC_DRAW)}requestDraw()}
function requestDraw(){cancelAnimationFrame(modelRaf);modelRaf=requestAnimationFrame(draw)}
function draw(){
 if(!modelReady)return;const [w,h]=dimensions(),m=levelInfo[level],g=geometry(level);const base=Math.min(w/m.span,h/(m.span*.76))*zoom,sx=2*base/w,sy=2*base/h;const cy=Math.cos(yaw),sn=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
 if(renderer==='webgl'){gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniform1f(loc.yaw,yaw);gl.uniform1f(loc.pitch,pitch);gl.uniform1f(loc.y0,m.target);gl.uniform2f(loc.scale,sx,sy);gl.drawArrays(gl.TRIANGLES,0,g.data.length/6)}
 else if(ctx){raster(g.data,w,h,base,cy,sn,cp,sp,m.target)}
 canvas.dataset.level=level;canvas.dataset.camera=cam;canvas.dataset.yaw=yaw.toFixed(3);canvas.dataset.pitch=pitch.toFixed(3);canvas.dataset.zoom=zoom.toFixed(2);
}
function cameraButtons(){[...el('modelCameras').children].forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.camera===cam)))}
function setCamera(id,keepZoom=false){cam=id;const angles={orbit:[.62,level==='full'?.55:.91],front:[0,.24],rear:[Math.PI,.27],top:[0,Math.PI/2-.015]};[yaw,pitch]=angles[id]||angles.orbit;if(!keepZoom)zoom=1;cameraButtons();requestDraw()}
function rotate(dx,dy){cam='custom';yaw+=dx;pitch=Math.max(.08,Math.min(1.556,pitch+dy));cameraButtons();requestDraw()}
function changeZoom(mult){zoom=Math.max(.65,Math.min(2.75,zoom*mult));requestDraw()}
function renderLevel(){const info=levelInfo[level];el('modelBadge').textContent=tr(info.key);el('modelDetailTitle').textContent=T(info.title);el('modelDetail').textContent=T(info.detail);[...el('modelLevels').children].forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.level===level)));el('modelRoomLinks').innerHTML=info.rooms.map(i=>'<a href="#tour" data-model-room="'+i+'">'+escape(T(tourScenes[i].name))+' ↗</a>').join('')}
function setLevel(id){if(!levelInfo[id])return;level=id;renderLevel();setCamera('orbit');if(modelReady)loadModel()}
el('modelLevels').onclick=e=>{const b=e.target.closest('[data-level]');if(b)setLevel(b.dataset.level)};
el('modelCameras').onclick=e=>{const b=e.target.closest('[data-camera]');if(b)setCamera(b.dataset.camera)};
el('modelRoomLinks').onclick=e=>{const b=e.target.closest('[data-model-room]');if(b){tourMode='day';selectRoom(Number(b.dataset.modelRoom),true)}};
el('modelZoomIn').onclick=()=>changeZoom(1.2);el('modelZoomOut').onclick=()=>changeZoom(1/1.2);el('modelReset').onclick=()=>setCamera('orbit');
canvas.addEventListener('pointerdown',e=>{if(e.button!==0&&e.pointerType==='mouse')return;pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});canvas.setPointerCapture?.(e.pointerId);if(pointers.size===2){let [a,b]=pointers.values();lastPinch=Math.hypot(a.x-b.x,a.y-b.y)}});
canvas.addEventListener('pointermove',e=>{if(!pointers.has(e.pointerId))return;const prev=pointers.get(e.pointerId);pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pointers.size===1)rotate((e.clientX-prev.x)*.008,(e.clientY-prev.y)*.007);else if(pointers.size===2){let[a,b]=pointers.values(),d=Math.hypot(a.x-b.x,a.y-b.y);if(lastPinch>0&&d>0)changeZoom(d/lastPinch);lastPinch=d}});
for(let event of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(event,e=>{pointers.delete(e.pointerId);lastPinch=0});
canvas.addEventListener('wheel',e=>{e.preventDefault();changeZoom(Math.exp(-e.deltaY*.0014))},{passive:false});
canvas.addEventListener('keydown',e=>{let handled=true;switch(e.key){case 'ArrowLeft':rotate(-.15,0);break;case 'ArrowRight':rotate(.15,0);break;case 'ArrowUp':rotate(0,.12);break;case 'ArrowDown':rotate(0,-.12);break;case '+':case '=':changeZoom(1.2);break;case '-':changeZoom(1/1.2);break;case 'Home':setCamera('orbit');break;default:handled=false}if(handled)e.preventDefault()});
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();modelReady=false;el('modelFallback').hidden=false});canvas.addEventListener('webglcontextrestored',()=>{if(initRenderer())el('modelFallback').hidden=true});
if('ResizeObserver' in window)new ResizeObserver(requestDraw).observe(modelStage);else addEventListener('resize',requestDraw);
function initOnce(){if(modelVisible)return;modelVisible=true;initRenderer()}
if('IntersectionObserver' in window){const ob=new IntersectionObserver(es=>{if(es[0].isIntersecting){initOnce();ob.disconnect()}},{rootMargin:'180px'});ob.observe(modelStage)}else initOnce();
function labels(){
 showCopy();playLabel();fullLabel();renderLevel();
 const ar=lang==='ar';const text={cinemaPrev:ar?'المشهد السابق':'Previous view',cinemaNext:ar?'المشهد التالي':'Next view',modelZoomIn:ar?'تكبير':'Zoom in',modelZoomOut:ar?'تصغير':'Zoom out',modelReset:ar?'إعادة ضبط الكاميرا':'Reset camera',villaCanvas:ar?'نموذج فيلا تفاعلي. اسحب للتدوير أو استخدم الأسهم للتنقل.':'Interactive villa model. Drag to rotate, scroll to zoom, or use arrow keys.'};
 for(const [id,value] of Object.entries(text)){el(id).setAttribute('aria-label',value);if(id!=='villaCanvas')el(id).title=value}
}
el('language').addEventListener('click',labels);
document.querySelectorAll('[data-key]').forEach(node=>{if(dict[node.dataset.key])node.textContent=tr(node.dataset.key)});labels();
})();
