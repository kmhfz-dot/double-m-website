'use strict';
// Linked tour navigation, room look configurator and browser-local inspiration board.
Object.assign(copy,{
 navStudio:L('Design Studio','استوديو التصميم'),
 lightingView:L('Lighting','الإضاءة'),dayView:L('Day','نهار'),nightView:L('Night','ليل'),nightHint:L('Switch the three villa exterior viewpoints between daylight and blue hour.','بدّل بين الإضاءة النهارية والليلية في المشاهد الخارجية الثلاثة.'),nightOnly:L('Night views are available for the three full villa exterior viewpoints.','المشاهد الليلية متاحة للواجهات الخارجية الثلاث للفيلا.'),
 roomList:L('Room list','قائمة المساحات'),floorPlan:L('Floor plan','مخطط التنقل'),planDisclaimer:L('Illustrative navigation plan · not to scale.','مخطط تنقل توضيحي · ليس بمقياس رسم.'),
 studioOver:L('INTERACTIVE DESIGN STUDIO','استوديو التصميم التفاعلي'),studioTitle:L('Make it your own.','صمّمه على ذوقك.'),studioDesc:L('Explore different flooring, wall tones and furniture styles in one living room. See the combinations update as you choose, then save your favourite look to your personal board.','استكشف أرضيات وألوان جدران وأنماط أثاث مختلفة في غرفة معيشة واحدة. شاهد التغييرات مع اختياراتك واحفظ التصميم المفضل في لوحتك الشخصية.'),
 studioRoom:L('Living room','غرفة المعيشة'),studioPreview:L('Design preview','معاينة التصميم'),selectFinishes:L('Choose your finishes','اختر تشطيباتك'),reset:L('Reset','إعادة ضبط'),saveLook:L('Save this look','احفظ هذا التصميم'),savedLook:L('Look saved','تم حفظ التصميم'),viewBoard:L('View my design board ↗','عرض لوحة تصميماتي ↗'),studioDisclaimer:L('Visual design combinations are illustrative. Final materials, dimensions and colours depend on sample approval.','التصاميم المرئية توضيحية. تعتمد المواد والأبعاد والألوان النهائية على اعتماد العينات.'),
 boardOver:L('YOUR PERSONAL COLLECTION','مجموعتك الشخصية'),boardTitle:L('My design board.','لوحة تصميماتي.'),boardDesc:L('Save the spaces, materials and custom room looks you love. Keep your ideas together and share your selections with our team to start a conversation.','احفظ المساحات والخامات والتصاميم التي تحبها. اجمع أفكارك وشارك اختياراتك مع فريقنا لبدء النقاش.'),
 copyBoard:L('Copy selections','نسخ الاختيارات'),shareBoard:L('Share via WhatsApp ↗','المشاركة عبر واتساب ↗'),boardEmptyTitle:L('Start collecting inspiration.','ابدأ بجمع أفكارك.'),boardEmptyDesc:L('Use the save button in any project or material gallery, or save a customised room above.','استخدم زر الحفظ في معارض التصاميم والخامات أو احفظ غرفة مخصصة أعلاه.'),browseDesigns:L('Browse designs','استكشف التصاميم'),browseMaterials:L('Browse materials','استكشف الخامات'),boardPrivacy:L('Your selections are saved in this browser. Nothing is sent automatically.','تُحفظ اختياراتك في هذا المتصفح. لا يُرسل شيء تلقائياً.'),boardSession:L('Browser storage is unavailable. Selections will last for this session only.','التخزين غير متاح. تبقى الاختيارات لهذه الجلسة فقط.'),saveBoard:L('Save to board','حفظ في اللوحة'),savedBoard:L('Saved to board','تم الحفظ'),removeBoard:L('Remove','إزالة'),copiedBoard:L('Selections copied.','تم نسخ الاختيارات.'),copyUnavailable:L('Select and copy the text below.','حدد النص أدناه وانسخه.')
});

let planView='rooms',planLevel='outdoor',planScene=-1;
const floorLevels={outdoor:L('Exterior','الخارج'),ground:L('Ground','الأرضي'),upper:L('Upper','العلوي')};
const floorLayouts={
 outdoor:{areas:['front front front','side entry entry','side garden garden','pool pool pool'],rooms:[['front',0,L('Front view','الأمام')],['side',1,L('Side','الجانب')],['entry',3,L('Entrance','المدخل')],['garden',2,L('Rear garden','الحديقة الخلفية')],['pool',7,L('Pool & courtyard','المسبح والفناء')]]},
 ground:{areas:['entry entry entry','foyer foyer living','foyer foyer living','kitchen kitchen living','pool pool pool'],rooms:[['entry',3,L('Entrance','المدخل')],['foyer',4,L('Foyer & stairs','البهو والسلم')],['living',5,L('Living room','المعيشة')],['kitchen',6,L('Kitchen & dining','المطبخ والطعام')],['pool',7,L('Courtyard','الفناء')]]},
 upper:{areas:['bed bed bath','bed bed bath','bed bed bath','terrace terrace terrace','terrace terrace terrace'],rooms:[['bed',8,L('Bedroom','غرفة النوم')],['bath',9,L('Ensuite','الحمام')],['terrace',10,L('Roof terrace','تراس السطح')]]}
};
function levelForRoom(i){return i>=8?'upper':i>=4&&i<=6?'ground':'outdoor'}
function renderPlan(){
 const level=floorLayouts[planLevel];
 $('floorTabs').innerHTML=Object.entries(floorLevels).map(([id,name])=>`<button type="button" data-floor="${id}" aria-pressed="${planLevel===id}">${escape(t(name))}</button>`).join('');
 $('floorPlan').style.gridTemplateAreas=level.areas.map(x=>'"'+x+'"').join(' ');
 $('floorPlan').style.gridTemplateRows='repeat('+level.areas.length+', minmax(39px,1fr))';
 $('floorPlan').innerHTML=level.rooms.map(([area,i,label])=>`<button type="button" class="floor-room floor-${area}" style="grid-area:${area}" data-room="${i}" aria-pressed="${activeRoom===i}" title="${escape(t(tourScenes[i].name))}"><span class="floor-dot" aria-hidden="true"></span><span>${escape(t(label))}</span></button>`).join('');
 $('roomGrid').hidden=planView!=='rooms';$('floorPlanPanel').hidden=planView!=='plan';
 $('planSwitch').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.planView===planView)));
}
function renderTourExtras(){
 if(planScene!==activeRoom){planLevel=levelForRoom(activeRoom);planScene=activeRoom}
 const scene=tourScenes[activeRoom],hasNight=nightAvailable(scene),night=hasNight&&tourMode==='night';
 $('lightingToggle').setAttribute('aria-label',lang==='ar'?'إضاءة الجولة':'Tour lighting');
 $('lightingToggle').querySelectorAll('button').forEach(b=>{b.setAttribute('aria-pressed',String((b.dataset.light==='night')===night));b.disabled=b.dataset.light==='night'&&!hasNight});
 $('tourModeNote').textContent=tr(hasNight?'nightHint':'nightOnly');
 if(tourMode==='night')tourScenes.forEach((s,i)=>{if(s.night){const img=$('roomGrid').querySelector('[data-room="'+i+'"] img');if(img)img.src=assetUrl(s.night)}});
 tourPreview.alt=t(scene.name)+(night?' · '+tr('nightView'):'')+' · '+tr('conceptShort');
 renderPlan();
}
$('planSwitch').onclick=e=>{const button=e.target.closest('[data-plan-view]');if(button){planView=button.dataset.planView;renderPlan();}};
$('floorTabs').onclick=e=>{const button=e.target.closest('[data-floor]');if(button){planLevel=button.dataset.floor;renderPlan();$('floorTabs').querySelector('[data-floor="'+planLevel+'"]')?.focus()}};
$('floorPlan').onclick=e=>{const button=e.target.closest('[data-room]');if(button){const i=Number(button.dataset.room),previous=planLevel;selectRoom(i);if(floorLayouts[previous].rooms.some(r=>r[1]===i)){planLevel=previous;renderPlan()}$('floorPlan').querySelector('[data-room="'+i+'"]')?.focus()}};
$('lightingToggle').onclick=e=>{
 const button=e.target.closest('[data-light]');if(!button||button.disabled||tourMode===button.dataset.light)return;
 tourMode=button.dataset.light;
 const scene=tourScenes[activeRoom],src=tourAsset(scene);tourPreview.src=tourAsset(scene,true);tourPreview.hidden=false;renderTour();
 if(tourStarted&&viewer){const request=++sceneRequest;showTourStatus(tr('loadingRoom'));viewer.load(src,scene,true).then(success=>{if(request!==sceneRequest)return;tourPreview.hidden=success;showTourStatus(success?'':tr('panoFallback'))})}
};

// Each combination has its own coordinated room render.
const studioGroups=[
 {name:L('Flooring','الأرضيات'),choices:[{name:L('Ivory marble','رخام عاجي'),swatch:'material-1'},{name:L('Natural oak','بلوط طبيعي'),swatch:'material-3'}]},
 {name:L('Wall tone','لون الجدران'),choices:[{name:L('Warm ivory','عاجي دافئ'),colour:'#e6d8c0'},{name:L('Soft taupe','رمادي بني هادئ'),colour:'#99836d'}]},
 {name:L('Furniture','الأثاث'),choices:[{name:L('Ivory linen','كتان عاجي'),swatch:'material-6'},{name:L('Cognac leather','جلد بني كونياك'),colour:'#a76132'}]}
];
let studioLook=[0,0,0];
const lookKey=()=>studioLook.join('');
const lookItems=key=>String(key).split('').map((n,i)=>studioGroups[i]?.choices[Number(n)]?.name).filter(Boolean);
function lookName(key){return lookItems(key).map(t).join(' · ')}
function lookAsset(key){return assetUrl('studio-'+key)}
function renderStudio(){
 const key=lookKey(),src=lookAsset(key);if($('studioImage').getAttribute('src')!==src)$('studioImage').src=src;
 $('studioImage').alt=tr('studioRoom')+' — '+lookName(key);$('studioSummary').textContent=lookName(key);
 $('studioControls').innerHTML=studioGroups.map((group,i)=>`<fieldset class="studio-field"><legend>${escape(t(group.name))}</legend><div class="studio-choice-grid">${group.choices.map((choice,j)=>`<button type="button" class="studio-choice" data-group="${i}" data-choice="${j}" aria-pressed="${studioLook[i]===j}">${choice.swatch?`<img src="${assetUrl(choice.swatch)}" alt="" loading="lazy">`:`<span class="swatch-colour" style="--swatch:${choice.colour}" aria-hidden="true"></span>`}<span>${escape(t(choice.name))}</span></button>`).join('')}</div></fieldset>`).join('');
 updateLookSave();
}
$('studioControls').onclick=e=>{const b=e.target.closest('[data-group]');if(!b)return;const i=Number(b.dataset.group),j=Number(b.dataset.choice);if(!studioGroups[i]?.choices[j])return;studioLook[i]=j;renderStudio();$('studioControls').querySelector('[data-group="'+i+'"][data-choice="'+j+'"]')?.focus()};
$('resetStudio').onclick=()=>{studioLook=[0,0,0];renderStudio()};

// Save stable gallery and studio references, never personal information.
const catalogue=new Map();
for(const group of projects)for(const item of group.items)catalogue.set('item:'+item.src,{id:'item:'+item.src,src:item.src,name:item.name,category:group.title,kind:'design'});
for(const group of materials)for(const item of group.items)catalogue.set('item:'+item.src,{id:'item:'+item.src,src:item.src,name:item.name,category:group.title,kind:'material'});
for(let f=0;f<2;f++)for(let w=0;w<2;w++)for(let u=0;u<2;u++){const k=''+f+w+u;catalogue.set('look:'+k,{id:'look:'+k,src:lookAsset(k),look:k,category:copy.studioRoom,kind:'studio'})}
const storageKey='doublem.designboard.v1';let storageOK=true,savedIds=[];
try{const parsed=JSON.parse(localStorage.getItem(storageKey)||'[]');if(Array.isArray(parsed))savedIds=[...new Set(parsed)].filter(x=>typeof x==='string'&&catalogue.has(x));}catch{storageOK=false}
function saveEntries(){try{localStorage.setItem(storageKey,JSON.stringify(savedIds));storageOK=true}catch{storageOK=false}}
function itemName(item){return item.look?lookName(item.look):t(item.name)}
function updateGallerySave(){
 const item=currentItems()[state.active],button=$('gallerySave'),eligible=Boolean(item&&(state.project||state.material)&&catalogue.has('item:'+item.src));
 button.hidden=!eligible;if(!eligible)return;
 const saved=savedIds.includes('item:'+item.src);button.setAttribute('aria-pressed',String(saved));button.innerHTML=`<span aria-hidden="true">${saved?'♥':'♡'}</span> <span>${escape(tr(saved?'savedBoard':'saveBoard'))}</span>`;button.setAttribute('aria-label',tr(saved?'savedBoard':'saveBoard')+' — '+t(item.name));
}
function updateLookSave(){const b=$('saveLook'),saved=savedIds.includes('look:'+lookKey());b.setAttribute('aria-pressed',String(saved));b.innerHTML=`<span aria-hidden="true">${saved?'♥':'♡'}</span> <span>${escape(tr(saved?'savedLook':'saveLook'))}</span>`}
function summaryText(){
 const lead=lang==='ar'?'مرحباً دبل إم، هذه اختياراتي من لوحة التصميم:':'Hello Double M, here are the ideas I saved to my design board:';
 return [lead,'',...savedIds.map((id,i)=>{const item=catalogue.get(id);return (i+1)+'. '+t(item.category)+' — '+itemName(item)+'\n'+new URL(item.src,'https://kmhfz-dot.github.io/double-m-website/').href;}),'',lang==='ar'?'أرغب في مناقشة مشروعي معكم.':'I would like to discuss my project with your team.'].join('\n');
}
function renderBoard(){
 const entries=savedIds.map(id=>catalogue.get(id)).filter(Boolean),n=entries.length;
 $('boardCount').textContent=lang==='ar'?'العناصر المحفوظة: '+n:n+' saved '+(n===1?'item':'items');
 $('boardEmpty').hidden=n>0;$('boardGrid').hidden=n===0;
 $('boardGrid').innerHTML=entries.map(item=>`<article class="board-card"><div class="board-image"><img src="${item.src}" alt="${escape(itemName(item))}" loading="lazy"><button type="button" class="board-remove" data-remove="${escape(item.id)}" aria-label="${escape(tr('removeBoard')+' — '+itemName(item))}" title="${escape(tr('removeBoard'))}">×</button></div><div class="board-card-content"><span>${escape(t(item.category))}</span><h3>${escape(itemName(item))}</h3></div></article>`).join('');
 const share=$('shareBoard');share.classList.toggle('disabled-link',!n);share.setAttribute('aria-disabled',String(!n));if(n){share.href='https://wa.me/97477889531?text='+encodeURIComponent(summaryText());share.target='_blank';share.rel='noopener noreferrer'}else{share.removeAttribute('href');share.removeAttribute('target')}
 $('copyBoard').disabled=!n;$('boardNotice').textContent=tr(storageOK?'boardPrivacy':'boardSession');
 updateLookSave();if(gallery.open)updateGallerySave();
}
function toggleSaved(id){if(!catalogue.has(id))return;savedIds=savedIds.includes(id)?savedIds.filter(x=>x!==id):[...savedIds,id];saveEntries();renderBoard()}
$('gallerySave').onclick=()=>{const item=currentItems()[state.active];if(item)toggleSaved('item:'+item.src)};
$('galleryBoardLink').onclick=()=>gallery.close();
$('saveLook').onclick=()=>toggleSaved('look:'+lookKey());
$('boardGrid').onclick=e=>{const button=e.target.closest('[data-remove]');if(button){const id=button.dataset.remove;savedIds=savedIds.filter(x=>x!==id);saveEntries();renderBoard();$('boardGrid').querySelector('button')?.focus()}};
$('shareBoard').onclick=e=>{if(!savedIds.length)e.preventDefault()};
$('copyBoard').onclick=async()=>{
 if(!savedIds.length)return;const value=summaryText();
 try{await navigator.clipboard.writeText(value);$('boardNotice').textContent=tr('copiedBoard')}
 catch{const textarea=document.createElement('textarea');textarea.value=value;textarea.setAttribute('readonly','');textarea.className='board-copy-fallback';$('boardNotice').textContent=tr('copyUnavailable');$('boardNotice').append(textarea);textarea.select()}
};
$('language').addEventListener('click',()=>{renderStudio();renderBoard();renderTourExtras()});
renderLanguage();renderTourExtras();renderStudio();renderBoard();
