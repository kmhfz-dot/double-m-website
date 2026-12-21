/* Double M — project brief and private, browser-generated design proposal. */
(()=>{
'use strict';
const $=id=>document.getElementById(id),enAr=(en,ar)=>({en,ar}),T=x=>typeof x==='string'?x:(x?.[lang]||x?.en||''),B=(en,ar)=>lang==='ar'?ar:en;
const html=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const labels={"planner0": ["SMART PROJECT BRIEF", "موجز المشروع الذكي"], "planner1": ["Let's create your brief.", "لنضع موجز مشروعك."], "planner2": ["Tell us what matters to you. We'll organise your choices into a concise brief that you can take to a design consultation.", "أخبرنا بما يهمك. سننظم اختياراتك في موجز واضح يمكنك استخدامه في الاستشارة التصميمية."], "planner3": ["Project", "المشروع"], "planner4": ["Design", "التصميم"], "planner5": ["Scope", "النطاق"], "planner6": ["What are you planning?", "ما المشروع الذي تخطط له؟"], "planner7": ["Choose the kind of property and the support you're looking for.", "اختر نوع العقار والخدمة التي تبحث عنها."], "planner8": ["Project type", "نوع المشروع"], "planner9": ["Private villa", "فيلا خاصة"], "planner10": ["Custom home or residence", "منزل أو مسكن خاص"], "planner11": ["Apartment", "شقة"], "planner12": ["Interior or fit-out", "تصميم داخلي أو تشطيبات"], "planner13": ["Commercial space", "مساحة تجارية"], "planner14": ["Office, retail or hospitality", "مكتب أو متجر أو ضيافة"], "planner15": ["Other property", "عقار آخر"], "planner16": ["Tell us about your project", "أخبرنا عن مشروعك"], "planner17": ["Service required", "الخدمة المطلوبة"], "planner18": ["Full design & build", "تصميم وتنفيذ متكامل"], "planner19": ["Architecture and engineering", "عمارة وهندسة"], "planner20": ["Interior design", "تصميم داخلي"], "planner21": ["Exterior and landscape design", "تصميم خارجي وتنسيق حدائق"], "planner22": ["Renovation and fit-out", "تجديد وتشطيبات"], "planner23": ["Contracting and construction", "مقاولات وإنشاءات"], "planner24": ["Consultation only", "استشارة فقط"], "planner25": ["Project location", "موقع المشروع"], "planner26": ["How should it feel?", "ما الطابع الذي تفضّله؟"], "planner27": ["Define the aesthetic and the spaces you would like to include.", "حدد الأسلوب الجمالي والمساحات التي ترغب في تضمينها."], "planner28": ["Preferred design style", "الأسلوب التصميمي المفضل"], "planner29": ["Contemporary", "معاصر"], "planner30": ["Warm modern", "حديث دافئ"], "planner31": ["Resort inspired", "مستوحى من المنتجعات"], "planner32": ["Approximate area (m², optional)", "المساحة التقريبية (م²، اختياري)"], "planner33": ["Bedrooms (if applicable)", "غرف النوم (إن وجدت)"], "planner34": ["Not specified", "غير محدد"], "planner35": ["Spaces you need", "المساحات التي تحتاجها"], "planner36": ["Majlis", "مجلس"], "planner37": ["Family living", "معيشة عائلية"], "planner38": ["Swimming pool", "مسبح"], "planner39": ["Garden", "حديقة"], "planner40": ["Home office", "مكتب منزلي"], "planner41": ["Roof terrace", "تراس السطح"], "planner42": ["Guest suite", "جناح ضيوف"], "planner43": ["Outdoor lounge", "جلسة خارجية"], "planner44": ["Let's define your scope.", "لنحدد نطاق مشروعك."], "planner45": ["Your budget preference and timing help shape the initial consultation.", "تساعدنا الميزانية المفضلة والتوقيت في إعداد الاستشارة الأولية."], "planner46": ["Indicative budget (QAR)", "الميزانية المفضلة (ر.ق)"], "planner47": ["Not decided yet", "لم تحدد بعد"], "planner48": ["Under QAR 250,000", "أقل من 250,000 ر.ق"], "planner49": ["QAR 250,000 – 1M", "250,000 – مليون ر.ق"], "planner50": ["QAR 1M – 3M", "مليون – 3 ملايين ر.ق"], "planner51": ["QAR 3M+", "أكثر من 3 ملايين ر.ق"], "planner52": ["Preferred start", "موعد البدء المفضل"], "planner53": ["Flexible", "مرن"], "planner54": ["As soon as possible", "في أقرب وقت"], "planner55": ["Within 3 months", "خلال 3 أشهر"], "planner56": ["Within 6 months", "خلال 6 أشهر"], "planner57": ["Within 12 months", "خلال 12 شهراً"], "planner58": ["Anything else we should know?", "أي تفاصيل إضافية؟"], "planner59": ["The budget is your preference, not a construction quotation. Nothing is sent or submitted by this preview.", "الميزانية اختيارك وليست عرض سعر للبناء. لا تُرسل أي معلومات تلقائياً."], "planner60": ["Back", "رجوع"], "planner61": ["Step 1 of 3", "الخطوة 1 من 3"], "planner62": ["Continue", "متابعة"], "planner63": ["YOUR PROJECT SUMMARY", "ملخص مشروعك"], "planner64": ["Updates as you make your choices.", "يتحدث الملخص مع اختياراتك."], "planner65": ["PERSONALISED DESIGN PROPOSAL", "مقترح تصميم مخصص"], "planner66": ["Make your vision tangible.", "حوّل رؤيتك إلى تصور ملموس."], "planner67": ["Turn your project brief and selected inspiration into a branded, downloadable PDF to discuss with our team.", "حوّل موجز المشروع والإلهام المختار إلى ملف PDF مخصص بعلامة دبل إم لمناقشته مع فريقنا."], "planner68": ["Choose your references", "اختر مراجع التصميم"], "planner69": ["Include the design images and materials you love.", "أضف صور التصاميم والخامات التي تفضّلها."], "planner70": ["Generate PDF ↓", "إنشاء ملف PDF ↓"], "planner71": ["Edit brief", "تعديل الموجز"], "planner72": ["Your brief and references stay in this preview. No information is sent.", "تبقى اختياراتك في هذا المتصفح. لا تُرسل أي معلومات تلقائياً."], "planner73": ["DESIGN CONCEPT", "تصور تصميمي"], "planner74": ["PROJECT BRIEF & DESIGN DIRECTION", "موجز المشروع والتوجه التصميمي"], "planner75": ["Selected inspiration", "الإلهام المختار"], "planner76": ["Illustrative design proposal for discussion only. Not a quotation, construction drawing or confirmation of scope.", "مقترح تصميم توضيحي للمناقشة فقط. ليس عرض سعر أو مخططاً تنفيذياً أو تأكيداً للنطاق."], "planner77": ["Doha, Qatar · mahfz@hotmail.com · +974 7788 9531", "الدوحة، قطر · mahfz@hotmail.com · +974 7788 9531"], "planner78": ["Choose from your saved design board or the suggested references below.", "اختر من لوحة تصميماتك المحفوظة أو المراجع المقترحة أدناه."], "planner79": ["Suggested references", "المراجع المقترحة"], "planner80": ["Use brief in consultation", "استخدم الموجز في الاستشارة"], "planner81": ["Create design proposal", "إنشاء مقترح تصميم"]};
const lookup=Object.fromEntries(Object.values(labels).map(x=>[x[0],x[1]]));
const translate=x=>lang==='ar'?(lookup[x]||x):x;
const form=$('briefForm'),limit=18;
const suggestions=[
 {id:'suggested:villa',name:enAr('Contemporary villa','فيلا معاصرة'),category:enAr('Architecture','عمارة'),kind:'design',src:'images/tour-villa-cover.webp'},
 {id:'suggested:living',name:enAr('Warm modern living','معيشة حديثة دافئة'),category:enAr('Interior','تصميم داخلي'),kind:'design',src:'images/studio-000.webp'},
 {id:'suggested:rear',name:enAr('Courtyard & pool','الفناء والمسبح'),category:enAr('Landscape','حدائق'),kind:'design',src:'images/tour-rear-exterior.webp'},
 {id:'item:images/material-2.webp',name:enAr('Natural travertine','ترافرتين طبيعي'),category:enAr('Façade finish','تشطيب واجهة'),kind:'material',src:'images/material-2.webp'},
 {id:'item:images/material-3.webp',name:enAr('Natural oak','بلوط طبيعي'),category:enAr('Interior finish','تشطيب داخلي'),kind:'material',src:'images/material-3.webp'},
 {id:'item:images/material-4.webp',name:enAr('Brushed bronze','برونز مصقول'),category:enAr('Metalwork','الأعمال المعدنية'),kind:'material',src:'images/material-4.webp'}
];
let step=0,selected=new Set(),knownBoard=new Set(),boardRefs=[],allRefs=[],lastInsertedBrief='',boardStamp='';
function readBoard(){
 try{return savedIds.map(id=>catalogue.get(id)).filter(Boolean).map(item=>({id:item.id,src:item.src,kind:item.kind,name:item.look?enAr(lookNameIn(item.look,'en'),lookNameIn(item.look,'ar')):item.name,category:item.category}))}catch{return []}
}
function lookNameIn(key,language){return lookItems(key).map(x=>x?.[language]||x?.en||'').filter(Boolean).join(' · ')}
function updateBoard(force=false){
 const fromBoard=readBoard();const stamp=fromBoard.map(x=>x.id).join('|')+'|'+lang;if(!force&&stamp===boardStamp)return;
 const next=new Set(fromBoard.map(x=>x.id));for(const id of knownBoard)if(!next.has(id)&&!suggestions.some(x=>x.id===id))selected.delete(id);
 for(const x of fromBoard)if(!knownBoard.has(x.id)&&selected.size<limit)selected.add(x.id);
 knownBoard=next;boardRefs=fromBoard;const previous=allRefs;allRefs=[...boardRefs,...suggestions.filter(x=>!boardRefs.some(b=>b.src===x.src))];for(const id of [...selected])if(!allRefs.some(x=>x.id===id)){const old=previous.find(x=>x.id===id);selected.delete(id);const replacement=old&&allRefs.find(x=>x.src===old.src);if(replacement&&selected.size<limit)selected.add(replacement.id)}boardStamp=stamp;renderRefs();renderBrief();
}
function current(){
 const f=new FormData(form),val=k=>String(f.get(k)||'').trim(),type=val('type')||'Private villa',area=val('area');
 return {type,service:val('service'),location:val('location'),style:val('style'),area:area&&Number(area)>0?Number(area):null,bedrooms:['Private villa','Apartment'].includes(type)?val('bedrooms'):'',spaces:f.getAll('space'),budget:val('budget'),timing:val('timing'),notes:val('notes')}
}
function display(b){
 return {type:translate(b.type),service:translate(b.service),location:b.location||B('To be confirmed','يحدد لاحقاً'),style:translate(b.style),area:b.area?b.area.toLocaleString(lang==='ar'?'ar-QA':'en-GB')+B(' m²',' م²'):B('To be confirmed','يحدد لاحقاً'),bedrooms:b.bedrooms||B('Not specified','غير محدد'),budget:translate(b.budget),timing:translate(b.timing),spaces:b.spaces.map(translate).join(B(', ','، '))||B('Not selected','غير محدد'),notes:b.notes};
}
function dataRows(b,d){
 return [[B('Location','الموقع'),d.location],[B('Design style','الأسلوب التصميمي'),d.style],[B('Approximate area','المساحة التقريبية'),d.area],...(['Private villa','Apartment'].includes(b.type)?[[B('Bedrooms','غرف النوم'),d.bedrooms]]:[]),[B('Budget preference','الميزانية المفضلة'),d.budget],[B('Preferred start','موعد البدء'),d.timing],[B('Key spaces','المساحات المطلوبة'),d.spaces]]
}
const chosen=()=>allRefs.filter(x=>selected.has(x.id));
const hero=()=>chosen().find(x=>x.kind==='design'||x.kind==='studio')?.src||suggestions[0].src;
function renderBrief(){
 const b=current(),d=display(b);$('bedroomField').hidden=!['Private villa','Apartment'].includes(b.type);$('summaryTitle').textContent=d.type;$('summaryService').textContent=d.service;
 $('briefSummary').innerHTML=dataRows(b,d).map(([k,v])=>'<div><dt>'+html(k)+'</dt><dd>'+html(v)+'</dd></div>').join('');
 $('proposalTitle').textContent=d.type;$('proposalService').textContent=d.service+' · '+d.location;
 const rows=dataRows(b,d).slice(1);if(d.notes)rows.push([B('Project notes','ملاحظات المشروع'),d.notes]);
 $('proposalData').innerHTML=rows.map(([k,v],i)=>'<div class="'+(i>=rows.length-(d.notes?2:1)?'wide':'')+'"><span>'+html(k)+'</span><strong>'+html(v)+'</strong></div>').join('');
 const im=$('proposalHero'),src=hero();if(im.getAttribute('src')!==src)im.src=src;
 $('proposalThumbs').innerHTML=chosen().map(x=>'<figure><img src="'+html(x.src)+'" alt="" loading="lazy"><figcaption>'+html(T(x.name))+'</figcaption></figure>').join('')||'<div class="planner-empty-reference">'+B('Select references to add them to your proposal.','اختر المراجع لإضافتها إلى المقترح.')+'</div>';
 const n=selected.size;$('proposalSelectionCount').textContent=B(n+' of '+limit+' references selected',n+' من '+limit+' مرجعاً مختاراً')+(boardRefs.length>limit?B(' · Choose the ones you want to include.',' · اختر المراجع التي ترغب في تضمينها.'):'' );
}
function renderStep(){document.querySelectorAll('#brief [data-panel]').forEach((n,i)=>n.hidden=i!==step);document.querySelectorAll('#brief [data-step]').forEach((n,i)=>{if(i===step)n.setAttribute('aria-current','step');else n.removeAttribute('aria-current')});$('briefBack').disabled=step===0;$('briefNext').textContent=step===2?B('Review my proposal','راجع مقترح التصميم'):B('Continue','متابعة');$('briefProgress').textContent=B('Step '+(step+1)+' of 3','الخطوة '+(step+1)+' من 3')}
function validateArea(){if($('area').value&&!$('area').checkValidity()){step=1;renderStep();$('brief').scrollIntoView({behavior:'smooth'});$('area').reportValidity();return false}return true}
$('briefSteps').addEventListener('click',e=>{const b=e.target.closest('[data-step]');if(b){if(step===1&&!validateArea())return;step=Number(b.dataset.step);renderStep()}});
$('briefBack').onclick=()=>{step=Math.max(0,step-1);renderStep()};
$('briefNext').onclick=()=>{if(step<2){if(step===1&&!validateArea())return;step++;renderStep()}else{if(!validateArea())return;renderBrief();$('proposal').scrollIntoView({behavior:'smooth'});$('downloadProposal').focus({preventScroll:true})}};
form.addEventListener('input',renderBrief);form.addEventListener('change',renderBrief);form.addEventListener('submit',e=>e.preventDefault());
$('editBrief').onclick=()=>{$('brief').scrollIntoView({behavior:'smooth'});step=0;renderStep()};
function refCard(x){return '<button type="button" class="reference-card" data-ref="'+html(x.id)+'" aria-pressed="'+selected.has(x.id)+'"><img src="'+html(x.src)+'" alt="" loading="lazy" decoding="async"><strong>'+html(T(x.name))+'</strong><small>'+html(T(x.category))+'</small></button>'}
function renderRefs(){
 $('proposalBoardRefs').innerHTML=boardRefs.length?'<h4 class="planner-ref-heading">'+B('From your design board','من لوحة تصميماتك')+'</h4><div class="planner-board-list">'+boardRefs.map(refCard).join('')+'</div>':'<p class="fine">'+B('Save designs or materials to ','احفظ التصاميم أو المواد في ')+'<a class="text-link" href="#board">'+B('your design board','لوحة تصميماتك')+'</a>'+B(' to include them here.',' لتضمينها هنا.')+'</p>';
 $('proposalRefs').innerHTML=suggestions.filter(x=>!boardRefs.some(b=>b.src===x.src)).map(refCard).join('')||'<p class="fine">'+B('All suggested finishes are in your board.','جميع التشطيبات المقترحة في لوحتك.')+'</p>';
}
function chooseReference(e){const b=e.target.closest('[data-ref]');if(!b)return;const id=b.dataset.ref;if(!allRefs.some(x=>x.id===id))return;if(selected.has(id))selected.delete(id);else if(selected.size>=limit){$('pdfStatus').textContent=B('Choose up to '+limit+' references. Deselect one before adding another.','اختر حتى '+limit+' مرجعاً. ألغِ اختيار أحدها لإضافة آخر.');return}else selected.add(id);b.setAttribute('aria-pressed',String(selected.has(id)));renderBrief();$('pdfStatus').textContent=B('Your brief and selections stay in this browser. Nothing is sent automatically.','تبقى الاختيارات في المتصفح. لا تُرسل أي معلومات تلقائياً.')}
$('proposalRefs').onclick=chooseReference;$('proposalBoardRefs').onclick=chooseReference;
new MutationObserver(()=>updateBoard()).observe($('boardGrid'),{childList:true,subtree:true});
$('useBrief').onclick=()=>{
 if(!validateArea())return;const b=current(),d=display(b),contact=$('inquiryForm'),textarea=contact.elements.namedItem('brief');
 const description=[B('Project brief','موجز المشروع')+' — '+d.type,d.service,...dataRows(b,d).map(([k,v])=>k+': '+v),...(d.notes?[B('Notes','ملاحظات')+': '+d.notes]:[]),...(chosen().length?[B('Design references','مراجع التصميم')+': '+chosen().map(x=>T(x.name)).join(B(', ','، '))]:[])].join('\n');
 if(!textarea.value.trim()||textarea.value===lastInsertedBrief)textarea.value=description;else if(!textarea.value.includes(description))textarea.value+=(textarea.value.endsWith('\n')?'':'\n\n')+description;
 lastInsertedBrief=description;
 const locationField=contact.elements.namedItem('location');if(!locationField.value&&b.location)locationField.value=b.location;
 const choose=(id,v)=>{const s=$(id);if(!s.value&&[...s.options].some(o=>o.value===v))s.value=v};
 choose('typeSelect',({'Private villa':'Villa','Apartment':'Apartment','Other property':'Other'})[b.type]);
 choose('serviceSelect',({'Full design & build':'Full Design & Build','Architecture and engineering':'Engineering & Coordination','Interior design':'Interior Design','Exterior and landscape design':'Exterior & Façade Design','Renovation and fit-out':'Fit-Out & Renovation','Contracting and construction':'General Contracting','Consultation only':'Project Management & Consultation'})[b.service]);
 choose('budgetSelect',b.budget);choose('timelineSelect',b.timing);
 $('contact').scrollIntoView({behavior:'smooth'});contact.elements.namedItem('name').focus({preventScroll:true});
};
// Preserve canonical values when switching bilingual labels.
function language(){
 document.querySelectorAll('[data-planner-key]').forEach(e=>{const a=labels[e.dataset.plannerKey];if(a)e.textContent=a[lang==='ar'?1:0]});
 const pl={location:B('e.g. Lusail, Qatar','مثال: لوسيل، قطر'),area:B('e.g. 450','مثال: 450'),notes:B('Describe your family needs, requirements or ideas…','صف احتياجات الأسرة أو متطلباتك أو أفكارك…')};
 document.querySelectorAll('[data-planner-placeholder]').forEach(e=>e.placeholder=pl[e.dataset.plannerPlaceholder]||'');
 $('briefSteps').setAttribute('aria-label',B('Project brief steps','خطوات موجز المشروع'));
 $('pdfStatus').textContent=B('Your brief and selections stay in this browser. Nothing is sent automatically.','تبقى اختياراتك في هذا المتصفح. لا تُرسل أي معلومات تلقائياً.');
 updateBoard(true);renderStep();renderBrief();
}
$('language').addEventListener('click',language);

// A4 PDF with browser-shaped text and local images; no third-party libraries or submit endpoint.
const enc=new TextEncoder(),bytes=s=>enc.encode(s);
function buildPDF(jpegs,W,H){
 const n=jpegs.length,objects=[null];objects[1]=bytes('<< /Type /Catalog /Pages 2 0 R >>');
 objects[2]=bytes('<< /Type /Pages /Count '+n+' /Kids ['+jpegs.map((_,i)=>(3+i*3)+' 0 R').join(' ')+'] >>');
 for(let i=0;i<n;i++){const page=3+i*3,content=page+1,img=page+2,draw=bytes('q\n595.28 0 0 841.89 0 0 cm\n/Im0 Do\nQ\n');objects[page]=bytes('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 '+img+' 0 R >> >> /Contents '+content+' 0 R >>');objects[content]=[bytes('<< /Length '+draw.length+' >>\nstream\n'),draw,bytes('endstream')];objects[img]=[bytes('<< /Type /XObject /Subtype /Image /Width '+W+' /Height '+H+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpegs[i].length+' >>\nstream\n'),jpegs[i],bytes('\nendstream')]}
 let parts=[],offset=0,offs=[0];const push=p=>{parts.push(p);offset+=p.length};push(bytes('%PDF-1.4\n%Double M\n'));
 for(let i=1;i<objects.length;i++){offs[i]=offset;push(bytes(i+' 0 obj\n'));for(const p of (Array.isArray(objects[i])?objects[i]:[objects[i]]))push(p);push(bytes('\nendobj\n'))}
 const xref=offset;push(bytes('xref\n0 '+objects.length+'\n0000000000 65535 f \n'+offs.slice(1).map(v=>String(v).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Size '+objects.length+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n'));
 return new Blob(parts,{type:'application/pdf'})
}
const W=1240,H=1754;
function loadImage(src){return new Promise((res,rej)=>{const im=new Image();im.onload=()=>res(im);im.onerror=()=>rej(Error('Image could not load: '+src));im.src=src})}
function cover(c,im,x,y,w,h){const f=Math.max(w/im.naturalWidth,h/im.naturalHeight),sw=w/f,sh=h/f;c.drawImage(im,(im.naturalWidth-sw)/2,(im.naturalHeight-sh)/2,sw,sh,x,y,w,h)}
function text(c,value,x,y,max,size=27,colour='#242a24',weight=400,leading=1.35,limit=6,family='DM Sans',direction=lang==='ar'?'rtl':'ltr'){
 c.fillStyle=colour;c.font=weight+' '+size+'px "'+family+'", Arial, sans-serif';c.textBaseline='top';c.direction=direction;c.textAlign=direction==='rtl'?'right':'left';
 let lines=[],line='';const words=String(value??'').split(/\s+/);
 for(let word of words){if(c.measureText(word).width>max){const chunks=[];let part='';for(const letter of word){if(c.measureText(part+letter).width>max&&part){chunks.push(part);part=''}part+=letter}if(part)chunks.push(part);if(line){lines.push(line);line=''}lines.push(...chunks.slice(0,-1));word=chunks.at(-1)||''}const next=line?line+' '+word:word;if(c.measureText(next).width>max&&line){lines.push(line);line=word}else line=next}
 if(line)lines.push(line);if(lines.length>limit){lines=lines.slice(0,limit);let last=lines[limit-1];while(c.measureText(last+'…').width>max&&last)last=last.slice(0,-1);lines[limit-1]=last+'…'}
 lines.forEach((v,i)=>c.fillText(v,direction==='rtl'?x+max:x,y+i*size*leading));return y+lines.length*size*leading;
}
function paper(number,total){const page=document.createElement('canvas');page.width=W;page.height=H;const c=page.getContext('2d');c.fillStyle='#fffdfa';c.fillRect(0,0,W,H);c.fillStyle='#263028';c.fillRect(0,0,W,126);
 text(c,'DOUBLE M',58,28,1120,45,'#fffdfa',700,1.15,1,'DM Sans','ltr');
 text(c,'ENGINEERING  ·  CONTRACTING  ·  DESIGN',60,82,1120,17,'#e0cba1',400,1.2,1,'DM Sans','ltr');c.fillStyle='#c2a16b';c.fillRect(60,1663,1120,2);
 text(c,'DOUBLE M  |  DOHA, QATAR',60,1680,760,19,'#424b3d',700,1.1,1,'DM Sans','ltr');text(c,'mahfz@hotmail.com  ·  +974 7788 9531',60,1711,900,18,'#696d61',400,1.1,1,'DM Sans','ltr');text(c,number+' / '+total,1090,1690,90,18,'#696d61',700,1.1,1,'DM Sans','ltr');return {page,c}}
const jpeg=page=>new Promise((res,rej)=>page.toBlob(async b=>b?res(new Uint8Array(await b.arrayBuffer())):rej(Error('Could not render PDF page')),'image/jpeg',.94));
async function makeProposal(){
 const b=current(),d=display(b),picks=chosen(),total=1+Math.max(1,Math.ceil(picks.length/6));await document.fonts?.ready;
 const photo=await loadImage(hero()),p=paper(1,total),c=p.c;
 cover(c,photo,0,126,W,458);
 text(c,B('PROJECT BRIEF & DESIGN DIRECTION','موجز المشروع والتوجه التصميمي'),60,624,1120,20,'#8d754a',700,1.2,1);
 let y=text(c,d.type,60,660,1120,69,'#242a24',400,1.05,2,lang==='ar'?'Arial':'Georgia')+12;y=text(c,d.service+'  ·  '+d.location,60,y,1120,28,'#666f61',400,1.25,2)+30;
 c.fillStyle='#d8ceba';c.fillRect(60,y,1120,2);y+=22;const rows=dataRows(b,d).slice(1);
 for(let i=0;i<rows.length;i+=2){let maxY=y;for(let j=i;j<Math.min(i+2,rows.length);j++){const col=lang==='ar'?1-j%2:j%2,x=60+col*575;
 let yy=text(c,rows[j][0].toUpperCase(),x,y,540,20,'#8d754a',700,1.3,1)+4;yy=text(c,rows[j][1],x,yy,540,28,'#242a24',700,1.2,3);maxY=Math.max(maxY,yy)}y=maxY+20}
 if(d.notes){let ny=y+5;const contentEnd=Math.min(1540,ny+260);if(contentEnd>ny+45){c.fillStyle='#f0ede5';c.fillRect(60,ny,1120,contentEnd-ny);text(c,B('PROJECT NOTES','ملاحظات المشروع'),78,ny+12,1084,20,'#8d754a',700,1.2,1);text(c,d.notes,78,ny+42,1084,22,'#424b3d',400,1.28,Math.max(1,Math.floor((contentEnd-ny-46)/28)))}}
 text(c,B('Design direction for discussion only. Budget preference is supplied by the visitor, not an estimate or quotation. Dimensions and final scope require consultation and professional review.','تصور تصميمي للمناقشة فقط. الميزانية المفضلة اختيار الزائر وليست تقديراً أو عرض سعر. تتطلب الأبعاد والنطاق النهائي استشارة ومراجعة مهنية.'),60,1571,1120,19,'#73776c',400,1.35,3);
 const pages=[await jpeg(p.page)];p.page.width=1;p.page.height=1;
 for(let offset=0;offset<Math.max(1,picks.length);offset+=6){const slice=picks.slice(offset,offset+6),p2=paper(pages.length+1,total),c2=p2.c;const images=await Promise.all(slice.map(x=>loadImage(x.src)));
 text(c2,B('DESIGN REFERENCES','مراجع التصميم'),60,177,1120,20,'#8d754a',700,1.2,1);text(c2,B('Your selected inspiration.','الإلهام الذي اخترته.'),60,218,1120,54,'#242a24',400,1.1,2,lang==='ar'?'Arial':'Georgia');
 text(c2,B('Illustrative imagery and suggested finishes selected for your project.','صور توضيحية وتشطيبات مقترحة اخترتها لمشروعك.'),60,296,1120,24,'#666f61',400,1.3,2);
 if(!slice.length)text(c2,B('No references selected. Discuss the material direction during your consultation.','لم تُحدد مراجع. ناقش توجه الخامات خلال الاستشارة.'),60,405,1120,28,'#6f7368',400,1.4,3);
 for(let i=0;i<slice.length;i++){const col=lang==='ar'?1-i%2:i%2,x=60+col*575,cy=360+Math.floor(i/2)*410;c2.fillStyle='#f1eee6';c2.fillRect(x,cy,545,376);cover(c2,images[i],x,cy,545,275);text(c2,T(slice[i].category).toUpperCase(),x+13,cy+287,519,18,'#8d754a',700,1.15,1);text(c2,T(slice[i].name),x+13,cy+315,519,24,'#242a24',700,1.15,2)}
 text(c2,B('Illustrative selections, subject to material sample approval, availability and final design coordination.','اختيارات توضيحية تخضع لاعتماد عينات المواد وتوفرها والتنسيق التصميمي النهائي.'),60,1584,1120,19,'#73776c',400,1.35,2);
 pages.push(await jpeg(p2.page));p2.page.width=1;p2.page.height=1;}
 return buildPDF(pages,W,H)
}
$('downloadProposal').onclick=async()=>{if(!validateArea())return;const button=$('downloadProposal');button.disabled=true;$('pdfStatus').textContent=B('Preparing your branded PDF…','جارٍ إعداد ملف PDF…');try{const file=await makeProposal(),url=URL.createObjectURL(file),a=document.createElement('a');a.href=url;a.download='Double-M-Design-Proposal.pdf';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);$('pdfStatus').textContent=B('Your design proposal is ready. Check your downloads.','مقترح تصميمك جاهز. تحقق من التنزيلات.')}catch(e){console.warn('Proposal PDF:',e);$('pdfStatus').textContent=B('Could not generate the PDF. Check your connection and try again.','تعذر إنشاء ملف PDF. تحقق من الاتصال وحاول مجدداً.')}finally{button.disabled=false}};
language();
})();
