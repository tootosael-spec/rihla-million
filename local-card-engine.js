/* محرك البطاقات المحلية التوليدي - رحلة من الشارع إلى المليون
   يعمل دون إنترنت، ويولّد مواقف مركبة من حالة اللاعب وتاريخه.
   لا يغيّر الأرصدة بنفسه؛ نتائج الخيارات تمر عبر pick() الأصلي. */
(function () {
  if (typeof chooseEvent !== 'function' || typeof state === 'undefined') return;

  const scenarios = [
    {id:'basic_need', group:'homeless', tag:'احتياج أساسي', emoji:'🥣', title:'كيف ترتب احتياجك اليوم؟',
      text:'مرّ عليك يوم صعب، وما زالت أمامك احتياجات أساسية يجب ترتيبها قبل التفكير في الخطوة التالية.',
      choices:[
        ['تبحث عن مساعدة موثوقة من جهة اجتماعية',{mood:5,health:3,reputation:2},'وصلت إلى جهة مساعدة وشرحت احتياجك بوضوح. قد لا تُحل كل الأمور فوراً، لكنك عرفت أين تبدأ.','social_aid'],
        ['تبحث عن عمل قصير بأجر واضح',{skill:2,reputation:3,health:-2},'قبلت عملاً قصيراً بعد الاتفاق على المهمة والأجر قبل البدء.','oddjob'],
        ['تسأل شخصاً تثق به عن مكان آمن',{relationships:1,mood:4},'تواصلت مع شخص قدّم لك إرشاداً عملياً ومكاناً أكثر أماناً.','network'],
        ['تؤجل بعض المصاريف وتضع خطة لليوم',{skill:2,mood:1},'رتبت الأولويات وحددت ما لا يمكن تأجيله وما يمكن الانتظار فيه.','debt']
      ]},
    {id:'shelter_choice', group:'homeless', tag:'السكن المؤقت', emoji:'🛏️', title:'مكان للمبيت الليلة',
      text:'اقترب المساء، وأنت بحاجة إلى مكان آمن تستعيد فيه طاقتك. الخيارات المتاحة تختلف في التكلفة والراحة.',
      choices:[
        ['تسأل عن مأوى خيري متاح',{health:7,mood:5},'وجدت جهة تستقبل الحالات بحسب توفر الأماكن، وقضيت الليلة في مكان أكثر أماناً.','social_shelter'],
        ['تشارك غرفة بتكلفة محدودة',{cash:-30,health:5,mood:2},'دفعت مبلغاً بسيطاً مقابل مكان للنوم والاستحمام.','health'],
        ['تطلب من صاحب عمل تأجيل الدفع مقابل المبيت',{reputation:1,relationships:1},'لم يكن العرض مضموناً، لكنك فتحت باب تفاوض محترم مقابل عمل واضح.','oddjob'],
        ['تبقى في مكان عام مضاء وقريب من الناس',{health:-3,mood:-2},'وفرت المال واخترت مكاناً أكثر ظهوراً، لكن راحتك كانت محدودة.','health']
      ]},
    {id:'job_search', group:'jobseeker', tag:'البحث عن عمل', emoji:'📄', title:'إعلان وظيفة بشروط غير مكتملة',
      text:'وجدت إعلاناً عن وظيفة مناسبة جزئياً، لكن تفاصيل الأجر وساعات العمل ليست واضحة بالكامل.',
      choices:[
        ['تتواصل وتسأل عن الأجر والمهام كتابةً',{skill:2,reputation:3},'طلبت التفاصيل قبل الالتزام، وأصبحت لديك صورة أوضح عن العرض.','interview'],
        ['تذهب للمقابلة وتعرض مهاراتك',{reputation:5,skill:2,mood:2},'قدمت نفسك بوضوح وتركت انطباعاً مهنياً جيداً.','job_offer'],
        ['تبحث عن موظف سابق وتسأله عن بيئة العمل',{skill:3,relationships:1},'جمعت معلومات من شخص يعرف طبيعة العمل قبل اتخاذ القرار.','network'],
        ['تتجاوز الإعلان وتبحث عن مجال أنسب',{skill:2,mood:1},'وفرت وقتك لفرصة أقرب إلى مهاراتك وهدفك.','chance']
      ]},
    {id:'employee_pressure', group:'employee', tag:'ضغوط العمل', emoji:'⏱️', title:'تراكم المهام قبل نهاية الدوام',
      text:'تراكمت المهام عليك، وطلب منك المسؤول إنجاز عمل إضافي قبل نهاية الدوام. طريقة تعاملك قد تؤثر في صحتك وسمعتك.',
      choices:[
        ['توضح حجم العمل وتقترح ترتيب الأولويات',{reputation:4,skill:2,mood:2},'ناقشت الأولويات بهدوء، واتفقتم على ما يجب إنجازه أولاً.','career_review'],
        ['تقبل المهمة الإضافية مقابل تعويض واضح',{cash:120,health:-3,reputation:2},'وافقت بعد توضيح المقابل والوقت المطلوب.','employee'],
        ['تطلب مساعدة زميل وتقسمان العمل',{relationships:2,skill:2},'أنجزتما المهمة بتعاون، وتعلمت طريقة أفضل لتوزيع الجهد.','network'],
        ['ترفض العمل الإضافي غير المتفق عليه بأدب',{mood:3,health:2,reputation:1},'حافظت على حدودك المهنية وطلبت الالتزام بساعات العمل المتفق عليها.','health']
      ]},
    {id:'craft_quality', group:'craft', tag:'جودة الحرفة', emoji:'🛠️', title:'عميل يلاحظ عيباً في التنفيذ',
      text:'عاد عميل وأشار إلى مشكلة في جزء من العمل. طريقة معالجتك للموقف قد تحدد إن كان سيعود إليك مرة أخرى.',
      choices:[
        ['تفحص العمل وتصلح الخلل ضمن مسؤوليتك',{skill:4,reputation:5,cash:-35},'راجعت العمل وأصلحت الخلل، واكتسبت خبرة تمنع تكراره.','customers'],
        ['تشرح حدود الاتفاق وتقترح حلاً عادلاً',{reputation:3,skill:2},'وضحت ما يشمله الاتفاق واقترحت تسوية عملية.','network'],
        ['تطلب رأي حرفي أكثر خبرة',{skill:5,relationships:1},'استفدت من رأي خبير وحددت سبب المشكلة.','training'],
        ['تعتذر وتعيد جدولة التسليم',{mood:-1,reputation:1},'تجنبت التسرع وحددت موعداً واقعياً لمعالجة الملاحظة.','craft']
      ]},
    {id:'business_stock', group:'business', tag:'إدارة المشروع', emoji:'🏪', title:'منتج مطلوب بدأ ينفد',
      text:'لاحظت أن منتجاً أساسياً يطلبه العملاء بدأ ينفد، بينما السيولة المتاحة لا تسمح بشراء كل الأصناف.',
      choices:[
        ['تعيد طلب الكمية الأكثر مبيعاً فقط',{cash:-220,assets:160,skill:3},'ركزت على الصنف الأسرع دوراناً وخففت تجميد السيولة.','customers'],
        ['تسأل العملاء عن البدائل التي يقبلونها',{reputation:4,skill:3},'عرفت بدائل مناسبة وحافظت على التواصل مع العملاء.','network'],
        ['تتفاوض مع المورد على دفعة أصغر',{skill:3,reputation:2,cash:-100},'اتفقت على كمية أقل وشروط دفع أوضح.','portfolio'],
        ['تراجع المخزون والمبيعات قبل الشراء',{skill:5,mood:1},'راجعت الأرقام واكتشفت أصنافاً بطيئة الحركة.','portfolio']
      ]},
    {id:'student_path', group:'student', tag:'الحياة الدراسية', emoji:'📚', title:'مشروع دراسي يحتاج فريقاً',
      text:'طُلب منك إنجاز مشروع تطبيقي، ويمكن أن يكون فرصة لبناء مهارة وعلاقات مهنية.',
      choices:[
        ['تتولى التخطيط وتقسيم المهام',{skill:4,reputation:3},'نظمت العمل ووزعت المسؤوليات، وتعلمت إدارة الوقت.','project'],
        ['تتخصص في الجزء العملي الذي تحبه',{skill:6,mood:3},'أنجزت جزءاً تطبيقياً يعكس مهارتك واهتمامك.','training'],
        ['تبحث عن مرشد يراجع الفكرة',{skill:4,relationships:1},'حصلت على ملاحظات ساعدتك على تحسين المشروع.','network'],
        ['تختار نطاقاً أصغر وتنجزه بإتقان',{skill:3,mood:2},'أنجزت نسخة صغيرة مكتملة بدلاً من مشروع واسع غير منتهٍ.','project']
      ]},
    {id:'investor_risk', group:'investor', tag:'إدارة المخاطر', emoji:'📈', title:'تغير مفاجئ في السوق',
      text:'تغيرت مؤشرات السوق في المجال الذي تتابعه. لا توجد معلومة تضمن اتجاه الأسعار، والقرار المتسرع قد يعرّض رأس المال للخطر.',
      choices:[
        ['تراجع حجم المخاطرة وتحتفظ بسيولة للطوارئ',{cash:100,skill:4,mood:2},'قللت تعرضك للمخاطر واحتفظت بمرونة مالية.','portfolio'],
        ['تطلب بيانات إضافية قبل أي قرار',{skill:5,reputation:2},'جمعت معلومات أفضل ولم تتعامل مع التوقعات كأنها حقائق.','chance'],
        ['توزع الاستثمار على أصول مختلفة',{assets:120,skill:3,cash:-180},'وزعت جزءاً من رأس المال، مع بقاء مخاطر السوق قائمة.','invest'],
        ['تنتظر وتراقب دون ضخ أموال جديدة',{mood:2,skill:2},'اخترت الانتظار حتى تتضح المؤشرات أكثر.','portfolio']
      ]},
    {id:'relationship', group:'any', tag:'العلاقات والثقة', emoji:'🤝', title:'شخص يعرض عليك التعاون',
      text:'تعرفت على شخص يقترح تعاوناً قد يفيدكما. لم تتضح بعد مسؤوليات كل طرف أو طريقة تقسيم العائد.',
      choices:[
        ['تبدأ بمهمة صغيرة واتفاق واضح',{relationships:2,reputation:3,skill:2},'اختبرتما التعاون في نطاق محدود قبل أي التزام طويل.','network'],
        ['تطلب توضيح الأدوار والمقابل كتابةً',{skill:3,reputation:2},'وضحتما المسؤوليات وقللتما احتمالات الخلاف.','chance'],
        ['تطلب توصية أو مرجعاً عن خبرته',{skill:2,relationships:1},'تحققت من خبرته قبل مشاركة مواردك أو وقتك.','network'],
        ['تعتذر بلطف لأن التوقيت غير مناسب',{mood:2,reputation:1},'حافظت على العلاقة دون الدخول في التزام لا يناسب ظروفك.','health']
      ]},
    {id:'unexpected_cost', group:'any', tag:'مصروف مفاجئ', emoji:'🧾', title:'مصروف لم يكن في الحسبان',
      text:'ظهر مصروف ضروري لم تخطط له. تحتاج إلى معالجة الموقف دون أن تضع نفسك في التزام أكبر.',
      choices:[
        ['تستخدم جزءاً من الاحتياطي وتعيد بناءه لاحقاً',{cash:-100,skill:2},'غطيت جزءاً من المصروف ووضعت خطة لتعويض الاحتياطي.','debt'],
        ['تتفاوض على مهلة أو دفعات',{skill:3,reputation:1},'طلبت مهلة واضحة وتجنبت وعداً لا تستطيع الوفاء به.','debt'],
        ['تبحث عن دخل إضافي مؤقت',{cash:90,health:-2,skill:1},'حصلت على دخل محدود مقابل وقت وجهد إضافيين.','oddjob'],
        ['تراجع ميزانيتك وتلغي غير الضروري',{cash:35,skill:4,mood:-1},'خفضت بعض المصروفات وأعدت ترتيب أولوياتك.','portfolio']
      ]},
    {id:'health_balance', group:'any', tag:'التوازن والصحة', emoji:'🌿', title:'إرهاق يؤثر في تركيزك',
      text:'لاحظت أن الإرهاق بدأ يؤثر في تركيزك. الاستمرار بنفس الوتيرة قد يسبب أخطاء، لكن لديك التزامات.',
      choices:[
        ['تأخذ استراحة وتعيد جدولة المهام',{health:7,mood:4},'استعدت جزءاً من طاقتك وحددت ما يمكن تأجيله.','health'],
        ['تطلب مساعدة أو توزيعاً أفضل للعمل',{relationships:1,skill:2,mood:2},'خففت الضغط بالتعاون بدلاً من تحمل كل شيء وحدك.','network'],
        ['تنجز الضروري فقط وتؤجل الباقي',{health:3,skill:2},'حافظت على الأساسيات وتجنبت الاستنزاف الكامل.','health'],
        ['تستشير جهة صحية عند استمرار الأعراض',{health:8,cash:-45},'طلبت إرشاداً مناسباً ولم تتجاهل استمرار التعب.','health']
      ]},
    {id:'new_skill', group:'any', tag:'تطوير المهارات', emoji:'🧠', title:'مهارة جديدة مطلوبة في محيطك',
      text:'لاحظت أن مهارة عملية مطلوبة في مجالك. تعلمها يحتاج وقتاً، لكن يمكن أن تفتح لك فرصاً لاحقاً.',
      choices:[
        ['تتعلم من مصدر مجاني وتطبق مشروعاً صغيراً',{skill:6,mood:2,cash:-10},'تعلمت أساسيات المهارة وطبقتها في مهمة صغيرة.','training'],
        ['تطلب من خبير إرشاداً عملياً',{skill:4,relationships:1,reputation:2},'حصلت على توجيه عملي وحددت ما تحتاج إلى إتقانه.','network'],
        ['تخصص وقتاً أسبوعياً للتدريب',{skill:5,health:-1},'بدأت خطة تدريب قابلة للاستمرار بدلاً من التعلم المتقطع.','training'],
        ['تبحث عن فرصة تستخدم فيها مهاراتك الحالية',{reputation:3,skill:1},'بحثت عن فرصة واقعية دون انتظار إتقان كل شيء.','job_offer']
      ]}
  ];

  const originalChooseEvent = chooseEvent;
  const categoryFor = s => {
    if (s.start === 'homeless' && s.housing === 'لا يوجد') return 'homeless';
    if (s.start === 'jobseeker' || (s.start === 'homeless' && !s.employment)) return 'jobseeker';
    if (s.start === 'employee' || s.employment) return 'employee';
    if (s.start === 'craft') return 'craft';
    if (s.start === 'business') return 'business';
    if (s.start === 'student') return 'student';
    if (s.start === 'investor') return 'investor';
    return 'any';
  };

  function chooseLocalCard() {
    const s = state;
    const category = categoryFor(s);
    const history = Array.isArray(s.localCardHistory) ? s.localCardHistory : [];
    const recent = history.slice(-5);
    let candidates = scenarios.filter(x => (x.group === category || x.group === 'any') && !recent.includes(x.id));
    if (!candidates.length) candidates = scenarios.filter(x => x.group === category || x.group === 'any');
    if (!candidates.length) return originalChooseEvent();

    // أولوية للموضوعات التي تناسب وضع اللاعب الحالي.
    if (s.health < 35) candidates.sort((a,b) => (b.id === 'health_balance') - (a.id === 'health_balance'));
    else if (s.debt > 0 || s.cash < 100) candidates.sort((a,b) => (b.id === 'unexpected_cost') - (a.id === 'unexpected_cost'));
    else if (s.skill < 25) candidates.sort((a,b) => (b.id === 'new_skill') - (a.id === 'new_skill'));

    const chosen = candidates[Math.floor(Math.random() * Math.min(candidates.length, 5))];
    const serial = (s.localCardSerial || 0) + 1;
    s.localCardSerial = serial;
    const id = 'local_' + chosen.id + '_' + serial;
    s.localCardHistory = history.concat(chosen.id).slice(-30);

    const opts = chosen.choices.map(([label, effects, result, next]) => [label, {...effects}, result]);
    decisionRoutes[id] = chosen.choices.map(x => x[3]);
    eventDays[id] = chosen.id === 'student_path' ? 2 : 1;

    // لا نسمح بظهور أرقام سالبة في خصائص العلاقات، ولا نخلطها بالنقود.
    const event = {
      id, starts:[s.start], emoji:chosen.emoji, tag:chosen.tag,
      title:chosen.title, text:chosen.text, opts
    };
    return event;
  }

  // بعد استهلاك البطاقات المكتوبة، أو بين البطاقات الأساسية، ننتج مواقف محلية متجددة.
  chooseEvent = function () {
    if (!state) return originalChooseEvent();
    const historyCount = state.eventsDone || 0;
    const shouldGenerate = historyCount >= 3 && (historyCount % 2 === 1 || historyCount > 18);
    if (shouldGenerate) return chooseLocalCard();
    const event = originalChooseEvent();
    if (event && event.id && event.id.startsWith('local_')) return chooseLocalCard();
    return event;
  };

  const originalApply = applyStoryConsequences;
  applyStoryConsequences = function (id, index, result) {
    originalApply(id, index, result);
    if (id && id.startsWith('local_')) {
      const history = state.history || [];
      const record = history[history.length - 1];
      if (record) record.local = true;
      state.flags = state.flags || {};
      if (id.includes('relationship')) state.flags.localRelationshipEvent = true;
      if (id.includes('new_skill')) state.flags.localSkillEvent = true;
      if (id.includes('business_stock')) state.flags.localBusinessEvent = true;
      if (id.includes('investor_risk')) state.flags.localRiskReview = true;
    }
  };
})();
