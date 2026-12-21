/* Double M — cinematic design showcase and an original, conceptual 3D villa. */
(()=>{
'use strict';
const dict={
 navExperience:['Villa experience','تجربة الفيلا'],showOver:['THE VILLA EXPERIENCE','تجربة الفيلا'],showTitle:['A home, in every light.','منزل في كل أوقاته.'],showDesc:['Discover the villa through a cinematic sequence of architectural views, interiors and evening atmosphere. Take your time or play the visual story.','اكتشف الفيلا عبر عرض سينمائي للواجهات والمساحات الداخلية والأجواء المسائية. تصفح المشاهد أو شغّل العرض.'],villaConcept:['Villa design concept','تصور تصميم الفيلا'],viewInTour:['Explore in 360° ↗','استكشف بجولة ٣٦٠° ↗'],playShow:['▶ Play','▶ تشغيل'],pauseShow:['Ⅱ Pause','Ⅱ إيقاف مؤقت'],showNote:['A sequence of illustrative villa design views, not a film of a completed property.','تسلسل من المشاهد التصورية للفيلا، وليس تصويراً لمشروع منفذ.'],openModel:['Explore the 3D villa ↓','استكشف الفيلا ثلاثية الأبعاد ↓'],
 modelOver:['INTERACTIVE VILLA MODEL','نموذج الفيلا التفاعلي'],modelTitle:['See the whole picture.','شاهد الصورة الكاملة.'],modelDesc:['Orbit the house, look down from above and lift away the roof to explore the furnished floors. Designed to help you imagine how the spaces connect.','أدر النموذج وشاهده من الأعلى وأزل السقف لاستكشاف الطوابق المؤثثة وتصور العلاقة بين المساحات.'],modelFull:['Full villa','الفيلا كاملة'],modelGround:['Ground floor','الطابق الأرضي'],modelUpper:['Upper floor','الطابق العلوي'],modelRoof:['Roof terrace','تراس السطح'],modelFullDetail:['Exterior, pool & garden','الواجهات والمسبح والحديقة'],modelGroundDetail:['Living, foyer & kitchen','المعيشة والبهو والمطبخ'],modelUpperDetail:['Bedrooms & bathrooms','غرف النوم والحمامات'],modelRoofDetail:['Outdoor seating','جلسات خارجية'],modelChoose:['Choose a view','اختر طريقة العرض'],modelOrbit:['Perspective','منظور'],modelFront:['Front','الأمام'],modelRear:['Rear','الخلف'],modelTop:['Top','من الأعلى'],modelDetailCam:['Close-up','عرض مقرّب'],modelReference:['View the villa reference ↗','شاهد مرجع الفيلا ↗'],modelHint:['Drag to orbit · scroll or pinch to zoom','اسحب للتدوير · مرّر أو قرّب بإصبعين للتكبير'],modelFallback:['This device cannot display the interactive model. You can still explore the villa in 360°.','لا يمكن لهذا الجهاز عرض النموذج التفاعلي. يمكنك استكشاف الفيلا بجولة ٣٦٠°.'],modelDisclaimer:['Detailed conceptual 3D reconstruction of the villa imagery. The geometry, room arrangement and proportions are approximated from the views, not measured architectural or construction plans.','إعادة بناء تصورية مفصلة ثلاثية الأبعاد للفيلا الظاهرة في الصور. الأبعاد وتوزيع الغرف والنسب تقريبية وليست مخططات معمارية أو إنشائية مقاسة.']
};
Object.assign(dict,{
 modelTitle:['Design the villa your way.','صمّم الفيلا على ذوقك.'],modelDesc:['Explore the floors, customise the exterior and see your design in a different light. Every change is rendered directly on the interactive model.','استكشف الطوابق وخصّص الواجهات وشاهد تصميمك بإضاءات مختلفة. تظهر التغييرات مباشرةً على النموذج التفاعلي.'],
 modelDay:['Daylight','النهار'],modelSunset:['Golden hour','الغروب'],modelNight:['Night','الليل'],modelCustomise:['Exterior finishes','تشطيبات الواجهة'],modelShare:['Copy design link','انسخ رابط التصميم'],modelSnapshot:['Save image ↓','حفظ الصورة ↓'],modelBackToExterior:['Customise exterior ↗','خصّص الواجهة ↗'],modelSide:['Side','الجانب'],modelReference:['Original villa reference ↗','مرجع الفيلا الأصلي ↗'],modelDisclaimer:['Conceptual visualisation inspired by the villa imagery. Finishes and proportions are illustrative, not measured construction plans.','تصور مستوحى من صور الفيلا. التشطيبات والنسب توضيحية وليست مخططات تنفيذية مقاسة.']
});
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
// Each selection modifies geometry or the materials used by both renderers.
const finishGroups=[
 {id:'facade',name:pair('Façade material','خامة الواجهة'),choices:[
  {id:'limestone',name:pair('Warm limestone','حجر جيري دافئ'),sample:'linear-gradient(170deg,#efe0c4,#ccb08b)',colors:{stone:'#dbc3a4',light:'#f0ddbc',sand:'#c9ae8a',trim:'#7a5b3d'},mat:1},
  {id:'ivory',name:pair('Ivory stone','حجر عاجي'),sample:'linear-gradient(170deg,#fcf9e9,#ded9c8)',colors:{stone:'#eee9dc',light:'#faf6e9',sand:'#d2cbbb',trim:'#a09a86'},mat:1},
  {id:'travertine',name:pair('Travertine','ترافرتين'),sample:'repeating-linear-gradient(176deg,#b99c79 0px,#d6b994 5px,#e1c6a1 9px,#baa386 13px)',colors:{stone:'#c4a07e',light:'#e0c4a0',sand:'#af9478',trim:'#6d5544'},mat:8},
  {id:'slate',name:pair('Charcoal stone','حجر فحمي'),sample:'linear-gradient(155deg,#6a7475,#3f484a)',colors:{stone:'#7d8788',light:'#a8ada9',sand:'#696e70',trim:'#3b4448'},mat:9}]},
 {id:'frames',name:pair('Windows & metalwork','النوافذ والأعمال المعدنية'),choices:[
  {id:'bronze',name:pair('Warm bronze','برونز دافئ'),sample:'linear-gradient(125deg,#87724c,#d9b273 45%,#765333)',colors:{bronze:'#987044',gold:'#caa465',glass:'#5f7479',glassDark:'#34454a'}},
  {id:'black',name:pair('Matte black','أسود مطفي'),sample:'linear-gradient(125deg,#20262a,#566365 50%,#262a2b)',colors:{bronze:'#242b2e',gold:'#50595b',glass:'#476674',glassDark:'#253b48'}},
  {id:'champagne',name:pair('Champagne','شمبانيا'),sample:'linear-gradient(125deg,#a28c68,#eedbc3 45%,#baa07c)',colors:{bronze:'#b3a18c',gold:'#e3d2b9',glass:'#71858b',glassDark:'#46595d'}}]},
 {id:'garden',name:pair('Landscape design','تصميم الحديقة'),choices:[
  {id:'lush',name:pair('Lush garden','حديقة خضراء'),sample:'linear-gradient(115deg,#3e5737 0 36%,#849852 36% 68%,#bba982 68%)'},
  {id:'desert',name:pair('Desert retreat','حديقة صحراوية'),sample:'linear-gradient(115deg,#c7ab7d 0 45%,#dcc6a2 45% 69%,#6e764c 69%)'},
  {id:'minimal',name:pair('Minimal garden','حديقة بسيطة'),sample:'linear-gradient(115deg,#c8c5b8 0 42%,#5c774c 42% 66%,#e5ddce 66%)'}]}
];
const query=new URLSearchParams(location.search);
const exterior=Object.fromEntries(finishGroups.map(g=>[g.id,g.choices.some(c=>c.id===query.get(g.id))?query.get(g.id):g.choices[0].id]));
const selectedFinish=id=>finishGroups.find(g=>g.id===id).choices.find(c=>c.id===exterior[id]);
let activeFacade=selectedFinish('facade'),activeFrames=selectedFinish('frames');
let modelLight=['day','sunset','night'].includes(query.get('lighting'))?query.get('lighting'):'day',scope='interior';
const lightIndex=()=>modelLight==='day'?0:modelLight==='sunset'?1:2;
const palettes={stone:'#dbc3a4',light:'#f0ddbc',sand:'#c9ae8a',floor:'#d7c1a3',dark:'#4a3627',bronze:'#987044',glass:'#5f7479',glassDark:'#34454a',white:'#f2e5d0',wood:'#9b6d40',linen:'#e7d9c3',green:'#526237',leaf:'#3c532d',grass:'#738447',water:'#367e83',waterLight:'#75bfc0',soil:'#877354',trim:'#7a5b3d',shadow:'#b2a38b',glow:'#ffe2a1',gold:'#caa465',gravel:'#c6b193'};
const C=k=>{const exteriorArea=scope==='exterior'||scope==='site';if(exteriorArea){const facade=activeFacade,frames=activeFrames;if(frames.colors[k])return frames.colors[k];if(facade.colors[k]&&(scope==='exterior'||k==='stone'||k==='light'||k==='trim'))return facade.colors[k]}return palettes[k]||k};
const hex=s=>{let v=parseInt(C(s).slice(1),16);return [(v>>16&255)/255,(v>>8&255)/255,(v&255)/255]};
let faces=[];
function normal(a,b,c){let u=b.map((x,i)=>x-a[i]),v=c.map((x,i)=>x-a[i]);let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],m=Math.hypot(...n)||1;return n.map(x=>x/m)}
function material(c){return ['stone','light','sand','gravel'].includes(c)?1:c==='floor'?2:['glass','glassDark'].includes(c)?3:c==='wood'?4:['water','waterLight'].includes(c)?5:['grass','green','leaf'].includes(c)?6:c==='glow'?7:0}
const lightVector=[-.52,.77,.36],lmag=Math.hypot(...lightVector);for(let j=0;j<3;j++)lightVector[j]/=lmag;
function face(points,color){const n=normal(points[0],points[1],points[2]),id=scope==='exterior'&&['stone','light','sand'].includes(color)?activeFacade.mat:material(color),dot=n.reduce((x,v,j)=>x+v*lightVector[j],0),brightness=id===7?1:.59+.41*Math.max(0,dot);const rgb=hex(color).map(x=>Math.min(1,x*brightness));faces.push({points,rgb,n,id})}
function box(x,y,z,w,h,d,c){
 if(w<=0||h<=0||d<=0)return;const a=x-w/2,b=x+w/2,f=z+d/2,k=z-d/2,u=y+h;
 const p=[[a,y,k],[b,y,k],[b,y,f],[a,y,f],[a,u,k],[b,u,k],[b,u,f],[a,u,f]];
 [[3,2,6,7],[1,0,4,5],[0,3,7,4],[2,1,5,6],[7,6,5,4],[0,1,2,3]].forEach(ids=>face(ids.map(i=>p[i]),c))
}
function cylinder(x,y,z,r,h,c,sides=16,topR=r){const low=[],high=[];for(let i=0;i<sides;i++){let a=i*2*Math.PI/sides;low.push([x+Math.cos(a)*r,y,z+Math.sin(a)*r]);high.push([x+Math.cos(a)*topR,y+h,z+Math.sin(a)*topR])}for(let i=0;i<sides;i++){let j=(i+1)%sides;face([low[j],low[i],high[i],high[j]],c)}face(high.slice().reverse(),c);face(low,c)}
function blob(x,y,z,rx,ry,rz,c,segments=9,rings=5){let rows=[];for(let j=0;j<=rings;j++){let p=-Math.PI/2+Math.PI*j/rings;rows.push(Array.from({length:segments},(_,i)=>{let a=i*2*Math.PI/segments;return [x+Math.cos(p)*Math.cos(a)*rx,y+Math.sin(p)*ry,z+Math.cos(p)*Math.sin(a)*rz]}))}for(let j=0;j<rings;j++)for(let i=0;i<segments;i++){const n=(i+1)%segments;face([rows[j][n],rows[j][i],rows[j+1][i],rows[j+1][n]],c)}}
/* Detailed plant geometry and modelled curved architecture. */
function beam(a,b,width,col,thick=width){let dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],m=Math.hypot(dx,dy,dz)||1;let u=[-dz,0,dx],um=Math.hypot(...u);if(um<.001){u=[1,0,0];um=1}u=u.map(v=>v/um*width/2);let v=[dy*u[2]-dz*u[1],dz*u[0]-dx*u[2],dx*u[1]-dy*u[0]],vm=Math.hypot(...v)||1;v=v.map(q=>q/vm*thick/2);
 let p=[];for(let center of [a,b])for(let [i,j] of [[-1,-1],[1,-1],[1,1],[-1,1]])p.push(center.map((q,k)=>q+i*u[k]+j*v[k]));
 [[0,3,2,1],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]].forEach(ids=>face(ids.map(i=>p[i]),col))}
function prism(poly,y,h,c){const n=poly.length,low=poly.map(p=>[p[0],y,p[1]]),top=poly.map(p=>[p[0],y+h,p[1]]);let area=poly.reduce((v,p,i)=>v+p[0]*poly[(i+1)%n][1]-poly[(i+1)%n][0]*p[1],0);if(area>0){low.reverse();top.reverse()}face(top,c);face(low.slice().reverse(),c);for(let i=0;i<n;i++){let j=(i+1)%n;face([low[i],low[j],top[j],top[i]],c)}}
function ellipse(x,z,rx,rz,n=44){return Array.from({length:n},(_,i)=>{let a=i*Math.PI*2/n;return [x+Math.cos(a)*rx,z+Math.sin(a)*rz]})}
function curveBand(x1,x2,zBack,surface,y,h,c,n=28){const p=[];for(let i=0;i<=n;i++){const x=x1+(x2-x1)*i/n;p.push([x,surface(x)])}p.push([x2,zBack],[x1,zBack]);prism(p,y,h,c)}
function tree(x,z,scale=1,y=0){
 const S=scale;const branch=(a,b,w)=>beam(a,b,w*S,'wood');
 branch([x,y,z],[x+.08*S,y+1.22*S,z-.04*S],.18);
 for(let k=0;k<6;k++){const a=k*2.399963,dx=Math.cos(a),dz=Math.sin(a),p=[x+dx*.4*S,y+1.6*S,z+dz*.38*S],end=[x+dx*.68*S,y+(1.88+.11*Math.sin(k*1.9))*S,z+dz*.64*S];branch([x+.03*S,y+1.0*S,z],p,.1);branch(p,end,.06);
 blob(end[0],end[1],end[2],.51*S,.42*S,.5*S,k%3===0?'#768254':k%3===1?'green':'leaf',9,4);
 for(let j=0;j<2;j++){let b=a+j*2.4;blob(end[0]+Math.cos(b)*.28*S,end[1]+.18*S,end[2]+Math.sin(b)*.27*S,.26*S,.26*S,.28*S,j===0?'#899267':'green',7,3)}
 }blob(x,y+2.13*S,z,.65*S,.48*S,.61*S,'#67774a',10,6)
}
function palm(x,z,s=1){
 const base=[x,.035,z],tip=[x+.16*s,3.55*s,z-.12*s];beam(base,tip,.2*s,'wood',.18*s);
 for(let i=0;i<13;i++){let y=.13+i*.25*s;let f=y/(3.55*s);cylinder(x+.16*s*f,y,z-.12*s*f,.108*s,.025*s,'#71543a',9,.108*s)}
 for(let i=0;i<10;i++){let a=i*Math.PI*2/10+.1*Math.sin(i),dx=Math.cos(a),dz=Math.sin(a);
  let p=(r,side=0)=>[tip[0]+(dx*r-dz*side)*s,tip[1]+(.49*Math.sin(r*1.63)-.15*r*r)*s,tip[2]+(dz*r+dx*side)*s];
  let prev=p(0);for(let j=1;j<=8;j++){let r=j*.19,now=p(r),width=.34*Math.sin(Math.PI*r/1.65)+.04;face([prev,now,[now[0]+.025*s,now[1],now[2]+.018*s]],'#938154');for(let side of [-1,1]){let root=p(r-.07),end=p(r+.22,side*width),bend=[end[0],end[1]-.09*s,end[2]];face([root,p(r+.04),bend],(i+j)%3===0?'#697b3d':'leaf');face([root,bend,p(r-.025,side*width*.58)],'green')}prev=now}
 }
}
function plant(x,z,s=.4,y=.03,flowers=false){blob(x,y+.3*s,z,.6*s,.5*s,.6*s,'green',9,4);for(let j=0;j<6;j++){let a=j*1.047;const p=[x+Math.cos(a)*.54*s,y+.53*s,z+Math.sin(a)*.54*s];face([[x,y+.04,z],p,[x+Math.cos(a+.2)*.25*s,y+.48*s,z+Math.sin(a+.2)*.25*s]],'#7f8d4c');if(flowers)blob(p[0],p[1]+.06,p[2],.14*s,.10*s,.14*s,j%2?'#bd4e77':'#d5748a',6,3)}}
function slab(x,y,z,w,d,h=.16,c='floor'){box(x,y,z,w,h,d,c)}
/* True curved metal screens, arched glazing and layered trim, not flat sprites. */
function frameWindow(x,y,z,w,h,side='front',arched=false){
 const sx=side==='left'||side==='right',sg=side==='left'||side==='rear'?-1:1,point=(u,v,inset)=>sx?[x+sg*inset,v,z+u]:[x+u,v,z+sg*inset];
 const piece=(u,v,ww,hh,c,offset=.07,d=.04)=>sx?box(x+sg*offset,v,z+u,d,hh,ww,c):box(x+u,v,z+sg*offset,ww,hh,d,c);
 const rectH=arched?h-w*.5:h;
 if(arched){
  const arch=(r,height,dep,color)=>{let pts=[point(-r,y,dep),point(r,y,dep),point(r,height,dep)];for(let j=0;j<=22;j++){let a=Math.PI*j/22;pts.push(point(Math.cos(a)*r,height+Math.sin(a)*r,dep))}pts.push(point(-r,height,dep));face(sg>0?pts:pts.reverse(),color)};
  arch(w/2+.10,y+rectH,.03,'trim');arch(w/2+.045,y+rectH,.08,'bronze');arch(w/2-.055,y+rectH,.115,'glassDark');arch(w/2-.095,y+rectH,.14,'glass');
 }else{piece(0,y-.065,w+.20,h+.13,'trim',.035,.07);piece(0,y,w+.07,h,'bronze',.09,.06);piece(0,y+.06,w-.10,h-.12,'glassDark',.135,.04);piece(0,y+.09,w-.18,h-.18,'glass',.16,.04)}
 piece(0,y+.08,.052,rectH-.13,'dark',.19,.045);
 piece(0,y+rectH*.54,w-.10,.053,'bronze',.19,.05);
 if(w>2.2){for(let j of [-1,1])piece(j*w*.26,y+.08,.065,rectH-.13,'bronze',.19,.05)}
 if(!arched){for(let j of [-1,1])piece(j*(w/2+.03),y-.04,.035,h+.07,'glow',.18,.022)}
 piece(0,y-.10,w+.2,.08,'light',.15,.24);
}
function curvedGlass(x1,x2,y,h,surface,dir,n=12){
 for(let j=0;j<n;j++){let a=x1+(x2-x1)*j/n,b=x1+(x2-x1)*(j+1)/n;let A=[a,y,surface(a)+dir*.03],B=[b,y,surface(b)+dir*.03],C=[b,y+h,surface(b)+dir*.03],D=[a,y+h,surface(a)+dir*.03];
 face(dir>0?[A,B,C,D]:[B,A,D,C],'glassDark');let dy=.06, a1=a+.025,b1=b-.025;
 let p=(x,yy)=>[x,yy,surface(x)+dir*.062];face(dir>0?[p(a1,y+dy),p(b1,y+dy),p(b1,y+h-dy),p(a1,y+h-dy)]:[p(b1,y+dy),p(a1,y+dy),p(a1,y+h-dy),p(b1,y+h-dy)],'glass');beam(p(a,y),p(a,y+h),.055,'bronze');beam(p(a,y+h*.54),p(b,y+h*.54),.045,'bronze');beam(p(a,y),p(b,y),.073,'bronze');beam(p(a,y+h),p(b,y+h),.073,'bronze');
 }
}
function filigree(a,b,width,c){const dx=b[0]-a[0],dy=b[1]-a[1],m=Math.hypot(dx,dy)||1,ox=-dy/m*width*.5,oy=dx/m*width*.5;face([[a[0]+ox,a[1]+oy,a[2]],[a[0]-ox,a[1]-oy,a[2]],[b[0]-ox,b[1]-oy,b[2]],[b[0]+ox,b[1]+oy,b[2]]],c)}
function curveScreen(x1,x2,y,h,surface,dir,coarse=false){
 const n=Math.max(4,Math.ceil((x2-x1)/(coarse?.31:.20))),dy=coarse?.31:.20,rows=Math.ceil(h/dy),dx=(x2-x1)/n;
 const pt=(x,yy,off=.045)=>[x,yy,surface(x)+dir*off];
 // Dark backing creates the appearance of metal mashrabiya panels over windows.
 for(let i=0;i<n;i++){let a=x1+i*dx,b=a+dx;let ps=[pt(a,y,0),pt(b,y,0),pt(b,y+h,0),pt(a,y+h,0)];face(dir>0?ps:ps.reverse(),'dark')}
 // An eight-point geometric diamond lattice built in actual 3D.
 for(let i=0;i<n;i++){
   const a=x1+i*dx,b=a+dx,mid=(a+b)/2;
   for(let j=0;j<rows;j++){let l=y+j*h/rows,u=y+(j+1)*h/rows,m=(l+u)/2;
     filigree(pt(a,m),pt(mid,l),.033,'gold');filigree(pt(mid,l),pt(b,m),.033,'gold');filigree(pt(b,m),pt(mid,u),.033,'bronze');filigree(pt(mid,u),pt(a,m),.033,'bronze');
   }
   beam(pt(a,y),pt(b,y),.060,'bronze',.045);beam(pt(a,y+h),pt(b,y+h),.060,'bronze',.045);
 }
 beam(pt(x1,y),pt(x1,y+h),.08,'bronze');beam(pt(x2,y),pt(x2,y+h),.08,'bronze')
}
function screen(x,y,z,w,h,side='front'){if(side==='side'){box(x,y,z,.04,h,w,'dark');for(let i=-w/2;i<w/2;i+=.22)box(x+.04,y,z+i,.06,h,.033,'bronze')}else curveScreen(x-w/2,x+w/2,y,h,()=>z,1)}
function railZ(x,y,z,w){const a=x-w/2,b=x+w/2;beam([a,y+.90,z],[b,y+.90,z],.085,'bronze');beam([a,y+.05,z],[b,y+.05,z],.065,'bronze');for(let p=a;p<b-.1;p+=.47){let e=Math.min(b,p+.47),m=(p+e)/2;beam([p,y+.08,z],[m,y+.48,z],.035,'bronze');beam([m,y+.48,z],[p,y+.88,z],.035,'bronze');beam([m,y+.48,z],[e,y+.08,z],.035,'gold');beam([m,y+.48,z],[e,y+.88,z],.035,'gold');}for(let p of [a,b])box(p,y,z,.075,.96,.10,'bronze')}
function railX(x,y,z,w){const a=z-w/2,b=z+w/2;beam([x,y+.9,a],[x,y+.9,b],.085,'bronze');beam([x,y+.05,a],[x,y+.05,b],.06,'bronze');for(let p=a;p<b-.10;p+=.47){let e=Math.min(b,p+.47),m=(p+e)/2;beam([x,y+.08,p],[x,y+.48,m],.035,'bronze');beam([x,y+.48,m],[x,y+.88,p],.035,'bronze');beam([x,y+.48,m],[x,y+.08,e],.035,'gold');beam([x,y+.48,m],[x,y+.88,e],.035,'gold')}for(let p of [a,b])box(x,y,p,.10,.96,.075,'bronze')}
function pergola(x,z,w,d,y=0,seat=false){
 for(let a of [-1,1])for(let b of [-1,1]){box(x+a*(w/2-.15),y,z+b*(d/2-.15),.25,3.02,.25,'bronze');box(x+a*(w/2-.15),y,z+b*(d/2-.15),.36,.12,.36,'stone')}
 for(let b of [-1,1])box(x,y+3.03,z+b*(d/2-.1),w,.26,.22,'bronze');
 for(let a of [-1,1])box(x+a*(w/2-.1),y+3.03,z,.22,.26,d,'bronze');
 for(let i=-w/2+.15;i<w/2;i+=.31)box(x+i,y+3.11,z,.06,.10,d,'wood');
 for(let j=-d/2+.2;j<d/2;j+=.44)box(x,y+3.13,z+j,w,.05,.06,'bronze');
 box(x,y+3.025,z+d/2-.24,w-.25,.022,.045,'glow');
 if(seat){sofa(x,z-d*.25,y,Math.min(w-.45,3.0),.83);table(x,z+d*.23,y,1.0,.55);rug(x,y+.008,z+.04,Math.min(w-.2,3.5),d-.18,'#c0aa8d')}
}
function sofa(x,z,y,w=2.6,d=1.0,rot=false){if(rot){box(x,y,z,d,.46,w,'linen');box(x-d/2+.12,y+.42,z,.24,.65,w,'linen');box(x,y+.4,z-w/2+.13,d,.28,.25,'white');box(x,y+.4,z+w/2-.13,d,.28,.25,'white');for(let p=-w/2+.42;p<w/2-.25;p+=.65)box(x-.08,y+.45,z+p,d*.65,.16,.58,'white')}else{box(x,y,z,w,.46,d,'linen');box(x,y+.43,z-d/2+.12,w,.63,.24,'linen');box(x-w/2+.13,y+.42,z,.25,.28,d,'white');box(x+w/2-.13,y+.42,z,.25,.28,d,'white');for(let p=-w/2+.42;p<w/2-.25;p+=.65)box(x+p,y+.45,z+.06,.58,.17,d*.65,'white')}}
function table(x,z,y,w=1.4,d=.8){for(let a of [-1,1])for(let b of [-1,1])box(x+a*w*.37,y,z+b*d*.35,.09,.42,.09,'dark');box(x,y+.42,z,w,.1,d,'wood')}
function bed(x,z,y,w=2,d=2.6){box(x,y,z,w,.34,d,'wood');box(x,y+.34,z,w-.07,.25,d-.05,'white');box(x,y+.57,z+.28,w-.1,.09,d-.7,'#ada28c');box(x,y,z-d/2+.04,w+.12,1.1,.15,'wood');for(let p of [-.45,.45])box(x+p*w*.55,y+.59,z-d/2+.4,.74,.15,.48,'white');for(let a of [-1,1]){box(x+a*(w/2+.37),y,z-d/2+.35,.55,.52,.65,'wood');cylinder(x+a*(w/2+.37),y+.52,z-d/2+.35,.1,.28,'bronze',8,.17)}}
function rug(x,y,z,w,d,c='#c1a78b'){box(x,y,z,w,.018,d,c)}
/* The exterior matches the recognizable massing of the tour images:
   rounded entrance and screen, right stepped wing, projecting curved rear bay. */
const frontBow=x=>4.12+.76*(1-Math.pow((x+4.75)/2.5,2));
const entryBow=x=>5.15+.62*(1-Math.pow((x-.25)/2.9,2));
const rearBow=x=>-4.10-.86*(1-Math.pow(x/3.10,2));
function groundSite(){
 const previousScope=scope;scope='site';const garden=exterior.garden,desert=garden==='desert',minimal=garden==='minimal';
 const lawn=desert?'gravel':minimal?'#72885c':'grass';
 box(0,-.42,0,26.4,.34,24.5,'sand');box(0,-.08,0,26.15,.08,24.25,'floor');
 // Curved lawn islands and raised stone-edged planting beds.
 for(let [x,z,rx,rz] of [[-10.5,3.6,2.1,7.9],[10.75,-6.3,1.84,4.94],[0,-11.38,10.9,.48]]){prism(ellipse(x,z,rx,rz),.008,.07,'stone');prism(ellipse(x,z,rx-.13,rz-.13),.084,.04,lawn)}
 prism(ellipse(-5.05,5.28,2.85,1.68),.018,.15,'light');prism(ellipse(-5.05,5.28,2.68,1.51),.17,.045,desert?'gravel':minimal?'#d7c7af':'soil');
 // Broad, curved swimming pool like the villa's rear photograph.
 const poolOutline=(rx,rz)=>{const p=[];for(let i=0;i<50;i++){let a=i*2*Math.PI/50;p.push([Math.cos(a)*rx,-8.15+Math.sin(a)*rz+.12*Math.cos(a*2)])}return p};
 prism(poolOutline(8.6,3.0),.009,.15,'light');prism(poolOutline(8.33,2.76),.17,.018,'#397b82');prism(poolOutline(8.16,2.60),.192,.014,'water');
 for(let j=0;j<3;j++){prism(ellipse(-6.3+j*.31,-8.14,.6+j*.14,1.24+j*.13,28),.206+j*.008,.006,'waterLight')}
 for(let j=0;j<14;j++){let a=(j+1)*Math.PI*2/15;let x=Math.cos(a)*8.38,z=-8.15+Math.sin(a)*2.79;box(x,.173,z,.12,.035,.12,'glow')}
 // Low boundary walls with stone piers and warm inset lanterns.
 for(let x of [-13.0,13.0]){box(x,.02,0,.20,1.05,23.86,'stone');box(x,1.07,0,.30,.14,24.0,'light');for(let z=-10;z<=10;z+=3.3){box(x,.02,z,.44,1.32,.44,'stone');box(x,1.34,z,.52,.1,.52,'light');box(x+(x>0?-.25:.25),.53,z,.055,.46,.15,'bronze');box(x+(x>0?-.285:.285),.58,z,.025,.36,.1,'glow')}}
 box(0,.02,-12.05,26.2,1.04,.20,'stone');box(0,1.06,-12.05,26.2,.14,.28,'light');
 for(let x of [-11.45,11.65])for(let z of (minimal?[-10.35,10.4]:desert?[-10.35,-3.1,10.4]:[-10.35,-3.1,5.7,10.4]))if(!(x>0&&z===5.7))palm(x,z,desert?.95:.86);
 tree(-5.65,5.53,desert?.82:minimal?1:1.27,.17);if(!desert){tree(-10.5,-8.8,.97);tree(10.18,-9.12,.95)}
 if(!minimal&&!desert){for(let x of [-9.65,9.56])for(let z of [-4.25,4.4])if(!(x>0&&z>0))tree(x,z,.72);tree(-6.3,-4.56,.53);tree(6.5,-4.35,.6);}
 if(desert){
   // Gravel with sculptural agave clusters and sandstone boulders.
   const agave=(x,z,r,y=.08)=>{for(let i=0;i<12;i++){let a=i*Math.PI/6,dx=Math.cos(a),dz=Math.sin(a);face([[x-dz*r*.14,y,z+dx*r*.14],[x+dx*r,y+r*.78,z+dz*r],[x+dz*r*.14,y,z-dx*r*.14]],i%2?'#60735b':'#859375')}};
   for(let z=-9.6;z<10;z+=2.7){agave(-11.9,z,.66);if(z<0||z>5.5)agave(11.9,z,.72)}
   for(let x=-9;x<10;x+=2.8){agave(x,-11.4,.43);blob(x+.45,.27,-11.33,.38,.24,.31,'#a88e6f',7,4)}
   for(let i=0;i<7;i++){let a=i*2*Math.PI/7;agave(-5.05+Math.cos(a)*2.05,5.28+Math.sin(a)*1.03,.42,.22)}
 }else if(minimal){
   for(let z=-10;z<10;z+=2.2){plant(-12.35,z,.41,.09);if(z<0||z>5.5)plant(12.4,z,.41,.09)}
   for(let x=-9.5;x<10;x+=2.1)plant(x,-11.6,.36,.08);
   for(let i=0;i<5;i++)box(-6.4+i*.62,.23,5.86,.42,.18,.42,'grass');
 }else{
   for(let z=-10.5;z<10;z+=.79){plant(-12.45,z,.62,.08,Math.round(z*2)%4===0);if(z<-.2||z>5.5)plant(12.4,z,.61,.08,Math.round(z*3)%5===0)}
   for(let x=-10.5;x<=10.7;x+=.86)plant(x,-11.64,.55,.07,Math.round(x*3)%4===0);
   for(let i=0;i<15;i++){let a=i*2*Math.PI/15;plant(-5.05+Math.cos(a)*2.34,5.28+Math.sin(a)*1.18,.40,.21,i%3===0)}
 }
 for(let i=0;i<6;i++){let x=-10.9+i*2.15;box(x,.03,10.5,.15,.38,.15,'bronze');box(x,.18,10.5+.085,.095,.18,.02,'glow');box(x,.41,10.5,.19,.045,.19,'gold')}
 // Entry driveway inlaid pavers, a dark slot drain and subtly defined approach.
 for(let x=4.1;x<=11.7;x+=1.24){for(let z=6.07;z<11.1;z+=1.34){box(x,.005,z,1.19,.016,1.29,desert?'#cabb9e':minimal?'#c7c7bd':'#c7bbab')}}
 box(8.0,.024,5.44,8.8,.014,.085,'#827c72');
 // Lawn pathway and small poolside loungers.
 for(let j=0;j<5;j++)box(10.75,.145,-3.8-j*1.20,1.25,.045,.58,'light');
 for(let x of [5.1,6.5]){box(x,.04,-4.53,.9,.28,1.86,'wood');box(x,.32,-4.53,.85,.12,1.79,'linen');box(x,.44,-4.03,.85,.26,.18,'linen')}
 scope=previousScope;
}
function steps(){for(let i=0;i<5;i++){let spread=2.7+i*.085,x1=.25-spread,x2=.25+spread,edge=x=>entryBow(Math.max(-2.65,Math.min(3.15,x)))+.17*i,top=.04+.54-i*.101;curveBand(x1,x2,4.20,edge,.04,.54-i*.101,'light',28);for(let j=0;j<25;j++){let a=x1+(x2-x1)*j/25,b=x1+(x2-x1)*(j+1)/25;beam([a,top-.035,edge(a)+.011],[b,top-.035,edge(b)+.011],.023,'glow',.018)}}}
function pot(x,z,y,s=.35){cylinder(x,y,z,s*.58,s*.17,'sand',18,s*.7);cylinder(x,y+s*.17,z,s*.70,s*.64,'sand',24,s);cylinder(x,y+s*.81,z,s,s*.19,'light',24,s*.82);blob(x,y+s*1.58,z,s*1.08,s*.80,s*.92,'green',10,6)}
function lamp(x,z,y,dir=1){box(x,y,z,.19,.57,.085,'bronze');box(x,y+.055,z+dir*.053,.125,.46,.028,'glow')}
function lowerShell(){
 slab(0,.0,-.12,15.0,8.05,.52,'stone');
 box(-.08,.52,-.13,14.5,3.77,7.88,'stone');
 // Single-storey curved left wing with full height bronze screen.
 curveBand(-7.25,-2.26,3.50,frontBow,.52,3.71,'stone');curveBand(-7.4,-2.17,3.47,x=>frontBow(x)+.06,4.23,.36,'light');
 curveScreen(-6.83,-3.64,.91,2.98,x=>frontBow(x)+.075,1);
 beam([-6.84,.87,frontBow(-6.84)+.1],[-6.84,3.96,frontBow(-6.84)+.1],.055,'glow');
 beam([-3.64,.87,frontBow(-3.64)+.1],[-3.64,3.96,frontBow(-3.64)+.1],.055,'glow');
 // Deep portico: stone piers, curved limestone brow and warm timber soffit.
 const frontY=4.22;
 for(let x of [-2.38,2.86]){box(x,.52,4.48,.86,3.72,1.39,'stone');box(x,.52,5.14,.87,3.72,.20,'light')}
 curveBand(-2.79,3.32,3.48,entryBow,4.10,.46,'stone');
 curveBand(-2.82,3.34,3.48,x=>entryBow(x)+.028,4.56,.07,'light');
 curveBand(-2.36,2.87,3.55,x=>entryBow(x)-.12,4.02,.085,'wood');
 for(let i=0;i<21;i++){let x=-2.31+i*.25;let e=entryBow(x)-.19;box(x,4.005,(e+3.57)/2,.018,.018,e-3.57,'dark')}
 for(let i=0;i<28;i++){let x=-2.47+i*5.45/28,a=x,b=x+5.45/28;beam([a,4.055,entryBow(a)-.078],[b,4.055,entryBow(b)-.078],.026,'glow',.022)}
 // Tall wood entrance door with glass sidelights and lanterns.
 box(.15,.54,3.90,2.46,3.10,.15,'trim');box(-.23,.59,4.01,1.59,2.99,.13,'wood');box(.93,.65,4.03,.66,2.85,.13,'glassDark');
 for(let i=0;i<11;i++)box(-.95+i*.14,.62,4.098,.014,2.88,.019,i%2?'#a77c4e':'#775236');
 box(.45,1.79,4.11,.065,.65,.07,'gold');box(.93,1.86,4.12,.64,.065,.055,'bronze');
 for(let x of [-1.17,1.42])box(x,.56,4.10,.042,3.04,.031,'glow');
 for(let x of [-1.9,2.05]){lamp(x,4.01,1.78);pot(x,4.74,.53,.34)}
 // Tall ground-floor glazing on the right wing and sides.
 frameWindow(4.55,.82,3.86,2.42,2.94);frameWindow(6.58,.86,3.86,1.22,2.91);
 for(let z of [-2.92,-.77,1.44,3.0]){frameWindow(7.25,.86,z,z===3?1.03:1.55,2.74,'right');frameWindow(-7.36,.85,z,1.39,2.58,'left')}
 // Rear bowed glass living pavilion, plus right and left glazed wings.
 curveBand(-3.05,3.05,-3.5,rearBow,.52,3.71,'stone');
 curveBand(-3.27,3.27,-3.50,x=>rearBow(x)-.13,4.15,.34,'light');curvedGlass(-2.77,2.77,.70,3.29,x=>rearBow(x)-.032,-1,10);
 for(let x of [-5.27,4.91,6.58]){frameWindow(x,.71,-4.12,x===6.58?1.08:2.55,3.06,'rear');lamp(x+(x<0?1.67:-1.46),-4.08,1.68,-1)}
 for(let x of [-3.18,3.26]){box(x,.52,-4.08,.35,3.67,.43,'light');pot(x,-4.67,.04,.32)}
 // Projecting parged stone cornices and flat lower roofs.
 box(-.02,4.26,-.12,14.8,.31,8.08,'stone');box(-.02,4.57,-.12,14.92,.07,8.2,'light');
 steps();
 pergola(9.82,2.90,5.02,5.40,.045,false);pergola(-5.68,-4.78,4.15,2.12,.05,true);
}
function upperShell(){
 // Asymmetric two-storey wing: deliberately not a continuous rectangular second floor.
 box(3.07,4.64,-.15,8.0,3.35,7.4,'stone');
 box(3.05,7.99,-.15,8.14,.30,7.57,'stone');box(3.05,8.29,-.15,8.26,.065,7.65,'light');
 // Two high arches on the upper front right, then a smaller rectangular window.
 for(let x of [2.22,3.84])frameWindow(x,5.03,3.61,1.02,2.68,'front',true);
 frameWindow(5.64,5.41,3.61,1.63,2.13,'front');
 for(let x of [3.48,5.03])frameWindow(x,5.02,-3.94,1.10,2.64,'rear',true);
 frameWindow(6.20,5.36,-3.94,1.02,2.08,'rear');
 for(let z of [-2.75,-.45,1.82])frameWindow(7.15,5.06,z,1.40,2.49,'right');
 // The curved rear balcony/screen is a signature of the pictured villa.
 curveBand(-3.06,2.25,-2.55,rearBow,4.49,3.25,'stone');curveBand(-3.24,2.43,-2.48,x=>rearBow(x)-.055,7.74,.28,'light');
 curveScreen(-2.77,1.92,5.01,2.26,x=>rearBow(x)-.074,-1);
 for(let i=0;i<24;i++){let a=-2.78+i*4.72/24,b=a+4.72/24;beam([a,5.00,rearBow(a)-.11],[b,5.00,rearBow(b)-.11],.025,'glow');beam([a,7.29,rearBow(a)-.11],[b,7.29,rearBow(b)-.11],.025,'glow')}
 // Open left terrace and stepped side balcony with decorative bronze balustrades.
 slab(-4.75,4.63,-.21,4.8,7.42,.11,'floor');
 railZ(-4.65,4.76,3.87,5.15);railX(-7.22,4.76,-.1,7.54);railZ(-5.58,4.76,-3.91,3.20);
 slab(6.30,4.62,3.55,2.31,1.41,.12,'stone');railZ(6.33,4.75,4.21,2.20);railX(7.42,4.75,3.57,1.24);
 sofa(-4.86,-.20,4.75,2.55,1.00);table(-4.86,.95,4.75,1.08,.66);pot(-6.51,3.11,4.75,.28);pot(-6.59,-3.15,4.75,.3);
 // Stepped roof parapet and a setback raised stone block, not railing all around.
 box(3.05,8.34,3.61,8.05,.27,.19,'stone');box(7.15,8.34,-.14,.19,.27,7.52,'stone');box(3.05,8.34,-3.91,8.05,.27,.19,'stone');
 box(2.88,8.34,-1.14,4.80,.67,3.02,'stone');box(2.88,9.01,-1.14,4.93,.08,3.16,'light');
 railX(-.99,8.34,-.15,6.75);railZ(.28,8.34,3.57,2.13);
}
function lowWalls(x,z,w,d,y,h=.74){box(x,y,z-d/2,w,h,.17,'stone');box(x,y,z+d/2,w,h,.17,'stone');box(x-w/2,y,z,.17,h,d,'stone');box(x+w/2,y,z,.17,h,d,'stone');}
function livingFloor(){groundSite();slab(0,0,0,14.7,8,.5,'stone');slab(0,.5,0,14.1,7.5,.07,'white');curveBand(-7.12,-2.35,3.46,frontBow,.0,.5,'stone');curveBand(-7.12,-2.35,3.46,frontBow,.5,.07,'white');curveBand(-3.04,3.04,-3.47,rearBow,0,.5,'stone');curveBand(-3.04,3.04,-3.47,rearBow,.5,.07,'white');const y=.57;lowWalls(0,0,14.1,7.5,y,.69);for(let j=0;j<20;j++){let a=-7.12+j*4.77/20,b=a+4.77/20;beam([a,y+.26,frontBow(a)],[b,y+.26,frontBow(b)],.13,'stone',.52)}for(let j=0;j<20;j++){let a=-3.04+j*6.08/20,b=a+6.08/20;beam([a,y+.25,rearBow(a)],[b,y+.25,rearBow(b)],.11,'stone',.50)}steps();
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
 pergola(-5.68,-4.78,4.15,2.12,.05,true);
}
function upperFloor(){
 const y=.42;slab(-.02,-.14,-.12,15.0,8.25,.14,'sand');slab(0,0,-.12,14.7,7.95,.36,'stone');slab(3.05,.36,-.15,8.0,7.4,.06,'floor');
 curveBand(-3.06,2.25,-2.55,rearBow,0,.36,'stone');curveBand(-3.06,2.25,-2.55,rearBow,.36,.06,'floor');
 // Open terrace above curved entrance matches the exterior architecture.
 slab(-4.75,.36,-.12,4.8,7.50,.06,'floor');railZ(-4.65,y,3.65,5.12);railX(-7.18,y,-.13,7.55);railZ(-5.57,y,-3.88,3.22);
 sofa(-4.82,-.29,y,2.7,.94);table(-4.82,.85,y,1.25,.75);rug(-4.82,y+.009,.26,3.3,2.7);pot(-6.46,3.0,y,.30);pot(-6.56,-3.10,y,.28);
 // Right residential wing, rear bowed private suite and family landing.
 lowWalls(3.05,-.15,8.0,7.35,y,.83);
 box(3.15,y,.05,7.94,.83,.17,'stone');box(2.00,y,2.05,.16,.83,3.3,'stone');
 rug(4.56,y+.009,1.89,3.58,3.10);bed(4.62,1.73,y,2.05,2.46);box(6.67,y,2.0,.38,.96,2.45,'wood');
 rug(4.96,y+.009,-2.07,3.62,2.86);bed(4.95,-2.18,y,1.94,2.45);box(6.62,y,-2.37,.40,.98,2.1,'wood');
 // Ensuite and vanity area beside main suite.
 slab(.50,y,2.13,2.51,2.91,.025,'white');box(.47,y+.02,3.00,1.76,.45,.72,'white');box(.47,y+.47,3.00,1.55,.035,.49,'#a7bcb5');box(.49,y,1.0,1.32,.85,.47,'wood');box(.49,y+.85,1.0,1.40,.075,.51,'white');cylinder(-.5,y,1.78,.23,.41,'white',16,.29);
 // Family landing and stair overlook fill the curved rear wing.
 box(-1.0,y,-2.45,3.7,.81,.16,'stone');
 for(let j=0;j<24;j++){let a=-3.06+j*5.31/24,b=a+5.31/24;beam([a,y+.32,rearBow(a)],[b,y+.32,rearBow(b)],.15,'stone',.64)}
 rug(-.65,y+.007,-3.48,3.68,1.53);sofa(-.50,-4.02,y,2.5,.75);table(-.5,-3.07,y,1.1,.54);
 for(let i=0;i<8;i++)box(1.03,y,-.45-i*.24,1.14,.085+i*.075,.24,'wood');
 railZ(6.25,y,4.18,2.35);railX(7.36,y,3.60,1.18);
}
function roofFloor(){
 // Same stepped roof and adjacent open terrace as the main exterior geometry.
 slab(3.05,0,-.15,8.25,7.8,.28,'stone');slab(3.05,.28,-.15,8.14,7.65,.075,'floor');
 box(3.05,.355,3.58,8.05,.31,.20,'stone');box(7.15,.355,-.14,.20,.31,7.52,'stone');box(3.05,.355,-3.91,8.05,.31,.20,'stone');box(2.88,.355,-1.14,4.8,.63,3.02,'stone');box(2.88,.985,-1.14,4.93,.08,3.16,'light');
 railX(-.99,.355,-.15,6.75);railZ(.28,.355,3.57,2.13);
 // Floored left terrace with its outdoor lounge and railing.
 slab(-4.15,-.10,-.17,6.10,7.56,.20,'stone');slab(-4.15,.10,-.17,6.0,7.43,.07,'floor');const y=.17;
 rug(-4.65,y+.007,.74,4.18,3.19,'#c1b095');sofa(-4.68,-.40,y,3.1,.89);sofa(-6.45,.85,y,2.2,.84,true);table(-4.6,.93,y,1.2,.69);
 railZ(-4.15,y,3.58,5.95);railZ(-4.15,y,-3.91,5.95);railX(-7.12,y,-.16,7.46);
 for(let x of [-6.55,-1.72])for(let z of [-3.21,3.03])pot(x,z,y,.31);
}
const models={};
function geometry(level){
 const key=level==='full'||level==='ground'?finishGroups.map(g=>exterior[g.id]).join('/'):'original';
 if(models[level]?.key===key)return models[level];faces=[];scope='interior';activeFacade=selectedFinish('facade');activeFrames=selectedFinish('frames');
 if(level==='full'){groundSite();scope='exterior';lowerShell();upperShell()}else if(level==='ground')livingFloor();else if(level==='upper')upperFloor();else roofFloor();
 scope='interior';
 const data=[];for(let f of faces)for(let i=1;i<f.points.length-1;i++)for(let p of [f.points[0],f.points[i],f.points[i+1]])data.push(...p,...f.rgb,f.id,Math.abs(f.n[1])>.76?0:Math.abs(f.n[0])>Math.abs(f.n[2])?2:1);
 return models[level]={key,faces:faces.slice(),data:new Float32Array(data)}
}
const levelInfo={
 full:{key:'modelFull',title:pair('Villa & landscape','الفيلا والحديقة'),detail:pair('Curved limestone entrance, arched upper windows, bronze mashrabiya screens, shaded carport and the villa’s curved courtyard pool.','مدخل حجري منحني ونوافذ مقوسة ومشربيات برونزية وموقف مظلل ومسبح منحني.'),rooms:[0,1,2,7],target:3.25,span:35.9},
 ground:{key:'modelGround',title:pair('Welcome & gathering','الاستقبال والتجمع'),detail:pair('An entry foyer connects formal seating, family living, kitchen and dining. The garden and pool extend the living spaces outdoors.','بهو يربط المجلس والمعيشة والمطبخ والطعام مع الحديقة والمسبح.'),rooms:[3,4,5,6,7],target:.8,span:39.0},
 upper:{key:'modelUpper',title:pair('Private spaces','المساحات الخاصة'),detail:pair('Two conceptual bedrooms, ensuite spaces and a central family landing are revealed in a furnished cutaway.','غرف نوم وحمامات خاصة وبهو عائلي في نموذج مؤثث.'),rooms:[8,9],target:.6,span:20.6},
 roof:{key:'modelRoof',title:pair('Open-air living','المعيشة في الهواء الطلق'),detail:pair('A shaded pergola and lounge with planted edges create an outdoor place to unwind.','جلسات وتراس مظلل ونباتات توفر مكاناً للاسترخاء.'),rooms:[10],target:.8,span:20.6}
};
const canvas=el('villaCanvas'),modelStage=el('modelStage');
let gl=null,ctx=null,program,buffer,loc={},level='full',yaw=.48,pitch=.44,zoom=1,cam='orbit',modelRaf=0,pointers=new Map(),lastPinch=0,modelReady=false,modelVisible=false,renderer='none';
function compile(type,source){const sh=gl.createShader(type);gl.shaderSource(sh,source);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));return sh}
/* Directional shadow map calculated once per model (also used by Canvas). */
const sunYaw=Math.atan2(lightVector[0],lightVector[2]),sunPitch=Math.asin(lightVector[1]),lc=Math.cos(sunYaw),ls=Math.sin(sunYaw),lp=Math.cos(sunPitch),lt=Math.sin(sunPitch);
const SH=640,SH_EXT=40,SH_SCALE=SH/SH_EXT;
function eachTriangle(data,w,h,scale,c,s,cp,sp,target,fill,distance=0){
 const p=new Float32Array(9),ox=w/2,oy=h/2;
 for(let i=0;i<data.length;i+=24){
  for(let k=0;k<3;k++){const j=i+k*8,x=data[j],y=data[j+1]-target,z=data[j+2],xr=c*x-s*z,zr=s*x+c*z;const d=sp*y+cp*zr,recip=distance?1/(distance-d):0,fac=distance?distance*recip:1;p[k*3]=ox+xr*scale*fac;p[k*3+1]=oy-(cp*y-sp*zr)*scale*fac;p[k*3+2]=distance?recip:d}
  const ax=p[0],ay=p[1],az=p[2],bx=p[3],by=p[4],bz=p[5],cx=p[6],cy=p[7],cz=p[8];
  const left=Math.max(0,Math.ceil(Math.min(ax,bx,cx)-.5)),right=Math.min(w-1,Math.floor(Math.max(ax,bx,cx)-.5)),top=Math.max(0,Math.ceil(Math.min(ay,by,cy)-.5)),bottom=Math.min(h-1,Math.floor(Math.max(ay,by,cy)-.5));
  if(left>right||top>bottom)continue;
  const d=(by-cy)*(ax-cx)+(cx-bx)*(ay-cy);if(Math.abs(d)<1e-7)continue;
  const wu=(by-cy)/d,wv=(cy-ay)/d,du=(cx-bx)/d,dv=(ax-cx)/d;
  fill(i,left,right,top,bottom,cx,cy,cz,az-cz,bz-cz,wu,wv,du,dv)
 }
}
function shadowFor(g){
 if(g.shadow)return g.shadow;const depth=new Float32Array(SH*SH);depth.fill(-40);
 eachTriangle(g.data,SH,SH,SH_SCALE,lc,ls,lp,lt,0,(i,left,right,top,bottom,cx,cy,cz,daz,dbz,wu,wv,du,dv)=>{
  for(let y=top;y<=bottom;y++){let u=wu*(left+.5-cx)+du*(y+.5-cy),v=wv*(left+.5-cx)+dv*(y+.5-cy),pos=y*SH+left;for(let x=left;x<=right;x++,pos++,u+=wu,v+=wv){if(u<-.0001||v<-.0001||u+v>1.0001)continue;const z=cz+u*daz+v*dbz;if(z>depth[pos])depth[pos]=z}}
 });
 const rgba=new Uint8Array(SH*SH*4);for(let i=0;i<depth.length;i++){let d=Math.round(Math.max(0,Math.min(1,(depth[i]+40)/80))*65535);rgba[i*4]=d>>8;rgba[i*4+1]=d&255;rgba[i*4+3]=255}
 g.shadow={depth,rgba};return g.shadow
}
const vertexSource='attribute vec3 p;attribute vec3 color;attribute vec2 mat;uniform float yaw;uniform float pitch;uniform float y0;uniform vec2 scale;uniform float distance;varying vec3 vColor;varying vec3 wPos;varying vec2 vMat;void main(){float x=cos(yaw)*p.x-sin(yaw)*p.z;float z=sin(yaw)*p.x+cos(yaw)*p.z;float y=p.y-y0;float s=cos(pitch)*y-sin(pitch)*z;float depth=sin(pitch)*y+cos(pitch)*z;float perspective=distance>0.0?1.0-depth/distance:1.0;gl_Position=vec4(x*scale.x,s*scale.y,-depth/80.0,perspective);vColor=color;wPos=p;vMat=mat;}';
const fragmentSource=`
precision highp float;
varying vec3 vColor;varying vec3 wPos;varying vec2 vMat;
uniform sampler2D shadowMap;uniform vec4 sun;uniform float lighting;
float rand(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float depthAt(vec2 uv){vec2 p=texture2D(shadowMap,uv).rg;return ((p.r*255.0*256.0+p.g*255.0)/65535.0)*80.0-40.0;}
void main(){float mat=vMat.x,axis=vMat.y;vec3 c=vColor,p=wPos;vec2 q=axis<0.5?p.xz:axis<1.5?p.xy:p.zy;
 float k=1.0;float grain=rand(floor(q*33.0))-.5;
 if(mat>.5&&mat<2.5){vec2 z=q/vec2(mat<1.5?1.08:1.18,mat<1.5?.48:1.18);z.x+=mod(floor(z.y),2.0)*.5;vec2 cell=floor(z),f=fract(z);float grout=min(min(f.x,1.0-f.x),min(f.y,1.0-f.y));k=.94+.13*rand(cell)+grain*.045;k*=grout<.014?.84:1.0;}
 else if(mat>2.5&&mat<3.5){float reflect=.55+.30*sin(p.y*.85+q.x*.21);c=mix(c,c*vec3(.65,.83,1.03)+vec3(.15,.14,.10),reflect);k=.86+.18*rand(floor(q*1.1));if(fract((q.x+q.y*.4)*1.02)<.035)k+=.18;}
 else if(mat>3.5&&mat<4.5){k=.89+.19*rand(vec2(floor(q.x*28.0),floor(q.y*.8)))+grain*.025;}
 else if(mat>4.5&&mat<5.5){float w=sin(p.x*9.0+sin(p.z*6.0)*1.6)+sin(p.z*11.0+p.x*4.0);k=.98+w*.045; if(w>1.76)c+=vec3(.065,.08,.07);}
 else if(mat>5.5&&mat<6.5)k=.85+.23*rand(floor(q*14.0))+grain*.07;
 else if(mat>7.5&&mat<8.5){vec2 z=q/vec2(1.2,.58);vec2 f=fract(z);float vein=sin(q.y*55.0+sin(q.x*2.3)*1.4);k=.95+vein*.047+grain*.07+.08*rand(floor(z));if(min(min(f.x,1.0-f.x),min(f.y,1.0-f.y))<.013)k*=.83;}
 else if(mat>8.5){vec2 z=q/vec2(1.2,.43);vec2 f=fract(z);k=.90+.17*rand(floor(z))+grain*.11;if(min(min(f.x,1.0-f.x),min(f.y,1.0-f.y))<.019)k*=.77;}
 float lx=sun.x*p.x-sun.y*p.z,lz=sun.y*p.x+sun.x*p.z,ly=sun.z*p.y-sun.w*lz,ld=sun.w*p.y+sun.z*lz;vec2 uv=vec2(.5+lx/40.0,.5-ly/40.0);
 float shadow=0.0;vec2 px=vec2(1.0/640.0);if(uv.x>0.0&&uv.y>0.0&&uv.x<1.0&&uv.y<1.0){shadow+=step(ld+.24,depthAt(uv));shadow+=step(ld+.24,depthAt(uv+vec2(px.x,0.0)));shadow+=step(ld+.24,depthAt(uv+vec2(0.0,px.y)));shadow+=step(ld+.24,depthAt(uv+px));}
 if(mat>6.5&&mat<7.5){if(lighting>1.5)c=mix(c,vec3(1.0,.75,.40),.4);gl_FragColor=vec4(c,1.0);return;}
 c*=k*(1.0-.075*shadow);
 if(lighting>.5&&lighting<1.5)c=c*vec3(1.08,.89,.72)+vec3(.025,.015,.008);
 if(lighting>1.5){c=c*vec3(.44,.47,.60)+vec3(.035,.034,.052);float entry=exp(-length(p-vec3(.2,2.25,4.65))*1.1);float rearGlow=exp(-length(p-vec3(0.0,2.0,-4.7))*.75);c+=vec3(.31,.20,.08)*(entry+rearGlow);if(mat>2.5&&mat<3.5){float warm=.47+.21*sin(p.y*1.15+q.x*.38);c=mix(c,vec3(.81,.56,.29)*k,warm);}}
 gl_FragColor=vec4(clamp(c,0.0,1.0),1.0);
}`;
let shadowTexture=null;
function initRenderer(){
 try{
 gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false});if(gl){
 program=gl.createProgram();gl.attachShader(program,compile(gl.VERTEX_SHADER,vertexSource));gl.attachShader(program,compile(gl.FRAGMENT_SHADER,fragmentSource));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));gl.useProgram(program);
 buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
 for(let [name,size,offset] of [['p',3,0],['color',3,12],['mat',2,24]]){const att=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(att);gl.vertexAttribPointer(att,size,gl.FLOAT,false,32,offset)}
 for(let name of ['yaw','pitch','y0','scale','distance','sun','shadowMap','lighting'])loc[name]=gl.getUniformLocation(program,name);
 shadowTexture=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,shadowTexture);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.uniform1i(loc.shadowMap,0);gl.uniform4f(loc.sun,lc,ls,lp,lt);
 gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.clearColor(0,0,0,0);renderer='webgl';
 }else{ctx=canvas.getContext('2d');renderer=ctx?'canvas':'none'}
 }catch(err){console.warn('3D model rendering:',err);renderer='none'}
 if(renderer==='none'){el('modelFallback').hidden=false;el('modelSnapshot').disabled=true;return false}
 canvas.dataset.renderer=renderer;el('modelSnapshot').disabled=false;modelReady=true;loadModel();return true
}
let rasterImage=null,rasterDepth=null,rasterMat=null,rasterWidth=0,rasterHeight=0;
function hash(a,b){let h=Math.imul(a,374761393)+Math.imul(b,668265263);h=Math.imul(h^(h>>>13),1274126177);return ((h^(h>>>16))>>>0)/4294967296}
function raster(g,w,h,scale,c,s,cp,sp,target,distance){
 const data=g.data,sd=shadowFor(g).depth,lighting=lightIndex();
 if(w!==rasterWidth||h!==rasterHeight){rasterWidth=w;rasterHeight=h;rasterImage=ctx.createImageData(w,h);rasterDepth=new Float32Array(w*h);rasterMat=new Uint8Array(w*h)}
 const pixels=rasterImage.data,depth=rasterDepth,mat=rasterMat;pixels.fill(0);depth.fill(-Infinity);mat.fill(0);
 eachTriangle(data,w,h,scale,c,s,cp,sp,target,(i,left,right,top,bottom,cx,cy,cz,daz,dbz,wu,wv,du,dv)=>{
  const rr=Math.round(data[i+3]*255),gg=Math.round(data[i+4]*255),bb=Math.round(data[i+5]*255),m=data[i+6]*3+data[i+7];
  for(let yy=top;yy<=bottom;yy++){let u=wu*(left+.5-cx)+du*(yy+.5-cy),v=wv*(left+.5-cx)+dv*(yy+.5-cy),pos=yy*w+left;
   for(let xx=left;xx<=right;xx++,pos++,u+=wu,v+=wv){if(u<-.0001||v<-.0001||u+v>1.0001)continue;const z=cz+u*daz+v*dbz;if(z<depth[pos])continue;depth[pos]=z;mat[pos]=m;const o=pos*4;pixels[o]=rr;pixels[o+1]=gg;pixels[o+2]=bb;pixels[o+3]=255}
  }
 },distance);
 // Unproject the visible sample to world space; apply physically consistent
 // stone joints, material variation, window reflections and soft cast shadow.
 const ox=w/2,oy=h/2,inv=1/scale;
 for(let yy=0;yy<h;yy++){const screenY=(oy-yy-.5)*inv;for(let xx=0;xx<w;xx++){
  const pos=yy*w+xx,zdepth=depth[pos];if(zdepth===-Infinity)continue;
  const code=mat[pos],id=(code/3)|0,axis=code%3;if(id===7)continue;
  const d=distance?distance-1/zdepth:zdepth,fac=distance?1/(distance*zdepth):1,sy=screenY*fac;let xr=(xx+.5-ox)*inv*fac,yr=cp*sy+sp*d+target,zr=-sp*sy+cp*d;
  const x=c*xr+s*zr,z=-s*xr+c*zr,u=axis===2?z:x,v=axis===0?z:yr;
  let f=1,plus=0,grain=hash(Math.floor(u*35),Math.floor(v*35))-.5;
  if(id===1||id===2){let vv=v/(id===1?.48:1.18),row=Math.floor(vv),uu=u/(id===1?1.08:1.18)+(row%2)*.5,col=Math.floor(uu),a=uu-col,b=vv-row;
   f=.94+.13*hash(col,row)+grain*.036;if(Math.min(a,1-a,b,1-b)<.013)f*=.84;
  }else if(id===3){f=.83+.13*hash(Math.floor(u*1.1),Math.floor(v*1.1))+.16*Math.sin(yr*.88+u*.23);if((u+yr*.4-Math.floor(u+yr*.4))<.036)f+=.23;plus=10;
  }else if(id===4)f=.88+.20*hash(Math.floor(u*29),Math.floor(v*.8))+grain*.035;
  else if(id===5){let wav=Math.sin(x*9+Math.sin(z*6)*1.6)+Math.sin(z*11+x*4);f=.99+wav*.052;if(wav>1.76)plus=15}
  else if(id===6)f=.87+.24*hash(Math.floor(u*15),Math.floor(v*15))+grain*.065;
  else if(id===8||id===9){let a=u/1.2,b=v/(id===8?.58:.43),fr=a-Math.floor(a),fv=b-Math.floor(b);f=id===8?.95+Math.sin(v*55+Math.sin(u*2.3)*1.4)*.047+grain*.07+.08*hash(Math.floor(a),Math.floor(b)):.9+.17*hash(Math.floor(a),Math.floor(b))+grain*.11;if(Math.min(fr,1-fr,fv,1-fv)<(id===8?.013:.019))f*=id===8?.83:.77;}
  const lx=lc*x-ls*z,lz=ls*x+lc*z,ly=lp*yr-lt*lz,ld=lt*yr+lp*lz,px=Math.floor(SH*.5+lx*SH_SCALE),py=Math.floor(SH*.5-ly*SH_SCALE);let shadow=0;
  if(px>=0&&py>=0&&px<SH-1&&py<SH-1){const a=py*SH+px,lim=ld+.24;shadow=(sd[a]>lim)+(sd[a+1]>lim)+(sd[a+SH]>lim)+(sd[a+SH+1]>lim)}
  f*=1-.068*shadow;
  const o=pos*4;pixels[o]=pixels[o]*f+plus;pixels[o+1]=pixels[o+1]*f+plus*.9;pixels[o+2]=pixels[o+2]*f+plus*.75;
  if(lighting===1){pixels[o]=pixels[o]*1.08+6;pixels[o+1]=pixels[o+1]*.89+4;pixels[o+2]=pixels[o+2]*.72+2}
  else if(lighting===2){const glow=Math.exp(-Math.hypot(x-.2,yr-2.25,z-4.65)*1.1)+Math.exp(-Math.hypot(x,yr-2,z+4.7)*.75);let r=pixels[o]*.44+9+79*glow,gc=pixels[o+1]*.47+9+51*glow,b=pixels[o+2]*.60+13+20*glow;if(id===3){const warm=.47+.21*Math.sin(yr*1.15+u*.38);r=r*(1-warm)+207*f*warm;gc=gc*(1-warm)+143*f*warm;b=b*(1-warm)+74*f*warm}pixels[o]=r;pixels[o+1]=gc;pixels[o+2]=b;}
 }}
 ctx.putImageData(rasterImage,0,0)
}
function dimensions(){const box=modelStage.getBoundingClientRect(),ratio=Math.min(devicePixelRatio||1,renderer==='canvas'?(pointers.size?Math.min(1,660/Math.max(1,box.width),500/Math.max(1,box.height)):Math.min(1.5,1150/Math.max(1,box.width),820/Math.max(1,box.height))):2);let w=Math.max(1,Math.round(box.width*ratio)),h=Math.max(1,Math.round(box.height*ratio));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}return [w,h]}
function loadModel(){const g=geometry(level);if(gl&&renderer==='webgl'){gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,g.data,gl.STATIC_DRAW);gl.bindTexture(gl.TEXTURE_2D,shadowTexture);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,SH,SH,0,gl.RGBA,gl.UNSIGNED_BYTE,shadowFor(g).rgba)}requestDraw()}
function requestDraw(){cancelAnimationFrame(modelRaf);modelRaf=requestAnimationFrame(draw)}
function draw(){
 if(!modelReady)return;const [w,h]=dimensions(),m=levelInfo[level],g=geometry(level);const distance=cam==='top'?0:(level==='full'||level==='ground'?64:46);const base=Math.min(w/m.span,h/(m.span*.76))*zoom*(distance?.95:1),sx=2*base/w,sy=2*base/h;const cy=Math.cos(yaw),sn=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
 if(renderer==='webgl'){gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniform1f(loc.yaw,yaw);gl.uniform1f(loc.pitch,pitch);gl.uniform1f(loc.y0,m.target);gl.uniform2f(loc.scale,sx,sy);gl.uniform1f(loc.distance,distance);gl.uniform1f(loc.lighting,lightIndex());gl.drawArrays(gl.TRIANGLES,0,g.data.length/8)}
 else if(ctx){raster(g,w,h,base,cy,sn,cp,sp,m.target,distance)}
 canvas.dataset.level=level;canvas.dataset.camera=cam;canvas.dataset.yaw=yaw.toFixed(3);canvas.dataset.pitch=pitch.toFixed(3);canvas.dataset.zoom=zoom.toFixed(2);canvas.dataset.facade=exterior.facade;canvas.dataset.frames=exterior.frames;canvas.dataset.garden=exterior.garden;canvas.dataset.lighting=modelLight;
}
function cameraButtons(){[...el('modelCameras').children].forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.camera===cam)));const img=el('modelReferenceImage');if(img){const rear=cam==='rear',side=cam==='side';const src=assetUrl(rear?'tour-rear-exterior':side?'tour-side-exterior':'tour-villa-cover');if(img.getAttribute('src')!==src)img.src=src;img.alt=lang==='ar'?'الواجهة المرجعية الأصلية للفيلا':'Original villa exterior design reference';el('modelReferenceLink').onclick=()=>go(rear?1:0)}}
function setCamera(id,keepZoom=false){cam=id;const angles={orbit:[.48,level==='full'?.44:.91],front:[0,.27],side:[Math.PI/2,.35],rear:[Math.PI,.37],top:[0,Math.PI/2-.015],detail:[.44,level==='full'?.30:.78]};[yaw,pitch]=angles[id]||angles.orbit;if(!keepZoom)zoom=id==='detail'?(level==='full'?1.37:1.15):1;cameraButtons();requestDraw()}
function rotate(dx,dy){cam='custom';yaw+=dx;pitch=Math.max(.08,Math.min(1.556,pitch+dy));cameraButtons();requestDraw()}
function changeZoom(mult){zoom=Math.max(.65,Math.min(2.75,zoom*mult));requestDraw()}
function renderLevel(){const info=levelInfo[level];el('modelReference').hidden=level!=='full';el('modelDesigner').hidden=level!=='full';el('modelInterior').hidden=level==='full';el('modelBadge').textContent=tr(info.key);el('modelDetailTitle').textContent=T(info.title);el('modelDetail').textContent=T(info.detail);[...el('modelLevels').children].forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.level===level)));el('modelRoomLinks').innerHTML=info.rooms.map(i=>'<a href="#tour" data-model-room="'+i+'">'+escape(T(tourScenes[i].name))+' ↗</a>').join('')}
function setLevel(id){if(!levelInfo[id])return;level=id;renderLevel();renderChoices();setCamera('orbit');if(modelReady)loadModel()}
const workbench=el('modelWorkbench');
function renderChoices(){
 el('modelChoices').innerHTML=finishGroups.map(g=>'<fieldset class="model-choice-field"><legend>'+escape(T(g.name))+'</legend><div class="model-choice-row">'+g.choices.map(c=>'<button type="button" class="model-choice" data-finish="'+g.id+'" data-option="'+c.id+'" aria-pressed="'+(exterior[g.id]===c.id)+'"><span class="model-swatch" aria-hidden="true" style="--sample:'+c.sample+'"></span><span>'+escape(T(c.name))+'</span></button>').join('')+'</div></fieldset>').join('');
 // Four stone options occupy a balanced 2×2 grid.
 el('modelChoices').firstElementChild?.querySelector('.model-choice-row')?.classList.add('four-finishes');
 el('modelViewLabel').textContent=level==='full'?T(selectedFinish('facade').name)+' · '+T(selectedFinish('frames').name):'';
}
function lightingUI(){modelStage.dataset.light=modelLight;[...el('modelLighting').children].forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.modelLight===modelLight)))}
function updateExterior(){renderChoices();el('modelShareStatus').textContent='';if(level!=='full'){setLevel('full')}else if(modelReady)loadModel()}
el('modelChoices').onclick=e=>{const b=e.target.closest('[data-finish]');if(!b)return;const g=finishGroups.find(x=>x.id===b.dataset.finish);if(!g||!g.choices.some(c=>c.id===b.dataset.option))return;if(exterior[g.id]===b.dataset.option)return;exterior[g.id]=b.dataset.option;updateExterior();el('modelChoices').querySelector('[data-finish="'+g.id+'"][data-option="'+b.dataset.option+'"]')?.focus({preventScroll:true})};
el('resetExterior').onclick=()=>{finishGroups.forEach(g=>exterior[g.id]=g.choices[0].id);modelLight='day';lightingUI();updateExterior()};
el('modelLighting').onclick=e=>{const b=e.target.closest('[data-model-light]');if(!b||!['day','sunset','night'].includes(b.dataset.modelLight))return;modelLight=b.dataset.modelLight;lightingUI();requestDraw()};
el('modelBackToExterior').onclick=()=>setLevel('full');
el('modelShare').onclick=async()=>{
 const url=new URL(location.href);finishGroups.forEach(g=>url.searchParams.set(g.id,exterior[g.id]));url.searchParams.set('lighting',modelLight);url.hash='villa-model';const status=el('modelShareStatus');
 try{await navigator.clipboard.writeText(url.href);status.textContent=lang==='ar'?'تم نسخ رابط تصميمك.':'Design link copied.'}
 catch{status.textContent=lang==='ar'?'انسخ الرابط أدناه.':'Copy this design link:';const input=document.createElement('input');input.readOnly=true;input.value=url.href;input.setAttribute('aria-label',lang==='ar'?'رابط التصميم':'Design link');status.append(input);input.select()}
};
let modelExpanded=false;
function expandLabel(){const b=el('modelExpand'),active=document.fullscreenElement===workbench||modelExpanded;const name=lang==='ar'?(active?'إغلاق العرض المكبر':'تكبير العارض'):(active?'Exit expanded viewer':'Expand viewer');b.setAttribute('aria-label',name);b.title=name;b.textContent=active?'×':'⛶'}
function closeModelExpanded(){modelExpanded=false;workbench.classList.remove('model-expanded');document.body.classList.remove('model-lock');expandLabel();requestDraw()}
el('modelExpand').onclick=async()=>{if(document.fullscreenElement===workbench){await document.exitFullscreen();return}if(modelExpanded){closeModelExpanded();return}try{if(workbench.requestFullscreen){await workbench.requestFullscreen();return}}catch{}modelExpanded=true;workbench.classList.add('model-expanded');document.body.classList.add('model-lock');expandLabel();requestDraw()};
document.addEventListener('fullscreenchange',()=>{expandLabel();requestDraw()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modelExpanded)closeModelExpanded()});
el('modelSnapshot').onclick=()=>{
 if(!modelReady)return;draw();const out=document.createElement('canvas');out.width=canvas.width;out.height=canvas.height;const c=out.getContext('2d');if(!c)return;
 const g=c.createRadialGradient(out.width*.5,out.height*.28,0,out.width*.5,out.height*.5,out.width*.75);
 const shades=modelLight==='night'?['#46536b','#161d2b']:modelLight==='sunset'?['#fdebce','#a78676']:['#fffdf7','#cec7b9'];g.addColorStop(0,shades[0]);g.addColorStop(1,shades[1]);c.fillStyle=g;c.fillRect(0,0,out.width,out.height);c.drawImage(canvas,0,0);
 out.toBlob(blob=>{if(!blob)return;const a=document.createElement('a'),url=URL.createObjectURL(blob);a.href=url;a.download='Double-M-villa-'+exterior.facade+'-'+modelLight+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000)},'image/png')
};
el('modelLevels').onclick=e=>{const b=e.target.closest('[data-level]');if(b)setLevel(b.dataset.level)};
el('modelCameras').onclick=e=>{const b=e.target.closest('[data-camera]');if(b)setCamera(b.dataset.camera)};
el('modelRoomLinks').onclick=e=>{const b=e.target.closest('[data-model-room]');if(b){tourMode='day';selectRoom(Number(b.dataset.modelRoom),true)}};
el('modelZoomIn').onclick=()=>changeZoom(1.2);el('modelZoomOut').onclick=()=>changeZoom(1/1.2);el('modelReset').onclick=()=>setCamera('orbit');
canvas.addEventListener('pointerdown',e=>{if(e.button!==0&&e.pointerType==='mouse')return;pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});canvas.setPointerCapture?.(e.pointerId);if(pointers.size===2){let [a,b]=pointers.values();lastPinch=Math.hypot(a.x-b.x,a.y-b.y)}});
canvas.addEventListener('pointermove',e=>{if(!pointers.has(e.pointerId))return;const prev=pointers.get(e.pointerId);pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pointers.size===1)rotate((e.clientX-prev.x)*.008,(e.clientY-prev.y)*.007);else if(pointers.size===2){let[a,b]=pointers.values(),d=Math.hypot(a.x-b.x,a.y-b.y);if(lastPinch>0&&d>0)changeZoom(d/lastPinch);lastPinch=d}});
for(let event of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(event,e=>{pointers.delete(e.pointerId);lastPinch=0;requestDraw()});
canvas.addEventListener('wheel',e=>{e.preventDefault();changeZoom(Math.exp(-e.deltaY*.0014))},{passive:false});
canvas.addEventListener('keydown',e=>{let handled=true;switch(e.key){case 'ArrowLeft':rotate(-.15,0);break;case 'ArrowRight':rotate(.15,0);break;case 'ArrowUp':rotate(0,.12);break;case 'ArrowDown':rotate(0,-.12);break;case '+':case '=':changeZoom(1.2);break;case '-':changeZoom(1/1.2);break;case 'Home':setCamera('orbit');break;default:handled=false}if(handled)e.preventDefault()});
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();modelReady=false;el('modelFallback').hidden=false});canvas.addEventListener('webglcontextrestored',()=>{if(initRenderer())el('modelFallback').hidden=true});
if('ResizeObserver' in window)new ResizeObserver(requestDraw).observe(modelStage);else addEventListener('resize',requestDraw);
function initOnce(){if(modelVisible)return;modelVisible=true;initRenderer()}
if('IntersectionObserver' in window){const ob=new IntersectionObserver(es=>{if(es[0].isIntersecting){initOnce();ob.disconnect()}},{rootMargin:'180px'});ob.observe(modelStage)}else initOnce();
function labels(){
 showCopy();playLabel();fullLabel();renderLevel();cameraButtons();renderChoices();lightingUI();expandLabel();
 const ar=lang==='ar';const text={cinemaPrev:ar?'المشهد السابق':'Previous view',cinemaNext:ar?'المشهد التالي':'Next view',modelZoomIn:ar?'تكبير':'Zoom in',modelZoomOut:ar?'تصغير':'Zoom out',modelReset:ar?'إعادة ضبط الكاميرا':'Reset camera',villaCanvas:ar?'نموذج فيلا تفاعلي. اسحب للتدوير أو استخدم الأسهم للتنقل.':'Interactive villa model. Drag to rotate, scroll to zoom, or use arrow keys.'};
 for(const [id,value] of Object.entries(text)){el(id).setAttribute('aria-label',value);if(id!=='villaCanvas')el(id).title=value}
}
el('language').addEventListener('click',labels);
document.querySelectorAll('[data-key]').forEach(node=>{if(dict[node.dataset.key])node.textContent=tr(node.dataset.key)});labels();
})();
