'use strict';
const L=(en,ar)=>({en,ar});
const copy={
skip:L('Skip to content','انتقل إلى المحتوى'),brandline:L('ENGINEERING • CONTRACTING • DESIGN','الهندسة • المقاولات • التصميم'),menu:L('Menu','القائمة'),navAbout:L('About','من نحن'),navServices:L('Services','الخدمات'),navProjects:L('Projects','المشاريع'),navMaterials:L('Materials','المواد'),navTour:L('360° Tour','جولة 360°'),navContact:L('Contact','تواصل معنا'),quote:L('Get a quote','اطلب عرض سعر'),
heroOver:L('ENGINEERING & DESIGN · QATAR','الهندسة والتصميم · قطر'),heroTitle:L('Spaces designed.<br>Projects delivered.','نصمّم المساحات.<br>وننفّذ المشاريع.'),heroDesc:L('Integrated engineering, contracting and design. From the first idea to the final detail, one team brings your vision to life.','هندسة ومقاولات وتصميم في منظومة واحدة. من الفكرة الأولى إلى أدق التفاصيل، فريق واحد يعمل على تحقيق رؤيتك.'),start:L('Start your project ↗','ابدأ مشروعك ↗'),explore:L('Explore our concepts','استكشف تصاميمنا التصورية'),conceptLabel:L('Architectural design concept','تصور معماري'),conceptShort:L('Design concept','تصور تصميمي'),
aboutOver:L('ABOUT DOUBLE M','عن دبل إم'),aboutTitle:L('One vision.<br>Every stage.','رؤية واحدة.<br>في كل مرحلة.'),aboutBody:L('We bring technical expertise, thoughtful design and coordinated construction together to simplify the journey from concept to handover. Our approach keeps design intent, materials and project execution connected.','نجمع الخبرة الفنية والتصميم المدروس والتنسيق الإنشائي لتسهيل رحلة المشروع من الفكرة حتى التسليم. نربط بين رؤية التصميم والمواد والتنفيذ في جميع المراحل.'),benefit1:L('Clarity','الوضوح'),benefit1d:L('Clear scope and communication.','نطاق واضح وتواصل فعّال.'),benefit2:L('Control','التنسيق'),benefit2d:L('Coordinated planning and delivery.','تخطيط وتنفيذ بالتنسيق المتكامل.'),benefit3:L('Craft','الإتقان'),benefit3d:L('Care in every material and detail.','عناية بكل مادة وتفصيل.'),profile:L('View company profile PDF ↗','عرض الملف التعريفي PDF ↗'),
servicesOver:L('OUR CAPABILITIES','قدراتنا'),servicesTitle:L('Expertise, connected.','خبرات متكاملة.'),servicesDesc:L('From engineering and design to construction and finishing, explore the services that support each phase of your project.','من الهندسة والتصميم إلى البناء والتشطيبات، استكشف خدماتنا التي تدعم كل مرحلة من مشروعك.'),viewService:L('Explore service ↗','استكشف الخدمة ↗'),
projectsOver:L('DESIGN INSPIRATION','إلهام التصميم'),projectsTitle:L('Spaces to imagine.','مساحات تلهم الخيال.'),projectsDesc:L('Discover 42 design references across six collections, from homes and villas to hotels, offices, gardens and interiors. Select a collection to explore seven distinct ideas. These illustrative design studies are not photographs of completed Double M projects.','اكتشف 42 مرجعاً تصميمياً ضمن ست مجموعات، من المنازل والفلل إلى الفنادق والمكاتب والحدائق والتصاميم الداخلية. اختر مجموعة لاستكشاف سبع أفكار مختلفة. هذه دراسات تصميم توضيحية وليست صوراً لمشاريع نفذتها دبل إم.'),allProjects:L('Browse all concept studies ↗','استعرض جميع التصورات ↗'),projectGallery:L('Architecture & interior concepts','تصورات معمارية وداخلية'),all:L('All','الكل'),
processOver:L('OUR APPROACH','منهجيتنا'),processTitle:L('From idea to handover.','من الفكرة إلى التسليم.'),processDesc:L('A clear process helps align expectations, design decisions and execution.','منهجية واضحة توحّد التوقعات وقرارات التصميم والتنفيذ.'),
materialsOver:L('MATERIALS & FINISHES','المواد والتشطيبات'),materialsTitle:L('Considered in every detail.','عناية بكل تفصيل.'),materialsDesc:L('Browse 80 visual finish references across eight categories. Select a category to compare 10 options. Final selections depend on sample approval and availability.','تصفح 80 نموذجاً بصرياً للتشطيبات ضمن ثماني فئات. اختر فئة لمقارنة 10 خيارات. يعتمد الاختيار النهائي على اعتماد العينات وتوافرها.'),
transformOver:L('TRANSFORMATION','التحوّل'),transformTitle:L('Imagine the potential.','تخيّل الإمكانات.'),transformDesc:L('Explore an illustrative renovation concept. Drag the control to compare the unfinished room and the envisioned finish.','استكشف تصوراً توضيحياً للتجديد. حرّك المؤشر للمقارنة بين الغرفة قبل التشطيب وبعده.'),transformNote:L('Illustrative comparison, not a documented project.','مقارنة توضيحية، وليست مشروعاً موثقاً.'),before:L('Before','قبل'),after:L('After','بعد'),
tourOver:L('VIRTUAL HOUSE TOUR','جولة افتراضية للمنزل'),tourTitle:L('Discover the whole home.','اكتشف المنزل بأكمله.'),tourDesc:L('See the villa from the front, side and rear, then explore eleven linked interior and exterior spaces in 360°.','شاهد الفيلا من الأمام والجانب والخلف، ثم استكشف إحدى عشرة مساحة داخلية وخارجية مترابطة بزاوية 360°.'),launch:L('Start house tour ↗','ابدأ جولة المنزل ↗'),roomSelection:L('Explore the house','استكشف المنزل'),connectedRooms:L('Continue to','انتقل إلى'),tourNote:L('Illustrative design walkthrough with linked concept panoramas, not an actual property scan or continuous floor plan.','جولة تصميم توضيحية بصور بانورامية مترابطة، وليست مسحاً لعقار فعلي أو مخططاً متصلاً.'),loadingRoom:L('Loading space…','جارٍ تحميل المساحة…'),interiorTour:L('Interior concept','تصور داخلي'),exteriorTour:L('Exterior concept','تصور خارجي'),
contactOver:L("LET'S BUILD SOMETHING",'لنبنِ معاً'),contactTitle:L('Your project starts here.','مشروعك يبدأ هنا.'),contactDesc:L('Tell us what you have in mind. We’ll discuss your requirements, scope and next steps.','أخبرنا بما تطمح إليه، لنناقش متطلباتك ونطاق المشروع والخطوات التالية.'),location:L('Location','الموقع'),doha:L('Doha, Qatar','الدوحة، قطر'),email:L('Email','البريد الإلكتروني'),phone:L('Phone / WhatsApp','الهاتف / واتساب'),chat:L('Chat on WhatsApp ↗','تواصل عبر واتساب ↗'),
inquiryTitle:L('Request a consultation','اطلب استشارة'),fullName:L('Full name *','الاسم الكامل *'),number:L('Phone number *','رقم الهاتف *'),emailAddr:L('Email address','البريد الإلكتروني'),projectLocation:L('Project location','موقع المشروع'),serviceRequired:L('Service required *','الخدمة المطلوبة *'),projectType:L('Project type *','نوع المشروع *'),budget:L('Estimated budget','الميزانية التقريبية'),timeline:L('Preferred timeline','المدة المطلوبة'),brief:L('Project brief *','نبذة عن المشروع *'),sendWhatsApp:L('Continue to WhatsApp ↗','المتابعة إلى واتساب ↗'),sendEmail:L('Open email draft','فتح رسالة بريد إلكتروني'),formNote:L('Your details will be included in a draft message in WhatsApp or your email app. Review and send it there. Nothing is submitted automatically.','ستُدرج تفاصيلك في مسودة رسالة على واتساب أو تطبيق البريد الإلكتروني. راجعها وأرسلها من هناك. لا يتم إرسال أي شيء تلقائياً.'),footer:L('© 2026 Double M. All rights reserved.','© 2026 دبل إم. جميع الحقوق محفوظة.'),top:L('Back to top ↑','العودة إلى الأعلى ↑'),discuss:L('Discuss your project ↗','ناقش مشروعك ↗'),choose:L('Select an option','اختر خياراً'),optional:L('Not specified','غير محدد'),formOpened:L('Review and send your prepared message in the selected app.','راجع الرسالة المعدّة وأرسلها من التطبيق الذي اخترته.'),panoFallback:L('Interactive view unavailable. Showing the panorama preview.','العرض التفاعلي غير متاح. يتم عرض الصورة البانورامية.')
};
const assetUrl=name=>'images/'+name+'.webp';
const img=(name,title,ar,tag)=>({src:assetUrl(name),name:L(title,ar),tag});
const services=[
{title:L('Engineering & Coordination','الهندسة والتنسيق'),desc:L('Technical planning, design coordination and multidisciplinary review.','التخطيط الفني وتنسيق التصميم والمراجعة متعددة التخصصات.'),cover:'service-1',items:[img('service-1','Engineering coordination','التنسيق الهندسي'),img('detail-1','Drawing review','مراجعة المخططات'),img('detail-2','Site surveying','المسح الموقعي')]},
{title:L('General Contracting','المقاولات العامة'),desc:L('Construction, site supervision and coordinated project execution.','البناء والإشراف الموقعي وتنسيق تنفيذ المشروع.'),cover:'service-2',items:[img('service-2','Structural construction','البناء الإنشائي'),img('detail-3','Concrete formwork','قوالب وشدات الخرسانة'),img('detail-4','Masonry works','أعمال البناء')]},
{title:L('Interior Design','التصميم الداخلي'),desc:L('Space planning, lighting, finishes and tailored interiors.','تخطيط المساحات والإضاءة والتشطيبات والتصاميم الداخلية المخصصة.'),cover:'service-3',items:[img('service-3','Contemporary majlis','مجلس معاصر'),img('detail-5','Bedroom concept','تصور غرفة نوم'),img('detail-6','Kitchen concept','تصور مطبخ')]},
{title:L('Exterior & Façade Design','التصميم الخارجي والواجهات'),desc:L('Architectural identity, façades, entrances and outdoor living.','الهوية المعمارية والواجهات والمداخل ومساحات المعيشة الخارجية.'),cover:'service-4',items:[img('service-4','Façade concept','تصور واجهة'),img('detail-7','Shaded entry','مدخل مظلّل'),img('detail-8','Outdoor terrace','تراس خارجي')]},
{title:L('Fit-Out & Renovation','التشطيبات والتجديد'),desc:L('Joinery, installations, refurbishment and finishing works.','أعمال النجارة والتركيبات والتجديد والتشطيبات.'),cover:'service-5',items:[img('service-5','Interior fit-out','أعمال التشطيبات الداخلية'),img('detail-9','Custom cabinet installation','تركيب خزائن مخصصة'),img('detail-10','Floor finishing','تشطيب الأرضيات')]},
{title:L('Project Management & Consultation','إدارة المشاريع والاستشارات'),desc:L('Scope definition, design reviews, planning and project guidance.','تحديد النطاق ومراجعة التصميم والتخطيط والإرشاد للمشروع.'),cover:'service-6',items:[img('service-6','Client consultation','استشارة العميل'),img('detail-11','Material and plan review','مراجعة المواد والمخططات'),img('detail-12','Project planning','تخطيط المشروع')]}
];
const projects=[
{title:L("Courtyard residences","منازل الفناء"),type:L("Residential exteriors","واجهات سكنية"),desc:L("Explore varied courtyard residences: shaded central gardens, contemporary architecture, and different cultural design influences.","استكشف منازل بفناء داخلي متنوعة، وحدائق مظللة، وعمارة معاصرة بتأثيرات تصميمية مختلفة."),cover:"project-1",tag:"courtyard",items:[img("project-1","Contemporary courtyard residence","منزل معاصر بفناء داخلي","courtyard"),img("portfolio-courtyard-1","Modern olive courtyard","فناء عصري بشجرة زيتون","courtyard"),img("portfolio-courtyard-2","Limestone courtyard villa","فيلا حجرية بفناء داخلي","courtyard"),img("portfolio-courtyard-3","Mediterranean courtyard home","منزل بفناء متوسطي","courtyard"),img("portfolio-courtyard-4","Japanese-inspired garden house","منزل بحديقة مستوحاة من اليابان","courtyard"),img("portfolio-courtyard-5","Tropical courtyard villa","فيلا استوائية بفناء داخلي","courtyard"),img("portfolio-courtyard-6","Contemporary Gulf palm courtyard","فناء خليجي عصري بالنخيل","courtyard")]},
{title:L("Majlis & living spaces","المجالس ومساحات المعيشة"),type:L("Residential interiors","تصاميم داخلية سكنية"),desc:L("Compare traditional majlis design, contemporary family living rooms and alternative interior styles.","قارن بين المجالس التقليدية وغرف المعيشة المعاصرة وأنماط داخلية متنوعة."),cover:"project-2",tag:"majlis",items:[img("project-2","Warm contemporary majlis","مجلس عصري دافئ","majlis"),img("portfolio-majlis-1","Traditional Qatari majlis","مجلس قطري تقليدي","majlis"),img("portfolio-majlis-2","Minimal contemporary majlis","مجلس معاصر بسيط","majlis"),img("portfolio-majlis-3","Art Deco lounge","صالة بطابع آرت ديكو","majlis"),img("portfolio-majlis-4","Scandinavian living room","غرفة معيشة اسكندنافية","majlis"),img("portfolio-majlis-5","Moroccan-inspired salon","صالون مستوحى من الطراز المغربي","majlis"),img("portfolio-majlis-6","Double-height living space","غرفة معيشة بارتفاع مزدوج","majlis")]},
{title:L("Villas & building façades","الفلل وواجهات المباني"),type:L("Architecture & exteriors","العمارة والواجهات"),desc:L("Discover distinctive façades for residences, workplaces, hospitality and cultural environments.","اكتشف واجهات مميزة للمساكن وأماكن العمل والضيافة والبيئات الثقافية."),cover:"project-3",tag:"facade",items:[img("project-3","Screened contemporary villa","فيلا معاصرة بشاشات مظللة","facade"),img("portfolio-facade-1","Contemporary limestone villa","فيلا عصرية من الحجر الجيري","facade"),img("portfolio-facade-2","Modern urban townhouse","منزل حضري عصري","facade"),img("portfolio-facade-3","Neoclassical residence","مسكن كلاسيكي حديث","facade"),img("portfolio-facade-4","Curved contemporary office","مبنى مكاتب معاصر منحني","facade"),img("portfolio-facade-5","Boutique hotel façade","واجهة فندق بوتيك","facade"),img("portfolio-facade-6","Cultural pavilion","جناح ثقافي معماري","facade")]},
{title:L("Commercial & hospitality","المساحات التجارية والضيافة"),type:L("Commercial interiors","تصاميم داخلية تجارية"),desc:L("Explore design directions for hotels, offices, retail, restaurants and professional client-facing spaces.","استكشف تصاميم الفنادق والمكاتب والتجزئة والمطاعم والمساحات المهنية لاستقبال العملاء."),cover:"project-4",tag:"commercial",items:[img("project-4","Executive reception","استقبال تنفيذي","commercial"),img("portfolio-commercial-1","Boutique hotel reception","استقبال فندق بوتيك","commercial"),img("portfolio-commercial-2","Law office reception","استقبال مكتب محاماة","commercial"),img("portfolio-commercial-3","Luxury retail boutique","متجر أزياء راقٍ","commercial"),img("portfolio-commercial-4","Contemporary restaurant","مطعم معاصر","commercial"),img("portfolio-commercial-5","Property sales lounge","صالة مبيعات عقارية","commercial"),img("portfolio-commercial-6","Workplace reception & meeting area","استقبال ومكان اجتماعات للعمل","commercial")]},
{title:L("Pools & outdoor living","المسابح والمعيشة الخارجية"),type:L("Landscape & leisure","المناظر الطبيعية والترفيه"),desc:L("Explore outdoor terraces, gardens, resort spaces, pools and different architectural settings.","استكشف التراسات والحدائق والمنتجعات والمسابح وبيئات معمارية متنوعة."),cover:"project-5",tag:"outdoor",items:[img("project-5","Private pool courtyard","فناء خاص بمسبح","outdoor"),img("portfolio-outdoor-1","Shaded rooftop terrace","تراس سطح مظلل","outdoor"),img("portfolio-outdoor-2","Minimal desert villa pool","مسبح فيلا صحراوية بسيطة","outdoor"),img("portfolio-outdoor-3","Resort landscape courtyard","فناء منتجع منسق","outdoor"),img("portfolio-outdoor-4","Mediterranean garden patio","باحة حديقة متوسطية","outdoor"),img("portfolio-outdoor-5","Hotel infinity pool lounge","صالة فندق بمسبح لا متناهٍ","outdoor"),img("portfolio-outdoor-6","Family villa outdoor dining","منطقة طعام خارجية لفيلا عائلية","outdoor")]},
{title:L("Kitchens & dining rooms","المطابخ وغرف الطعام"),type:L("Residential interiors","تصاميم داخلية سكنية"),desc:L("Discover kitchen layouts, materials, lighting and dining experiences across a range of distinct interior styles.","اكتشف تخطيطات المطابخ والخامات والإضاءة وتجارب تناول الطعام عبر أنماط داخلية متنوعة."),cover:"project-6",tag:"dining",items:[img("project-6","Elegant contemporary dining room","غرفة طعام معاصرة أنيقة","dining"),img("portfolio-dining-1","Cream and oak kitchen","مطبخ كريمي وخشب بلوط","dining"),img("portfolio-dining-2","Walnut dining room","غرفة طعام بخشب الجوز","dining"),img("portfolio-dining-3","Mediterranean kitchen","مطبخ بطابع متوسطي","dining"),img("portfolio-dining-4","Monochrome modern kitchen","مطبخ عصري أحادي اللون","dining"),img("portfolio-dining-5","Sage transitional kitchen","مطبخ انتقالي أخضر هادئ","dining"),img("portfolio-dining-6","Terracotta open-plan dining","غرفة طعام مفتوحة بألوان ترابية","dining")]}
];
const materials=[
{title:L('Marble','الرخام'),cover:'material-1',items:[img('material-1','White marble','رخام أبيض'),img('sample-1','Beige veined marble','رخام بيج بعروق'),img('material-9','Charcoal marble','رخام فحمي'),img('sample-9','Brown marble','رخام بني'),img("finish-marble-1","Calacatta Gold","رخام كالاكاتا الذهبي"),img("finish-marble-2","Statuario","رخام ستاتواريو"),img("finish-marble-3","Nero Marquina","رخام نيرو ماركينا"),img("finish-marble-4","Verde Alpi","رخام فيردي ألبي"),img("finish-marble-5","Rosso Levanto","رخام روسو ليفانتو"),img("finish-marble-6","Breccia Capraia","رخام بريشيا كابرايا")]},
{title:L('Natural stone','الحجر الطبيعي'),cover:'material-2',items:[img('material-2','Travertine','ترافرتين'),img('sample-2','Honey limestone','حجر جيري عسلي'),img("finish-stone-1","Ivory limestone","حجر جيري عاجي"),img("finish-stone-2","Golden split-face sandstone","حجر رملي ذهبي مشقوق"),img("finish-stone-3","Grey slate","حجر أردواز رمادي"),img("finish-stone-4","Light grey granite","جرانيت رمادي فاتح"),img("finish-stone-5","Charcoal basalt","بازلت فحمي"),img("finish-stone-6","Filled travertine","ترافرتين معبأ"),img("finish-stone-7","Coral limestone","حجر جيري مرجاني"),img("finish-stone-8","Tumbled limestone","حجر جيري معتّق")]},
{title:L('Wood','الخشب'),cover:'material-3',items:[img('material-3','Oak','بلوط'),img('sample-3','Walnut veneer','قشرة جوز'),img("finish-wood-1","White ash","خشب الدردار الأبيض"),img("finish-wood-2","Smoked oak","بلوط مدخن"),img("finish-wood-3","Golden teak","خشب ساج ذهبي"),img("finish-wood-4","Honey maple","خشب قيقب عسلي"),img("finish-wood-5","Sapele mahogany","ماهوجني سابيلي"),img("finish-wood-6","Cherry wood","خشب الكرز"),img("finish-wood-7","Pale birch","خشب البتولا الفاتح"),img("finish-wood-8","Dark wenge","خشب الونجي الداكن")]},
{title:L('Metal','المعادن'),cover:'material-4',items:[img('material-4','Brushed bronze','برونز مصقول'),img('sample-4','Dark brass','نحاس داكن'),img("finish-metal-1","Polished chrome","كروم مصقول"),img("finish-metal-2","Matte black steel","فولاذ أسود مطفي"),img("finish-metal-3","Brushed stainless steel","ستانلس ستيل مصقول"),img("finish-metal-4","Anodised aluminium","ألمنيوم مؤكسد"),img("finish-metal-5","Aged copper patina","نحاس معتّق"),img("finish-metal-6","Rose-gold copper","نحاس وردي ذهبي"),img("finish-metal-7","Polished brass","نحاس أصفر لامع"),img("finish-metal-8","Antique bronze","برونز معتّق")]},
{title:L('Lighting','الإضاءة'),cover:'material-5',items:[img('material-5','Pendant lighting','إضاءة معلّقة'),img('sample-5','Concealed lighting','إضاءة مخفية'),img("finish-lighting-1","Recessed ceiling spotlight","سبوت لايت سقفي"),img("finish-lighting-2","Glass globe pendant","إضاءة زجاجية معلّقة"),img("finish-lighting-3","Alabaster wall sconce","مصباح جداري من الألباستر"),img("finish-lighting-4","Track lighting","إضاءة على مسار"),img("finish-lighting-5","Suspended linear LED","إضاءة خطية معلّقة"),img("finish-lighting-6","Bronze wall spotlight","سبوت لايت جداري برونزي"),img("finish-lighting-7","Fabric drum pendant","إضاءة قماشية معلّقة"),img("finish-lighting-8","Crystal chandelier","ثريا كريستالية")]},
{title:L('Fabric','الأقمشة'),cover:'material-6',items:[img('material-6','Linen','كتان'),img('sample-6','Textured fabric','قماش محبب'),img("finish-fabric-1","Ivory bouclé","بوكليه عاجي"),img("finish-fabric-2","Caramel velvet","مخمل كراميل"),img("finish-fabric-3","Sand chenille","شانيل رملي"),img("finish-fabric-4","Charcoal herringbone wool","صوف فحمي بنقشة متعرجة"),img("finish-fabric-5","Taupe suede","شمواه رمادي مائل للبني"),img("finish-fabric-6","Olive cotton","قطن زيتي"),img("finish-fabric-7","Pale grey silk","حرير رمادي فاتح"),img("finish-fabric-8","Cream basket-weave cotton","قطن كريمي بنسيج سلال")]},
{title:L('Glass','الزجاج'),cover:'material-7',items:[img('material-7','Fluted glass','زجاج مخدد'),img('sample-7','Smoked glass','زجاج دخاني'),img("finish-glass-1","Frosted glass","زجاج مطفي"),img("finish-glass-2","Low-iron clear glass","زجاج شفاف منخفض الحديد"),img("finish-glass-3","Reeded glass","زجاج مموّج"),img("finish-glass-4","Bronze-tinted glass","زجاج برونزي ملوّن"),img("finish-glass-5","Grey reflective glass","زجاج رمادي عاكس"),img("finish-glass-6","Hammered glass","زجاج مطروق"),img("finish-glass-7","Seeded glass","زجاج بفقاعات صغيرة"),img("finish-glass-8","Green fluted glass","زجاج أخضر مخدد")]},
{title:L('Joinery','النجارة'),cover:'material-8',items:[img('material-8','Walnut joinery','نجارة خشب الجوز'),img('sample-8','Lacquered joinery','نجارة مطلية'),img("finish-joinery-1","Oak fluted cabinetry","خزائن بلوط مخددة"),img("finish-joinery-2","White shaker cabinetry","خزائن بيضاء بإطار"),img("finish-joinery-3","Walnut flat-panel drawers","أدراج جوز بألواح مسطحة"),img("finish-joinery-4","Black timber slats","شرائح خشب سوداء"),img("finish-joinery-5","Champagne lacquer","طلاء شامبانيا لامع"),img("finish-joinery-6","Beige textured laminate","لامينيت بيج محبب"),img("finish-joinery-7","Woven cane cabinetry","خزائن بخوص منسوج"),img("finish-joinery-8","Rift-sawn oak veneer","قشرة بلوط طولية")]}
];
const process=[
[L('Discover','الاكتشاف'),L('Understand your priorities, space, budget and scope.','فهم أولوياتك ومساحتك وميزانيتك ونطاق المشروع.')],
[L('Design','التصميم'),L('Define the concept, layouts, material direction and technical requirements.','تحديد الفكرة والمخططات والمواد والمتطلبات الفنية.')],
[L('Deliver','التنفيذ'),L('Coordinate construction or fit-out with a clear plan and communication.','تنسيق البناء أو التشطيبات وفق خطة واضحة وتواصل مستمر.')],
[L('Handover','التسليم'),L('Review the finish, resolve outstanding details and prepare for handover.','مراجعة التشطيبات واستكمال التفاصيل والتحضير للتسليم.')]
];
let lang=new URLSearchParams(location.search).get('lang')==='ar'?'ar':'en';
const t=x=>typeof x==='string'?x:(x?.[lang]||x?.en||'');
const tr=k=>t(copy[k]);
const $=id=>document.getElementById(id);
const filters={all:L('All collections','جميع المجموعات'),courtyard:L('Courtyards','الأفنية'),majlis:L('Majlis & living','المجالس والمعيشة'),facade:L('Façades','الواجهات'),commercial:L('Commercial','التجارية'),outdoor:L('Outdoor','الخارجية'),dining:L('Kitchens & dining','المطابخ والطعام')};
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const imageMarkup=(src,alt,cls='')=>`<img class="${cls}" src="${assetUrl(src)}" alt="${escape(alt)}" loading="lazy" decoding="async">`;
function renderCards(){
  $('servicesGrid').innerHTML=services.map((s,i)=>`<button class="service-card" data-service="${i}"><div class="image-wrap">${imageMarkup(s.cover,t(s.title))}</div><div class="service-content"><h3>${escape(t(s.title))}</h3><p>${escape(t(s.desc))}</p><span class="card-link">${tr('viewService')}</span></div></button>`).join('');
  $('projectsGrid').innerHTML=projects.map((p,i)=>`<button class="project-card" data-project="${i}"><div class="image-wrap">${imageMarkup(p.cover,t(p.title))}</div><span class="project-name">${escape(t(p.title))}<span>↗</span></span><span class="project-type">${escape(t(p.type))} · ${p.items.length} ${lang==='ar'?'تصاميم':'designs'}</span></button>`).join('');
  $('materialsGrid').innerHTML=materials.map((m,i)=>`<button class="material-card" data-material="${i}"><div class="image-wrap">${imageMarkup(m.cover,t(m.title))}</div><strong>${escape(t(m.title))}<span>↗</span></strong><small class="material-count">${m.items.length} ${lang==='ar'?'خيارات':'options'}</small></button>`).join('');
  $('processGrid').innerHTML=process.map((p,i)=>`<article class="step"><div class="step-no">0${i+1}</div><h3>${escape(t(p[0]))}</h3><p>${escape(t(p[1]))}</p></article>`).join('');
}
const types=[L('Villa','فيلا'),L('Apartment','شقة'),L('Office','مكتب'),L('Retail','تجزئة'),L('Hospitality','ضيافة'),L('Other','أخرى')];
const budgets=[L('Under QAR 250,000','أقل من 250,000 ر.ق'),L('QAR 250,000 – 1M','250,000 – مليون ر.ق'),L('QAR 1M – 3M','مليون – 3 ملايين ر.ق'),L('QAR 3M+','أكثر من 3 ملايين ر.ق')];
const timelines=[L('As soon as possible','في أقرب وقت'),L('Within 1 month','خلال شهر'),L('Within 3 months','خلال 3 أشهر'),L('Flexible','مرن')];
function populateSelect(id,items,required){const el=$(id),value=el.value;el.replaceChildren(new Option(tr(required?'choose':'optional'),''));items.forEach((x,i)=>el.add(new Option(t(x),x.en)));if([...el.options].some(x=>x.value===value))el.value=value;}
function renderLanguage(){
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 document.title=lang==='ar'?'دبل إم | الهندسة والمقاولات والتصميم في قطر':'Double M | Engineering, Contracting & Design in Qatar';
 document.querySelectorAll('[data-key]').forEach(el=>{const k=el.dataset.key;if(copy[k])el.innerHTML=tr(k)});
 $('language').textContent=lang==='ar'?'English':'العربية';
 $('language').setAttribute('aria-label',lang==='ar'?'Switch to English':'Switch to Arabic');
 $('menuButton').setAttribute('aria-label',tr('menu'));$('navLinks').setAttribute('aria-label',lang==='ar'?'القائمة الرئيسية':'Main navigation');
 $('closeGallery').setAttribute('aria-label',lang==='ar'?'إغلاق المعرض':'Close gallery');$('prev').setAttribute('aria-label',lang==='ar'?'الصورة السابقة':'Previous image');$('next').setAttribute('aria-label',lang==='ar'?'الصورة التالية':'Next image');$('comparison').setAttribute('aria-label',lang==='ar'?'المقارنة قبل وبعد':'Before and after comparison');
 renderCards();populateSelect('serviceSelect',[...services.map(s=>s.title),L('Full Design & Build','التصميم والتنفيذ الكامل')],true);populateSelect('typeSelect',types,true);populateSelect('budgetSelect',budgets,false);populateSelect('timelineSelect',timelines,false);
 if(gallery.open)drawGallery();
}
$('language').onclick=()=>{lang=lang==='en'?'ar':'en';renderLanguage();let url=new URL(location.href);url.searchParams.set('lang',lang);try{history.replaceState({},'',url)}catch{}};
$('menuButton').onclick=()=>{let active=$('navLinks').classList.toggle('open');$('menuButton').setAttribute('aria-expanded',String(active));};$('navLinks').addEventListener('click',e=>{if(e.target.matches('a')){$('navLinks').classList.remove('open');$('menuButton').setAttribute('aria-expanded','false')}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('navLinks').classList.remove('open');$('menuButton').setAttribute('aria-expanded','false')}});
const gallery=$('gallery');let state={items:[],active:0,filter:'all'},trigger=null;
function openGallery(data,el,selected=0){trigger=el;state={...data,active:selected,filter:'all'};gallery.classList.toggle('material-dialog',!!data.material);gallery.classList.toggle('project-dialog',!!data.project);drawGallery();if(!gallery.open)gallery.showModal();$('closeGallery').focus();}
function currentItems(){return state.filter==='all'?state.items:state.items.filter(i=>i.tag===state.filter)}
function drawGallery(){
 const list=currentItems(),item=list[state.active];if(!item)return;
 $('galleryTitle').textContent=t(state.title);$('galleryDesc').textContent=t(state.desc||L('Illustrative design reference.','مرجع تصميم تصوري.'));
 $('galleryImage').src=item.src;$('galleryImage').alt=t(item.name);$('galleryCaption').textContent=t(item.name)+'  ·  '+(state.active+1)+' / '+list.length;
 $('prev').hidden=list.length<2;$('next').hidden=list.length<2;
 $('galleryFilters').innerHTML=state.filterable?Object.entries(filters).map(([key,val])=>`<button data-filter="${key}" aria-pressed="${state.filter===key}">${escape(t(val))}</button>`).join(''):'';
 if(typeof updateGallerySave==='function')updateGallerySave();
 $('thumbs').innerHTML=list.map((i,index)=>`<button data-index="${index}" aria-pressed="${state.active===index}"><img alt="" loading="lazy" src="${i.src}"><span>${escape(t(i.name))}</span></button>`).join('');
}
function move(delta){const list=currentItems();state.active=(state.active+delta+list.length)%list.length;drawGallery();if(state.project)$('thumbs').children[state.active]?.scrollIntoView?.({block:'nearest',inline:'nearest'});}
$('servicesGrid').onclick=e=>{const b=e.target.closest('[data-service]');if(b)openGallery(services[Number(b.dataset.service)],b)};
$('projectsGrid').onclick=e=>{const b=e.target.closest('[data-project]');if(!b)return;const index=Number(b.dataset.project),p=projects[index];openGallery({title:p.title,desc:p.desc,items:p.items,project:true},b)};
$('allProjects').onclick=e=>{openGallery({title:copy.projectGallery,desc:copy.projectsDesc,items:projects.flatMap(p=>p.items),filterable:true,project:true},e.currentTarget)};
$('materialsGrid').onclick=e=>{const b=e.target.closest('[data-material]');if(b)openGallery({...materials[Number(b.dataset.material)],material:true,desc:L('Compare textures and finishes. References are illustrative; physical samples and availability must be confirmed.','قارن بين الخامات والتشطيبات. الصور مرجعية؛ يجب تأكيد العينات الفعلية والتوافر.')},b)};
$('thumbs').onclick=e=>{const b=e.target.closest('[data-index]');if(b){state.active=Number(b.dataset.index);drawGallery();$('thumbs').children[state.active]?.focus()}};
$('galleryFilters').onclick=e=>{const b=e.target.closest('[data-filter]');if(b){state.filter=b.dataset.filter;state.active=0;drawGallery();$('galleryFilters').querySelector('[data-filter="'+state.filter+'"]')?.focus()}};
$('prev').onclick=()=>move(-1);$('next').onclick=()=>move(1);$('closeGallery').onclick=()=>gallery.close();$('galleryContact').onclick=()=>gallery.close();
gallery.addEventListener('click',e=>{if(e.target===gallery){let r=gallery.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)gallery.close()}});
gallery.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();move(1)}if(e.key==='ArrowLeft'){e.preventDefault();move(-1)}});
gallery.addEventListener('close',()=>{if(trigger?.isConnected)trigger.focus()});
$('comparison').oninput=e=>{const v=Number(e.target.value);$('beforeLayer').style.clipPath='inset(0 '+(100-v)+'% 0 0)';$('compareLine').style.left=v+'%'};
const form=$('inquiryForm');
function draft(){const d=new FormData(form);const keys=['name','phone','email','location','service','type','budget','timeline','brief'];const labels=lang==='ar'?['الاسم','الهاتف','البريد الإلكتروني','الموقع','الخدمة','نوع المشروع','الميزانية','المدة','نبذة']:['Name','Phone','Email','Location','Service','Project type','Budget','Timeline','Brief'];return [lang==='ar'?'مرحباً دبل إم، أرغب في مناقشة مشروع.':'Hello Double M, I would like to discuss a project.','',...keys.map((k,i)=>{const el=form.elements.namedItem(k);return labels[i]+': '+(d.get(k)?(el.tagName==='SELECT'?el.selectedOptions[0].textContent:d.get(k)):tr('optional'))})].join('\n')}
form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;location.href='https://wa.me/97477889531?text='+encodeURIComponent(draft());$('formStatus').textContent=tr('formOpened')});
$('emailForm').onclick=()=>{if(!form.reportValidity())return;location.href='mailto:mahfz@hotmail.com?subject='+encodeURIComponent('Double M project inquiry')+'&body='+encodeURIComponent(draft());$('formStatus').textContent=tr('formOpened')};
renderLanguage();

// Multi-scene house walkthrough. Linked rooms are illustrative concepts.
const tourScenes=[
 {key:'tour-full-exterior',night:'tour-full-night',preview:'tour-villa-cover',name:L('Full villa exterior','الواجهة الخارجية الكاملة'),type:L('Front view','الواجهة الأمامية'),wide:true,scale:1.03,yaw:.35,links:[1,2,3]},
 {key:'tour-side-exterior',night:'tour-side-night',name:L('Villa side view','الواجهة الجانبية للفيلا'),type:L('Left side','الجانب الأيسر'),wide:true,scale:1.18,yaw:-.16,links:[0,2,3,7]},
 {key:'tour-rear-exterior',night:'tour-rear-night',name:L('Villa rear view','الواجهة الخلفية للفيلا'),type:L('Garden side','جانب الحديقة'),wide:true,scale:1.08,links:[0,1,7]},
 {key:'tour-entrance-outside',name:L('Front entrance','المدخل الخارجي'),type:L('Exterior','خارجي'),links:[0,1,4,7]},
 {key:'tour-foyer',name:L('Entrance foyer','بهو المدخل'),type:L('Ground floor','الطابق الأرضي'),links:[3,5,8]},
 {key:'interior360',name:L('Living room','غرفة المعيشة'),type:L('Ground floor','الطابق الأرضي'),links:[4,6,7]},
 {key:'tour-kitchen',name:L('Kitchen & dining','المطبخ والطعام'),type:L('Ground floor','الطابق الأرضي'),links:[5,7]},
 {key:'exterior360',name:L('Courtyard & pool','الفناء والمسبح'),type:L('Exterior','خارجي'),links:[2,3,5,6]},
 {key:'tour-bedroom',name:L('Primary bedroom','غرفة النوم الرئيسية'),type:L('Upper floor','الطابق العلوي'),links:[4,9,10]},
 {key:'tour-bathroom',name:L('Ensuite bathroom','الحمام الخاص'),type:L('Upper floor','الطابق العلوي'),links:[8]},
 {key:'tour-terrace',name:L('Roof terrace','تراس السطح'),type:L('Exterior / upper floor','خارجي / الطابق العلوي'),links:[8,4]}
];
let activeRoom=0,viewer=null,tourStarted=false,sceneRequest=0,tourMode='day';
const nightAvailable=scene=>Boolean(scene.night);
const tourAsset=(scene,preview=false)=>assetUrl(tourMode==='night'&&nightAvailable(scene)?scene.night:(preview?(scene.preview||scene.key):scene.key));
const panorama=$('housePanorama'),tourPreview=$('tourPreview'),tourStart=$('tourStart'),tourStatus=$('tourStatus');
function showTourStatus(text){tourStatus.textContent=text;tourStatus.hidden=!text;}
function renderTour(){
 const scene=tourScenes[activeRoom];
 $('roomTitle').textContent=t(scene.name);$('roomCount').textContent=(activeRoom+1)+' / '+tourScenes.length+' · '+t(scene.type);
 $('roomGrid').innerHTML=tourScenes.map((room,i)=>`<button type="button" data-room="${i}" aria-pressed="${i===activeRoom}" class="room-option"><img src="${assetUrl(room.preview||room.key)}" alt="" loading="lazy" decoding="async"><span>${escape(t(room.name))}<small>${escape(t(room.type))}</small></span></button>`).join('');
 const linksHtml=scene.links.map(i=>`<button type="button" data-room="${i}">${escape(t(tourScenes[i].name))} ↗</button>`).join('');$('sceneExits').innerHTML=linksHtml;$('fullscreenExits').innerHTML=linksHtml;
 $('tourPrev').setAttribute('aria-label',lang==='ar'?'المساحة السابقة':'Previous space');
 $('tourNext').setAttribute('aria-label',lang==='ar'?'المساحة التالية':'Next space');
 $('tourFullscreen').setAttribute('aria-label',lang==='ar'?'ملء الشاشة':'Fullscreen tour');
 tourPreview.alt=t(scene.name)+' · '+tr('conceptShort');
 if(viewer)viewer.setLanguage();
 if(typeof renderTourExtras==='function')renderTourExtras();
}
function selectRoom(index,start=true){
 if(!tourScenes[index])return;
 activeRoom=index;const scene=tourScenes[index],src=tourAsset(scene);
 tourPreview.src=tourAsset(scene,true);tourPreview.hidden=false;renderTour();
 if(!start&&!tourStarted)return;
 if(!tourStarted)launchTour();
 else if(viewer){const request=++sceneRequest;showTourStatus(tr('loadingRoom'));viewer.load(src,scene).then(success=>{if(request!==sceneRequest)return;tourPreview.hidden=success;showTourStatus(success?'':tr('panoFallback'));})}
 else showTourStatus(tr('panoFallback'));
}
function launchTour(){
 if(tourStarted)return;
 tourStarted=true;tourStart.hidden=true;showTourStatus(tr('loadingRoom'));
 try {viewer=createPanorama(panorama)}catch(err){viewer=null;console.warn('Panorama unavailable:',err)}
 if(!viewer){showTourStatus(tr('panoFallback'));return}
 $('tourFullscreen').hidden=!panorama.requestFullscreen;
 const request=++sceneRequest;viewer.load(tourAsset(tourScenes[activeRoom]),tourScenes[activeRoom]).then(success=>{if(request!==sceneRequest)return;tourPreview.hidden=success;showTourStatus(success?'':tr('panoFallback'))});
}
tourStart.onclick=launchTour;$('roomGrid').onclick=e=>{const b=e.target.closest('[data-room]');if(b){selectRoom(Number(b.dataset.room));if(e.detail===0)$('roomGrid').querySelector('[data-room="'+activeRoom+'"]')?.focus()}};
$('sceneExits').onclick=e=>{const b=e.target.closest('[data-room]');if(b)selectRoom(Number(b.dataset.room))};$('fullscreenExits').onclick=e=>{const b=e.target.closest('[data-room]');if(b)selectRoom(Number(b.dataset.room))};
$('tourPrev').onclick=()=>selectRoom((activeRoom-1+tourScenes.length)%tourScenes.length);
$('tourNext').onclick=()=>selectRoom((activeRoom+1)%tourScenes.length);
$('tourFullscreen').onclick=()=>{if(document.fullscreenElement)document.exitFullscreen?.();else panorama.requestFullscreen?.().catch(()=>{})};
$('language').addEventListener('click',()=>renderTour());
renderTour();

// Local panorama viewer: GPU where available, Canvas 2D projection otherwise.
function createWebGLRenderer(canvas){
 const gl=canvas.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:false});
 if(!gl)return null;
 function shader(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s}
 const vertex='attribute vec2 pos; varying vec2 xy; void main(){xy=pos;gl_Position=vec4(pos,0.0,1.0);}';
 const fragment=`precision highp float; varying vec2 xy; uniform sampler2D tex; uniform float yaw,pitch,scale,aspect,wide;
 void main(){float angle=xy.x*scale*1.66;vec3 d=wide>0.5?normalize(vec3(sin(angle),xy.y*scale,cos(angle))):normalize(vec3(xy.x*aspect*scale,xy.y*scale,1.0));float cp=cos(pitch),sp=sin(pitch);d=vec3(d.x,d.y*cp+d.z*sp,d.z*cp-d.y*sp);float cy=cos(yaw),sy=sin(yaw);d=vec3(d.x*cy+d.z*sy,d.y,d.z*cy-d.x*sy);vec2 uv=vec2(fract(atan(d.x,d.z)/6.2831853+0.5),0.5-asin(clamp(d.y,-1.0,1.0))/3.14159265);gl_FragColor=texture2D(tex,uv);}`;
 const program=gl.createProgram();gl.attachShader(program,shader(gl.VERTEX_SHADER,vertex));gl.attachShader(program,shader(gl.FRAGMENT_SHADER,fragment));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('Panorama shader failed');gl.useProgram(program);
 const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const pos=gl.getAttribLocation(program,'pos');gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);
 const texture=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,texture);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 const uniforms=Object.fromEntries(['yaw','pitch','scale','aspect','wide'].map(k=>[k,gl.getUniformLocation(program,k)]));
 return {
  load(image){gl.bindTexture(gl.TEXTURE_2D,texture);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image)},
  draw(yaw,pitch,scale,w,h,wide){const d=Math.min(devicePixelRatio||1,2);if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)}gl.viewport(0,0,canvas.width,canvas.height);for(const [k,val] of Object.entries({yaw,pitch,scale,aspect:w/h,wide:wide?1:0}))gl.uniform1f(uniforms[k],val);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
 };
}
// Software perspective projection; limited render resolution keeps drag responsive
// on devices without WebGL. Samples the same equirectangular images as the GPU.
function createCanvasRenderer(canvas){
 const ctx=canvas.getContext('2d',{alpha:false});if(!ctx)return null;
 let source=null,tw=0,th=0,frame=null;
 return {
  load(image){
   const temp=document.createElement('canvas');tw=Math.min(image.naturalWidth,2048);th=Math.round(image.naturalHeight*tw/image.naturalWidth);temp.width=tw;temp.height=th;
   const reader=temp.getContext('2d',{willReadFrequently:true});reader.drawImage(image,0,0,tw,th);source=reader.getImageData(0,0,tw,th).data;
  },
  draw(yaw,pitch,scale,w,h,wide){
   if(!source)return;
   const ratio=Math.min(1,640/w,Math.sqrt(180000/(w*h))),cw=Math.max(1,Math.round(w*ratio)),ch=Math.max(1,Math.round(h*ratio));
   if(canvas.width!==cw||canvas.height!==ch){canvas.width=cw;canvas.height=ch;frame=null}
   if(!frame)frame=ctx.createImageData(cw,ch);
   const data=frame.data,cp=Math.cos(pitch),sp=Math.sin(pitch),cy=Math.cos(yaw),sy=Math.sin(yaw),aspect=w/h,tau=2*Math.PI;
   for(let j=0,k=0;j<ch;j++){
    const yy=(1-2*(j+.5)/ch)*scale;
    for(let i=0;i<cw;i++,k+=4){
     const nx=2*(i+.5)/cw-1,angle=nx*scale*1.66,xx=wide?Math.sin(angle):nx*aspect*scale,z=wide?Math.cos(angle):1,ry=yy*cp+z*sp,rz=z*cp-yy*sp,rx=xx*cy+rz*sy,zz=rz*cy-xx*sy;
     const u=(Math.atan2(rx,zz)/tau+.5),v=.5-Math.asin(Math.max(-1,Math.min(1,ry/Math.sqrt(xx*xx+yy*yy+z*z))))/Math.PI;
     const px=Math.floor(u*tw)%tw,py=Math.max(0,Math.min(th-1,Math.floor(v*th))),src=(py*tw+px)*4;
     data[k]=source[src];data[k+1]=source[src+1];data[k+2]=source[src+2];data[k+3]=255;
    }
   }
   ctx.putImageData(frame,0,0);
  }
 };
}
function createPanorama(el){
 let canvas=document.createElement('canvas'),renderer=null;
 try{renderer=createWebGLRenderer(canvas)}catch(err){console.warn('Using Canvas panorama renderer:',err)}
 if(!renderer){canvas=document.createElement('canvas');renderer=createCanvasRenderer(canvas)}
 if(!renderer)return null;
 canvas.tabIndex=0;canvas.hidden=true;
 let yaw=0,pitch=0,scale=.75,defaultScale=.75,defaultYaw=0,wide=false,drag=null,loaded=false,token=0,scheduled=false;
 function draw(){if(!loaded||canvas.hidden||scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;if(!loaded||canvas.hidden)return;const w=canvas.clientWidth,h=canvas.clientHeight;if(w&&h)renderer.draw(yaw,pitch,scale,w,h,wide)})}
 function turn(x,y){yaw+=x;pitch=Math.max(-1.35,Math.min(1.35,pitch+y));draw()}
 function zoom(change){scale=Math.max(.32,Math.min(1.2,scale+change));draw()}
 function reset(){yaw=defaultYaw;pitch=0;scale=defaultScale;draw()}
 el.append(canvas);
 const controls=document.createElement('div');controls.className='panorama-controls';controls.hidden=true;
 const actions=[['←',L('Look left','انظر يساراً'),()=>turn(-.25,0)],['→',L('Look right','انظر يميناً'),()=>turn(.25,0)],['↑',L('Look up','انظر للأعلى'),()=>turn(0,.2)],['↓',L('Look down','انظر للأسفل'),()=>turn(0,-.2)],['+',L('Zoom in','تكبير'),()=>zoom(-.12)],['−',L('Zoom out','تصغير'),()=>zoom(.12)],['⟳',L('Reset view','إعادة العرض'),reset]];
 actions.forEach(([label,name,action])=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=action;controls.append(b)});el.append(controls);
 function setLanguage(){canvas.setAttribute('aria-label',lang==='ar'?'اسحب أو استخدم الأسهم لاستكشاف الجولة':'Drag or use arrow keys to look around');actions.forEach((a,i)=>controls.children[i].setAttribute('aria-label',t(a[1])))}
 setLanguage();
 canvas.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId);canvas.focus()});
 canvas.addEventListener('pointermove',e=>{if(!drag)return;turn((drag.x-e.clientX)*.006,(e.clientY-drag.y)*.006);drag={x:e.clientX,y:e.clientY}});
 canvas.addEventListener('pointerup',()=>drag=null);canvas.addEventListener('pointercancel',()=>drag=null);
 canvas.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','-'].includes(e.key)){e.preventDefault();if(e.key==='ArrowLeft')turn(-.2,0);if(e.key==='ArrowRight')turn(.2,0);if(e.key==='ArrowUp')turn(0,.2);if(e.key==='ArrowDown')turn(0,-.2);if(e.key==='+')zoom(-.12);if(e.key==='-')zoom(.12)}});
 new ResizeObserver(draw).observe(canvas);
 function load(src,scene={},preserve=false){const req=++token;canvas.hidden=true;controls.hidden=true;return new Promise(resolve=>{const image=new Image();image.onload=()=>{if(req!==token){resolve(false);return}try{renderer.load(image);defaultScale=scene.scale??.75;defaultYaw=scene.yaw??0;wide=!!scene.wide;loaded=true;canvas.hidden=false;controls.hidden=false;if(preserve)draw();else reset();resolve(true)}catch{resolve(false)}};image.onerror=()=>resolve(false);image.src=src})}
 return {load,setLanguage};
}
