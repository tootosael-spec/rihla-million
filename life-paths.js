/* مسارات حياة متفرعة - مسار البداية من التشرد */
(function(){
  // إزالة عنصر نصي قديم غير صالح كان يسبب تعطل اختيار الأحداث.
  const stray=events.findIndex(e=>typeof e==='string');
  if(stray>=0) events.splice(stray,1);

  const add=(id,emoji,tag,title,story,opts)=>events.push({id,starts:['homeless'],emoji,tag,title,text:story,opts});
  add('social_aid','🥣','مساعدة أول الطريق','مركز اجتماعي يفتح لك باباً',
    'في صباح اليوم التالي، دلّك أحد المارة على مركز اجتماعي قريب. استقبلك موظف وسألك عن أكثر ما تحتاجه الآن. يستطيع المركز تقديم مساعدة أولية أو توجيهك لفرصة.',
    [['تطلب سلة غذائية تكفي ثلاثة أيام',{mood:5},'سلّمك المركز طعاماً يكفي ثلاثة أيام، فأصبح بإمكانك البحث عن عمل دون أن يكون الجوع أول همّك.'],['تطلب مساعدة في إيجاد مأوى',{health:5,mood:4},'أعطاك الموظف عنوان مأوى يستقبل الحالات المتاحة هذا المساء.'],['تطلب ترشيحاً لعمل يومي',{reputation:2},'اتصل الموظف بمستودع قريب يبحث عن عمال تحميل وتنزيل ودوّن اسمك لديهم.'],['تسأل عن برامج التدريب المجانية',{skill:2,mood:3},'شرح لك الموظف برامج تدريب مهنية مجانية ومواعيد التسجيل.']]);
  add('social_shelter','🛏️','مكان آمن','المأوى لهذا المساء',
    'وصلت إلى المأوى الذي دلّك عليه المركز. الإقامة مؤقتة، ويمكنك الاستفادة من الخدمات أو استغلال الصباح للبحث عن عمل.',
    [['تقبل السرير وتستريح',{health:10,mood:5},'قضيت ليلة أكثر أماناً واستعدت بعض طاقتك.'],['تسأل المشرف عن فرص العمل',{reputation:3},'أرشدك المشرف إلى مستودع يحتاج عمالاً في الصباح.'],['تساعد في ترتيب المكان مقابل وجبة',{skill:2,mood:4},'ساعدت في ترتيب المكان وتناولت وجبة.'],['تغادر لتبحث عن عمل بنفسك',{mood:1,health:-2},'قررت البحث بنفسك، لكنك لم تحصل على مأوى الليلة.']]);
  add('warehouse_offer','📦','عمل يومي','مستودع يبحث عن عامل',
    'وصلت إلى مستودع قريب. يحتاج صاحبه إلى عامل تحميل وتنزيل لهذا اليوم، والأجر المعروض 60 ريالاً. يسألك إن كنت مستعداً للبدء الآن.',
    [['تقبل أجر 60 ريالاً وتبدأ فوراً',{reputation:2},'وافقت على العمل بأجر 60 ريالاً. سجّل صاحب المستودع الأجر لك، وسيُسلّم عند انتهاء الوردية.'],['تتفاوض وتطلب 80 ريالاً',{reputation:3},'تفاوضت بهدوء، وبعد النقاش وافق صاحب المستودع على 70 ريالاً لهذا اليوم. الأجر مستحق عند انتهاء العمل ولم يدخل سيولتك بعد.'],['تسأل عن طبيعة العمل وساعات الوردية',{skill:1},'شرح لك طبيعة الحمولة وساعات العمل، ثم عرض عليك أجر 60 ريالاً إذا وافقت.'],['تطلب فرصة تدريب بدلاً من العمل اليوم',{mood:1},'لم يبدأ العمل اليوم، لكن صاحب المستودع أعطاك موعداً للتحدث عن التدريب والسلامة.']]);
  add('warehouse_extra','🚚','داخل المستودع','عرض إضافي أثناء العمل',
    'بعد إنجاز جزء من الوردية، عرض عليك صاحب المستودع 20 ريالاً إضافية مقابل حمولة أخرى. لاحظ جديتك، وهناك فرصة لتتعلم تنظيم المخزون ومعدات التحميل بأمان.',
    [['تقبل الحمولة الإضافية مقابل 20 ريالاً',{health:-3,reputation:2},'أنجزت الحمولة الإضافية وأضيف 20 ريالاً إلى أجرك المستحق، لكنك لم تستلم المبلغ بعد.'],['تطلب تعلم تشغيل الرافعة وتنظيم المستودع',{skill:5,reputation:5,health:1},'خصص لك العامل الخبير ساعة لتتعلم قواعد السلامة وتنظيم المخزون ومبادئ معدات التحميل. تعلمت الأساسيات فقط ولم تحصل على تصريح تشغيل رافعة.'],['تتعلم ترتيب المخزون ومسارات الحركة',{skill:4,reputation:4},'تعلمت ترتيب البضائع ومسارات الحركة لتقليل الأخطاء ومخاطر الإصابات.'],['تنهي العمل المتفق عليه دون حمولة إضافية',{mood:2},'أنهيت الجزء المتفق عليه وحافظت على سلامتك.']]);
  add('warehouse_afternoon','🕑','الساعة الثانية ظهراً','ماذا ستفعل بعد انتهاء الوردية؟',
    'انتهى عملك قرابة الساعة الثانية ظهراً. لك أجر مستحق لم تستلمه بعد، وصاحب المستودع يعرف الآن شيئاً عن التزامك. أمامك أكثر من طريق، ولا يوجد ضمان مسبق لأي عرض.',
    [['تستلم أجرك وتبحث عن مكان تنام فيه',{mood:3},'طلبت تسوية أجرك أولاً، ثم قررت ترتيب احتياجك للمساء.'],['تطلب فرصة عمل ثابتة في المستودع',{reputation:4,mood:2},'شرحت لصاحب المستودع أنك تبحث عن عمل منتظم. طلب مناقشة جدول التجربة والمهام قبل القرار.'],['تعود غداً لمواصلة تعلم المهارات',{skill:1,reputation:3},'أبديت رغبتك في التعلم، وأخبرك العامل الخبير أنه قد يخصص لك وقتاً إضافياً إذا توفرت فرصة.'],['تطلب ترشيحاً إلى مستودعات وشركات أكبر',{reputation:3},'طلبت ترشيحك لجهات أكبر، فوعد أن يراجع معارفه بعد أن يعرف المهام التي تجيدها.']]);
  add('street_evening','🌙','ترتيب المساء','كيف تؤمّن ليلتك؟',
    'استلمت أجرك المستحق. أصبح لديك بعض المال، لكنك ما زلت بلا سكن ثابت. كيف تقضي الليلة؟',
    [['تبحث عن مأوى خيري آمن',{health:8,mood:5},'وجدت مكاناً آمناً وقضيت الليل براحة نسبية.'],['تستأجر سريراً في سكن مشترك لليلة',{cash:-35,health:5},'دفعت مقابل سرير ومكان للاستحمام، مع بقاء السكن مؤقتاً.'],['تحتفظ بالمال وتنام في مكان عام',{mood:-3,health:-5},'وفرت المال، لكن النوم لم يكن مريحاً.'],['تشتري طعاماً وتبحث عن مأوى عبر المركز',{cash:-15,mood:4,health:3},'وفرت وجبة وتواصلت مع المركز لمعرفة أماكن الإيواء.']]);
  add('warehouse_trial','🗓️','فرصة عمل منتظم','مناقشة العمل الثابت',
    'استمع صاحب المستودع إلى طلبك. لا يستطيع وعدك بوظيفة دائمة فوراً، لكنه يعرض تجربة قصيرة بمهام واضحة ثم يراجع أداءك.',
    [['تقبل تجربة أسبوع بجدول واضح',{reputation:5,skill:2},'اتفقتم على تجربة أسبوع مدفوعة، مع مراجعة الالتزام والسلامة قبل أي قرار بالتثبيت.'],['تطلب معرفة الأجر والساعات كتابةً',{skill:2,reputation:4},'دوّن لك الأجر وساعات العمل والمهام قبل أن تقرر.'],['تطلب بداية جزئية',{mood:3,reputation:3},'وافق على بحث إمكانية ورديات جزئية عند توفرها، دون ضمان فوري.'],['تعتذر وتبحث عن فرصة أخرى',{mood:1},'احترم قرارك وبقيت حراً في متابعة فرص أخرى.']]);
  add('forklift_training','🦺','تطوير مهني','فرصة تعلم في اليوم التالي',
    'عدت إلى المستودع في اليوم التالي. العامل الخبير متاح لبعض الوقت، لكنه يؤكد أن تشغيل الرافعات يحتاج تدريباً وتصريحاً مناسباً، وليس مجرد مشاهدة سريعة.',
    [['تواصل تعلم تنظيم المخزون والسلامة',{skill:5,reputation:3},'تعلمت أساليب الجرد وترتيب الأصناف وفحص مسارات الحركة.'],['تطلب خطة تدريب رسمية على معدات الرفع',{skill:3,reputation:4},'أعطاك معلومات عن التدريب المعتمد، ولم يسمح لك بتشغيل المعدة قبل التأهيل.'],['تتدرب على تجهيز الطلبات وتحميلها يدوياً',{skill:4,health:-1},'تدربت على تجهيز الطلبات ورفع الأحمال ضمن حدود السلامة.'],['تسأل عن فرص التوظيف بعد التدريب',{reputation:4,mood:2},'أوضح لك أن إتقان المهام قد يساعد في ترشيحك، لكن القرار يعتمد على الشواغر والأداء.']]);
  add('logistics_referral','📇','توسيع الفرص','ترشيح إلى جهة أكبر',
    'أخبرك صاحب المستودع أن شركة لوجستية قريبة تستقبل طلبات العمال المبتدئين. لا يوجد قبول مضمون، لكن لديك جهة محددة تستطيع التواصل معها.',
    [['تتواصل مع الشركة وتطلب موعد مقابلة',{reputation:4,mood:2},'سجلت الشركة بياناتك المبدئية وحددت لك موعد مقابلة قصيرة.'],['تجهز قائمة بالمهام التي تعلمتها',{skill:3,reputation:2},'رتبت خبراتك الأولية في قائمة واضحة لعرضها عند التقديم.'],['تطلب من صاحب المستودع كتابة توصية',{reputation:5},'وافق على كتابة توصية مختصرة عن التزامك في يوم العمل.'],['تؤجل التقديم حتى تستقر في السكن',{health:2,mood:2},'اخترت ترتيب احتياجاتك الأساسية أولاً.']]);

  Object.assign(decisionRoutes,{
    social_aid:['warehouse_offer','social_shelter','warehouse_offer','forklift_training'],
    social_shelter:['warehouse_offer','warehouse_offer','oddjob','interview'],
    warehouse_offer:['warehouse_extra','warehouse_extra','warehouse_extra','forklift_training'],
    warehouse_extra:['warehouse_afternoon','warehouse_afternoon','warehouse_afternoon','warehouse_afternoon'],
    warehouse_afternoon:['street_evening','warehouse_trial','forklift_training','logistics_referral'],
    street_evening:['warehouse_offer','health','network','social_aid'],
    warehouse_trial:['warehouse_offer','forklift_training','logistics_referral','oddjob'],
    forklift_training:['warehouse_afternoon','warehouse_trial','logistics_referral','oddjob'],
    logistics_referral:['job_offer','project','warehouse_trial','street_evening']
  });
  Object.assign(eventDays,{social_aid:1,social_shelter:1,warehouse_offer:1,warehouse_extra:1,warehouse_afternoon:0,street_evening:1,warehouse_trial:1,forklift_training:1,logistics_referral:1});

  const oldConsequences=applyStoryConsequences;
  applyStoryConsequences=function(id,i,result){
    oldConsequences(id,i,result);
    if(id==='warehouse_offer'){state.pendingWage=i===1?70:(i===3?0:60);state.flags.warehouseWork=state.pendingWage>0;state.flags.warehouseNegotiated=i===1;}
    if(id==='warehouse_extra'&&i===0) state.pendingWage=(state.pendingWage||0)+20;
    if(id==='warehouse_extra'&&i===1){state.flags.warehouseSkillIntro=true;state.flags.inventorySkill=true;}
    if(id==='warehouse_afternoon'&&i===0){state.cash+=(state.pendingWage||0);state.pendingWage=0;state.flags.warehouseWork=false;}
    if(id==='warehouse_afternoon'&&i===1) state.flags.stableWorkRequested=true;
    if(id==='warehouse_afternoon'&&i===2) state.flags.returnForTraining=true;
    if(id==='warehouse_afternoon'&&i===3) state.flags.logisticsReferral=true;
    if(id==='warehouse_trial'&&i===0){state.employment=true;state.job='عامل مستودع - تجربة مدفوعة';state.flags.paidTrial=true;}
    if(id==='forklift_training'&&i===1) state.flags.formalEquipmentTraining=true;
    if(id==='logistics_referral'&&i===0) state.flags.logisticsInterview=true;
  };

  const originalBegin=begin;
  $('startBtn').onclick=function(){
    originalBegin();
    if(state&&state.start==='homeless'){
      state.pendingWage=state.pendingWage||0;
      state.nextEventId='social_aid';
      nextEvent();
      save();
    }
  };
  if(state) state.pendingWage=state.pendingWage||0;
})();