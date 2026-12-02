'use strict';
/* All site content, in Arabic (ar) and English (en). Every figure comes from the CV or from the dashboards in the portfolio PDF. */

const ME = {
  phone: '+966 56 708 8707', wa: '966567088707',
  email: 'Anas_Mahrous@outlook.com',
  li: 'https://www.linkedin.com/in/anas-mahrous', liText: 'linkedin.com/in/anas-mahrous',
  cv: 'Anas_Mahrous_CV.pdf'
};

const UI = {
  skip: { ar: 'انتقل إلى المحتوى', en: 'Skip to content' },
  brand: { ar: 'أنس محروس', en: 'Anas Mahrous' },
  photo_alt: { ar: 'صورة أنس مالك محروس', en: 'Portrait of Anas Malik Mahrous' },
  nav_label: { ar: 'التنقل الرئيسي', en: 'Main navigation' },
  nav_about: { ar: 'من أنا', en: 'About' },
  nav_impact: { ar: 'الإنجازات', en: 'Results' },
  nav_experience: { ar: 'الخبرات', en: 'Experience' },
  nav_skills: { ar: 'المهارات', en: 'Skills' },
  nav_work: { ar: 'الأعمال', en: 'Work' },
  nav_credentials: { ar: 'الشهادات', en: 'Credentials' },
  nav_services: { ar: 'الخدمات', en: 'Services' },
  nav_contact: { ar: 'تواصل', en: 'Contact' },
  nav_cta: { ar: 'تواصل معي', en: 'Contact me' },
  lang_aria: { ar: 'Switch to English', en: 'التبديل إلى العربية' },
  menu_aria: { ar: 'القائمة', en: 'Menu' },
  name: { ar: 'أنس مالك محروس', en: 'Anas Malik Mahrous' },
  title_line: { ar: 'محلل بيانات | مصمم واجهات UI/UX | ذكاء الأعمال', en: 'Data Analyst | UI/UX Designer | Business Intelligence' },
  kicker: { ar: 'ملف أعمال وتعريف شخصي', en: 'Portfolio and personal profile' },
  h1: { ar: 'أحوّل البيانات إلى قرارات، والأنظمة إلى واجهات واضحة', en: 'I turn data into decisions, and systems into clear interfaces' },
  spec_prefix: { ar: 'أتخصص في', en: 'I specialize in' },
  lede: {
    ar: 'محلل بيانات بخبرة تتجاوز ست سنوات في ذكاء الأعمال والتحول الرقمي. بنيت أكثر من 26 لوحة Power BI تنفيذية، ووحّدت أكثر من 100 مسار عمل، وتابعت أكثر من 50 مشروعاً بنسبة تسليم في الموعد 95%.',
    en: 'Data analyst with 6+ years in business intelligence and digital transformation. I have built 26+ executive Power BI dashboards, standardized 100+ workflows and tracked 50+ projects at a 95% on-time delivery rate.'
  },
  deck_aria: { ar: 'نماذج من لوحات البيانات', en: 'Dashboard samples' },
  prev: { ar: 'السابق', en: 'Previous' },
  next: { ar: 'التالي', en: 'Next' },
  kpi1: { ar: 'سنوات خبرة', en: 'years of experience' },
  kpi2: { ar: 'لوحة Power BI تنفيذية', en: 'executive Power BI dashboards' },
  kpi3: { ar: 'مخطط انسيابي للعمليات', en: 'process flowcharts' },
  kpi4: { ar: 'تسليم مشاريع في الموعد', en: 'on-time project delivery' },

  about_h: { ar: 'من أنا', en: 'About me' },
  about_p1: {
    ar: 'أنا أنس، محلل بيانات ومصمم واجهات وتجربة مستخدم (UI/UX)، بخبرة تزيد على 6 سنوات في تحليل البيانات وذكاء الأعمال (BI) والتحول الرقمي. أعمل بـ Power BI وDAX وSQL ونمذجة البيانات وExcel المتقدم وإعادة هندسة العمليات (BPR)، وأصمم واجهات واضحة وسهلة الاستخدام لكل أنواع الأنظمة، ومنها Odoo ERP.',
    en: "I'm Anas, a data analyst and UI/UX designer with 6+ years of experience in data analysis, business intelligence (BI) and digital transformation. I work with Power BI, DAX, SQL, data modeling, Advanced Excel and business process reengineering (BPR), and I design clear, easy-to-use interfaces for all kinds of systems, Odoo ERP included."
  },
  about_p2: {
    ar: 'بنيت أكثر من 26 لوحة Power BI تنفيذية، ووحّدت أكثر من 100 إجراء عمل، وأتمتُّ متابعة أكثر من 50 مشروعاً بنسبة تسليم في الموعد بلغت 95%. أحمل ماجستير علوم البيانات وتقنية المعلومات، وأحوّل متطلبات الأعمال إلى رؤى قابلة للتنفيذ تدعم التخطيط الاستراتيجي وإدارة الأداء.',
    en: "I have built 26+ executive Power BI dashboards, standardized 100+ workflows, and automated project tracking for 50+ projects with a 95% on-time delivery rate. I hold a Master's degree in Data Science & IT, and I turn business requirements into actionable insights for strategic planning and performance management."
  },

  impact_h: { ar: 'إنجازات بأرقام من واقع العمل', en: 'Results in numbers, from real work' },
  impact_p: { ar: 'اختر جهة العمل لتعرض إنجازاتها.', en: 'Pick an employer to see its results.' },
  imp_filter_aria: { ar: 'جهة العمل', en: 'Employer' },
  imp_all: { ar: 'كل الجهات', en: 'All employers' },
  imp_n: { ar: '{n} إنجازات', en: '{n} results' },
  view_table: { ar: 'عرض كجدول', en: 'View as table' },
  view_chart: { ar: 'عرض كرسم', en: 'View as chart' },
  now: { ar: 'الآن', en: 'Now' },
  present: { ar: 'الآن', en: 'Present' },
  t_role: { ar: 'الدور', en: 'Role' },
  t_org: { ar: 'الجهة', en: 'Organization' },
  t_from: { ar: 'من', en: 'From' },
  t_to: { ar: 'إلى', en: 'To' },
  t_dur: { ar: 'المدة', en: 'Duration' },
  t_cert: { ar: 'الشهادة', en: 'Certificate' },
  t_cat: { ar: 'المجال', en: 'Field' },
  t_date: { ar: 'التاريخ', en: 'Date' },

  exp_h: { ar: 'الخبرات المهنية', en: 'Professional experience' },
  exp_p: { ar: 'من إدخال البيانات إلى لوحات المؤشرات التنفيذية. افتح كل خبرة لقراءة إنجازاتها.', en: 'From data entry to executive KPI dashboards. Open any role to read its achievements.' },
  exp_more: { ar: 'عرض الإنجازات', en: 'Show achievements' },
  exp_less: { ar: 'إخفاء الإنجازات', en: 'Hide achievements' },

  sk_h: { ar: 'المهارات', en: 'Skills' },
  sk_p: { ar: 'اختر مجالاً، ثم اضغط على أي مهارة لترى أين استخدمتها.', en: 'Pick a field, then select any skill to see where I used it.' },
  sk_legend: { ar: 'النقاط تعدّ ما يدعم المهارة من خبرات وشهادات وأعمال.', en: 'Dots count the experience, certificates and work that back each skill.' },
  sk_count: { ar: '{n} مهارات', en: '{n} skills' },
  sk_items: { ar: '{n} من الأدلة', en: '{n} pieces of evidence' },
  sk_where: { ar: 'أين ظهرت هذه المهارة', en: 'Where this skill shows up' },
  sk_fallback: { ar: 'مهارة ضمن مجموعة «{g}». أقرب الأمثلة على تطبيقها:', en: 'Part of the "{g}" group. Closest examples of it in practice:' },
  sk_see_work: { ar: 'شاهد اللوحات', en: 'See the dashboards' },
  ev_work: { ar: 'خبرة', en: 'Experience' },
  ev_cert: { ar: 'شهادة', en: 'Certificate' },
  ev_proj: { ar: 'أعمال', en: 'Portfolio' },

  work_h: { ar: 'معرض الأعمال', en: 'Dashboard portfolio' },
  work_p: { ar: '19 لوحة بيانات من مشاريع مختلفة، أصمم فيها المؤشرات والخرائط والفلاتر بما يخدم قرار الإدارة.', en: '19 dashboards from different projects, with KPIs, maps and filters designed around what management needs to decide.' },
  work_priv: { ar: 'نفيدكم بأن هذه اللوحات للاطلاع على أسلوب التصميم والتحليل فقط، وبياناتها سرية ولا يُعتدّ بها كأرقام رسمية. وحفاظاً على هذه السرية أُخفيت شعارات الجهات منها.', en: 'Please note that these dashboards are shown only to demonstrate design and analysis style. Their data is confidential and should not be taken as official figures. To protect that confidentiality, organization logos have been removed from them.' },
  work_search: { ar: 'ابحث في اللوحات', en: 'Search dashboards' },
  work_filter_aria: { ar: 'تصنيف اللوحات', en: 'Dashboard category' },
  work_all: { ar: 'الكل', en: 'All' },
  work_count: { ar: '{n} من {t} لوحة', en: '{n} of {t} dashboards' },
  work_none: { ar: 'لا توجد لوحات مطابقة. جرّب كلمة أخرى أو اختر «الكل».', en: 'No dashboards match. Try another word or choose "All".' },
  work_more: { ar: 'عرض المزيد من اللوحات ({n})', en: 'Show more dashboards ({n})' },
  work_cue: { ar: 'عرض', en: 'View' },
  close: { ar: 'إغلاق', en: 'Close' },

  cred_h: { ar: 'الشهادات والتعليم', en: 'Certifications and education' },
  cred_p: { ar: 'تعليم أكاديمي في نظم المعلومات وعلوم البيانات، وشهادات مهنية في البيانات وتحليل الأعمال والذكاء الاصطناعي والتقنية.', en: 'Academic degrees in information systems and data science, plus professional certificates in data, business analysis, AI and IT.' },
  cert_filter_aria: { ar: 'مجال الشهادة', en: 'Certificate field' },
  cert_h: { ar: 'الشهادات عبر السنوات', en: 'Certificates by year' },
  cert_all: { ar: 'كل المجالات', en: 'All fields' },
  cert_sub: { ar: '{n} من {t} شهادة. كل مربع شهادة واحدة.', en: '{n} of {t} certificates. Each square is one certificate.' },
  cert_note: { ar: 'عناوين الشهادات بصيغتها الرسمية بالإنجليزية.', en: 'Certificate titles are shown as issued.' },
  edu_msc: { ar: 'ماجستير علوم البيانات وتقنية المعلومات', en: 'Master of Data Science & Information Technology' },
  edu_msc_o: { ar: 'الجامعة الأوروبية الدولية، باريس، فرنسا', en: 'European International University, Paris, France' },
  edu_bsc: { ar: 'بكالوريوس نظم المعلومات الإدارية', en: 'Bachelor of Management Information Systems (MIS)' },
  edu_bsc_o: { ar: 'كلية ينبع الجامعية، المملكة العربية السعودية', en: 'Yanbu University College, Saudi Arabia' },
  edu_certs: { ar: 'شهادة مهنية', en: 'professional certificates' },
  edu_certs_o: { ar: 'من 2019 إلى 2026', en: 'from 2019 to 2026' },
  lang_ar: { ar: 'العربية: لغة أم', en: 'Arabic: native' },
  lang_en: { ar: 'الإنجليزية: مهنية (شهادة LAL English، الولايات المتحدة، 2020)', en: 'English: professional (LAL English Certificate, USA, 2020)' },

  srv_h: { ar: 'الخدمات', en: 'Services' },
  srv_p: { ar: 'أقدّم هذه الخدمات للجهات والفرق. اختر ما يناسبك وأرسل طلبك مباشرة.', en: 'I offer these services to organizations and teams. Pick what fits and send your request directly.' },
  srv_cta_t: { ar: 'لديك مشروع أو فكرة؟', en: 'Have a project or an idea?' },
  srv_cta_d: { ar: 'اكتب لي ما تحتاجه وأردّ عليك بخطوات واضحة.', en: 'Tell me what you need and I will reply with clear next steps.' },
  srv_cta_b: { ar: 'تواصل معي', en: 'Contact me' },
  srv_request: { ar: 'اطلب هذه الخدمة', en: 'Request this service' },
  steps_h: { ar: 'كيف يسير المشروع', en: 'How a project runs' },

  ct_h: { ar: 'للتواصل', en: 'Contact' },
  ct_p: { ar: 'أقدّم خدمات تحليل البيانات ولوحات المؤشرات وتصميم واجهات الأنظمة (UI/UX) وتحسين العمليات. اختر ما تحتاجه واكتب رسالتك، ثم أرسلها عبر واتساب أو البريد.', en: 'I offer data analysis, KPI dashboards, system interface design (UI/UX) and process improvement. Pick what you need, write your message, then send it by WhatsApp or email.' },
  ct_wa_note: { ar: 'أسرع طريقة للتواصل', en: 'Fastest way to reach me' },
  ct_step1: { ar: 'ما الذي تحتاجه؟', en: 'What do you need?' },
  ct_step2: { ar: 'بياناتك', en: 'Your details' },
  ct_step3: { ar: 'رسالتك', en: 'Your message' },
  ct_bubble: { ar: 'هكذا ستصل رسالتك', en: 'How your message will arrive' },
  ct_email: { ar: 'البريد الإلكتروني', en: 'Email' },
  ct_phone: { ar: 'الجوال', en: 'Phone' },
  ct_wa: { ar: 'واتساب', en: 'WhatsApp' },
  ct_li: { ar: 'لينكدإن', en: 'LinkedIn' },
  ct_cv: { ar: 'السيرة الذاتية', en: 'Resume' },
  ct_cv_v: { ar: 'ملف PDF من صفحتين', en: 'PDF, 2 pages' },
  cv_dl: { ar: 'تحميل السيرة الذاتية', en: 'Download resume' },
  cv_dl_short: { ar: 'تحميل', en: 'Download' },
  cv_saved: { ar: 'تم تجهيز السيرة الذاتية', en: 'Resume saved' },
  cv_fail: { ar: 'تعذّر التحميل المباشر. سيُفتح الملف في صفحة جديدة.', en: 'Direct download failed. The file opens in a new tab.' },
  cv_aria: { ar: 'تحميل السيرة الذاتية PDF', en: 'Download resume PDF' },
  see_work: { ar: 'شاهد الأعمال', en: 'See the work' },
  copy: { ar: 'نسخ', en: 'Copy' },
  open: { ar: 'فتح', en: 'Open' },
  copied: { ar: 'تم النسخ', en: 'Copied' },
  copy_fail: { ar: 'تعذّر النسخ. حدّد النص وانسخه يدوياً.', en: 'Could not copy. Select the text and copy it manually.' },
  form_h: { ar: 'اكتب رسالتك', en: 'Write your message' },
  form_aud_aria: { ar: 'ما الذي تحتاجه', en: 'What you need' },
  f_name: { ar: 'الاسم', en: 'Name' },
  f_contact: { ar: 'البريد أو رقم الجوال', en: 'Email or phone' },
  f_msg: { ar: 'الرسالة', en: 'Message' },
  f_msg_ph: { ar: 'اكتب تفاصيل طلبك هنا', en: 'Write the details of your request here' },
  f_preview: { ar: 'معاينة الرسالة', en: 'Message preview' },
  f_mail: { ar: 'البريد', en: 'Email' },
  f_call: { ar: 'اتصال', en: 'Call' },
  f_lead: { ar: 'اكتب بياناتك ورسالتك، ثم اختر طريقة التواصل.', en: 'Add your details and message, then choose how to reach me.' },
  f_send: { ar: 'أرسلها عبر', en: 'Send it by' },
  m_hello: { ar: 'مرحباً أنس،', en: 'Hello Anas,' },
  mail_subject: { ar: 'تواصل من موقع ملف الأعمال', en: 'Message from your portfolio site' },
  f_wa: { ar: 'واتساب', en: 'WhatsApp' },
  f_copy: { ar: 'نسخ الرسالة', en: 'Copy message' },
  f_fine: { ar: 'واتساب والبريد يفتحان رسالتك جاهزة للإرسال، والاتصال يفتح الرقم مباشرة.', en: 'WhatsApp and email open your message ready to send. Call dials the number directly.' },
  f_ph_msg: { ar: '[اكتب تفاصيل طلبك هنا]', en: '[Write the details of your request here]' },
  aud_project: { ar: 'مشروع تحليل بيانات', en: 'Data analysis project' },
  aud_consult: { ar: 'استشارة وتحسين عمليات', en: 'Consulting and process improvement' },
  aud_other: { ar: 'استفسار آخر', en: 'Other inquiry' },
  intro_project: { ar: 'مرحباً أنس، أحتاج مساعدة في مشروع تحليل بيانات.', en: 'Hello Anas, I need help with a data analysis project.' },
  intro_consult: { ar: 'مرحباً أنس، أرغب في استشارة بخصوص تحسين العمليات وسير العمل.', en: 'Hello Anas, I would like advice on improving our processes and workflows.' },
  intro_other: { ar: 'مرحباً أنس، لدي استفسار.', en: 'Hello Anas, I have a question.' },
  m_name: { ar: 'الاسم', en: 'Name' },
  m_contact: { ar: 'للتواصل', en: 'Contact' },
  sk_all: { ar: 'كل المهارات', en: 'All skills' },
  story_play: { ar: 'مرّر لتشاهد', en: 'Scroll to play' },
  work_read: { ar: 'اقرأ المزيد', en: 'Read more' },
  work_similar: { ar: 'اطلب لوحة مشابهة', en: 'Request a similar dashboard' },
  similar_msg: { ar: 'أرغب في لوحة مشابهة لـ «{t}».', en: 'I would like a dashboard similar to "{t}".' },
  cert_issued: { ar: 'تاريخ الإصدار', en: 'Issued' },
  cert_field: { ar: 'المجال', en: 'Field' },
  cert_of: { ar: 'شهادة {i} من {n}', en: 'Certificate {i} of {n}' },
  cert_open: { ar: 'عرض تفاصيل الشهادة', en: 'View certificate details' },
  ct_email_sub: { ar: 'راسلني في أي وقت', en: 'Email me anytime' },
  ct_li_sub: { ar: 'تواصل معي واطّلع على خبراتي', en: 'Connect and see my experience' },
  ct_phone_sub: { ar: 'اضغط لنسخ الرقم', en: 'Tap to copy the number' },
  ct_start: { ar: 'ابدأ محادثة', en: 'Start a conversation' },
  ft_label: { ar: 'الخطوة التالية', en: 'The next step' },
  ft_l1: { ar: 'لنحوّل', en: "Let's turn" },
  ft_l2: { ar: 'بياناتك إلى', en: 'your data into' },
  ft_l3: { ar: 'قرارات واضحة.', en: 'clear decisions.' },
  ft_p: { ar: 'البيانات الجيدة والواجهات الجيدة يجب أن تكون واضحة وسهلة الاستخدام. أبني لوحات وواجهات أنظمة ونماذج بيانات تساعد جهتك على اتخاذ قرار أسرع وأدق.', en: 'Good data and good interfaces should be clear and easy to use. I build dashboards, system interfaces, data models and procedures that help your organization decide faster and better.' },
  ft_nav: { ar: 'التنقل', en: 'Navigation' },
  ft_build: { ar: 'ما أقدّمه', en: 'What I deliver' },
  ft_social: { ar: 'حساباتي', en: 'Find me' },
  menu_close: { ar: 'إغلاق القائمة', en: 'Close menu' },
  loading: { ar: 'جارٍ التحميل', en: 'Loading' },
  srv_see: { ar: 'الخدمات التي أقدمها', en: 'Services I offer' },
  badge_hint: { ar: 'اسحب البطاقة، واضغط عليها لتقلبها', en: 'Drag the card. Tap it to flip.' },
  badge_aria: { ar: 'بطاقة تعريف أنس محروس. اضغط لقلبها', en: 'Anas Mahrous ID card. Press to flip it.' },
  qr_scan: { ar: 'امسح الرمز لزيارة ملف أعمالي', en: 'Scan to visit my portfolio' },
  to_top: { ar: 'العودة للأعلى', en: 'Back to top' },
  foot: { ar: '© 2026 أنس مالك محروس. المملكة العربية السعودية.', en: '© 2026 Anas Malik Mahrous. Saudi Arabia.' }
};

/* Hero panel: one message, services first */
const AUD = {
  main: {
    p: { ar: 'أحوّل متطلبات جهتك إلى لوحات تفاعلية ونماذج بيانات وتقارير يمكن الاعتماد عليها.', en: 'I turn your requirements into interactive dashboards, data models and reports you can rely on.' },
    facts: [
      { ar: 'لوحات Power BI بنماذج بيانات وصياغة DAX', en: 'Power BI dashboards with data models and DAX' },
      { ar: 'توثيق العمليات والمؤشرات ومسارات العمل', en: 'Documented processes, KPIs and workflows' },
      { ar: 'تسليم مع إجراءات تشغيل قياسية موثّقة', en: 'Delivery with documented standard operating procedures' }
    ],
    a: { href: '#contact', aud: 'project', t: { ar: 'تواصل معي', en: 'Contact me' } },
    b: { href: '#services', t: { ar: 'الخدمات التي أقدمها', en: 'Services I offer' } }
  }
};

const TYPED = {
  ar: ['محلل بيانات', 'مصمم واجهات وتجربة مستخدم UI/UX', 'مطوّر لوحات Power BI', 'محلل أعمال وعمليات'],
  en: ['Data Analyst', 'UI/UX Designer', 'Power BI Developer', 'Business and Process Analyst']
}

const FACTS = [
  { k: { ar: 'الدور الحالي', en: 'Current role' }, v: { ar: 'محلل بيانات ومصمم جرافيك', en: 'Data Analyst & Graphic Designer' }, s: { ar: 'KAWAQF، منذ ديسمبر 2020', en: 'KAWAQF, since December 2020' } },
  { k: { ar: 'التخصص', en: 'Specialty' }, v: { ar: 'تحليل البيانات وتصميم الواجهات UI/UX', en: 'Data analysis and UI/UX design' }, s: { ar: 'واجهات منسّقة لكل أنواع الأنظمة والمنصات', en: 'Consistent interfaces for every kind of system and platform' } },
  { k: { ar: 'الموقع', en: 'Location' }, v: { ar: 'المملكة العربية السعودية', en: 'Saudi Arabia' } },
  { k: { ar: 'التعليم', en: 'Education' }, v: { ar: 'ماجستير علوم البيانات وتقنية المعلومات', en: "Master's in Data Science & IT" }, s: { ar: 'وبكالوريوس نظم المعلومات الإدارية', en: "and a Bachelor's in Management Information Systems" } },
  { k: { ar: 'اللغات', en: 'Languages' }, v: { ar: 'العربية لغة أم', en: 'Arabic (native)' }, s: { ar: 'والإنجليزية بمستوى مهني', en: 'English (professional)' } },
  { k: { ar: 'الشهادات', en: 'Certificates' }, v: { ar: '13 شهادة مهنية', en: '13 professional certificates' }, s: { ar: 'في البيانات وتحليل الأعمال والتقنية', en: 'in data, business analysis and IT' } }
];

const PILLARS = [
  { ic: 'chart', t: { ar: 'ذكاء الأعمال والتقارير', en: 'Business intelligence and reporting' },
    d: { ar: 'لوحات مؤشرات تنفيذية وتقارير ميزانيات وأداء، مبنية على نماذج بيانات دقيقة.', en: 'Executive KPI dashboards plus budget and performance reports, built on accurate data models.' },
    tags: ['Power BI', 'DAX', 'SQL', 'Excel'] },
  { ic: 'flow', t: { ar: 'تحليل الأعمال وتحسين العمليات', en: 'Business analysis and process improvement' },
    d: { ar: 'من جمع المتطلبات إلى رسم المخططات الانسيابية وتوثيق الإجراءات وتوحيدها.', en: 'From requirements gathering to flowcharts, then documenting and standardizing procedures.' },
    tags: ['BPR', 'SOP', { ar: 'مخططات انسيابية', en: 'Flowcharts' }] },
  { ic: 'layout', t: { ar: 'تصميم الواجهات وتجربة المستخدم', en: 'UI/UX design' },
    d: { ar: 'واجهات منسّقة وسهلة الاستخدام لكل أنواع الأنظمة، من لوحات البيانات إلى المنصات وأنظمة ERP.', en: 'Consistent, easy-to-use interfaces for every kind of system, from dashboards to platforms and ERP.' },
    tags: ['UI/UX', { ar: 'واجهات الأنظمة', en: 'System interfaces' }, 'HTML / CSS / JS'] }
];

const ORG = {
  kw: { s: { ar: 'KAWAQF', en: 'KAWAQF' }, f: { ar: 'KAWAQF، وقف الملك عبدالله بن عبدالعزيز لوالديه', en: 'KAWAQF, King Abdullah Bin Abdulaziz Endowment for His Parents' } },
  mda: { s: { ar: 'هيئة تطوير المدينة المنورة', en: 'Madinah Region Development Authority' }, f: { ar: 'هيئة تطوير منطقة المدينة المنورة', en: 'Madinah Region Development Authority' } },
  rc: { s: { ar: 'الهيئة الملكية بينبع', en: 'Royal Commission at Yanbu' }, f: { ar: 'الهيئة الملكية بينبع', en: 'Royal Commission at Yanbu' } },
  rt: { s: { ar: 'Retouch', en: 'Retouch' }, f: { ar: 'فرع Retouch', en: 'Retouch Branch' } }
};

/* Impact tiles. ring = a rate shown as a ring; dec = decimals */
const TILES = [
  { id: 'kw1', org: 'kw', n: 26, sfx: '+', t: { ar: 'لوحة Power BI تفاعلية', en: 'interactive Power BI dashboards' }, d: { ar: 'بنيتها بـ DAX ونمذجة البيانات لمتابعة مؤشرات الجهة ودعم قرارات الإدارة التنفيذية.', en: 'Built with DAX and data modeling to track organizational KPIs and support executive decisions.' } },
  { id: 'kw2', org: 'kw', n: 103, sfx: '+', t: { ar: 'مخطط انسيابي متعدد الإدارات', en: 'cross-functional flowcharts' }, d: { ar: 'لرسم مسارات العمل وتوثيقها وتوحيدها وتقليل أوجه القصور في الإجراءات.', en: 'To map, document and standardize workflows and reduce process inefficiencies.' } },
  { id: 'kw3', org: 'kw', n: 100, sfx: '+', t: { ar: 'إجراء عمل داخل Odoo ERP', en: 'processes streamlined in Odoo ERP' }, d: { ar: 'خصّصت النظام لتبسيط إجراءات الجهة وربطها ببعضها.', en: "Customized the system to streamline the organization's processes and integrate them." } },
  { id: 'kw4', org: 'kw', n: 95, sfx: '%', ring: true, t: { ar: 'تسليم في الموعد', en: 'on-time delivery' }, d: { ar: 'متابعة وأتمتة سير العمل لأكثر من 50 مشروعاً في Asana.', en: 'Project tracking and workflow automation for 50+ projects in Asana.' } },
  { id: 'md1', org: 'mda', n: 40, sfx: '%', dir: 'up', t: { ar: 'مكاسب في الكفاءة', en: 'efficiency gains' }, d: { ar: 'من تحليل العمليات في أكثر من 6 إدارات وتنفيذ التحسينات.', en: 'From analyzing operations across 6+ departments and implementing improvements.' } },
  { id: 'md2', org: 'mda', n: 50, sfx: '+', t: { ar: 'مشروعاً في لوحات مالية', en: 'projects in financial dashboards' }, d: { ar: 'لوحات Power BI تتابع الميزانيات والمصروفات بدقة كاملة.', en: 'Power BI dashboards tracking budgets and expenses with full accuracy.' } },
  { id: 'md3', org: 'mda', n: 46, sfx: '+', t: { ar: 'عملية رئيسية في دليل التشغيل', en: 'core processes in the operations manual' }, d: { ar: 'دليل موحّد تدعمه مخططات انسيابية بين الإدارات.', en: 'A standardized manual backed by cross-functional flowcharts.' } },
  { id: 'rc1', org: 'rc', n: 2000, sfx: '+', t: { ar: 'ملف ورقي تمت أرشفته رقمياً', en: 'paper files digitized' }, d: { ar: 'نظام أرشفة رقمية بنيته من الصفر للملفات الورقية.', en: 'A digital archiving system for the paper files.' } },
  { id: 'rc2', org: 'rc', n: 80, sfx: '%', dir: 'down', t: { ar: 'تقليل في زمن استرجاع الملفات', en: 'reduction in file retrieval time' }, d: { ar: 'نتيجة الانتقال من الأرشيف الورقي إلى الرقمي.', en: 'The result of moving from the paper archive to the digital one.' } },
  { id: 'rc3', org: 'rc', n: 100, sfx: '%', ring: true, t: { ar: 'معدل إتمام التدريب', en: 'training completion rate' }, d: { ar: 'إشراف على أكثر من 30 طالباً في برامج التدريب التعاوني.', en: 'Supervised 30+ students across cooperative training programs.' } },
  { id: 'rc4', org: 'rc', n: 150, sfx: '+', t: { ar: 'طلب ابتعاث تمت معالجته', en: 'scholarship applications processed' }, d: { ar: 'وفق معايير القبول والتوثيق بالكامل.', en: 'In full compliance with admission and documentation standards.' } },
  { id: 'rt1', org: 'rt', n: 8, sfx: '+', t: { ar: 'لوحات Excel للمبيعات', en: 'Excel sales dashboards' }, d: { ar: 'لمتابعة الأداء عبر أكثر من 20 خط منتجات.', en: 'Tracking performance across 20+ product lines.' } },
  { id: 'rt2', org: 'rt', n: 35, sfx: '%', dir: 'up', t: { ar: 'ربحية أعلى للمنتجات الأفضل', en: 'higher profitability for top products' }, d: { ar: 'حددها تحليل المبيعات، مع رصد الفروع الأضعف أداءً.', en: 'Identified through sales analysis, which also flagged underperforming branches.' } },
  { id: 'rt3', org: 'rt', n: 99.5, dec: 1, sfx: '%', ring: true, t: { ar: 'دقة إدخال البيانات', en: 'data entry accuracy' }, d: { ar: 'عبر أكثر من 5,000 سجل مبيعات في قواعد بيانات الشركة.', en: 'Across 5,000+ sales records in company databases.' } }
];

/* Timeline: [year, month] */
const ROWS = [
  { id: 'kw', type: 'work', org: 'kw', s: [2020, 12], e: null, role: { ar: 'محلل بيانات ومصمم جرافيك', en: 'Data Analyst & Graphic Designer' } },
  { id: 'mda', type: 'work', org: 'mda', s: [2020, 8], e: [2020, 12], role: { ar: 'مهندس بحث وتطوير', en: 'Research & Development Engineer' } },
  { id: 'rc', type: 'work', org: 'rc', s: [2019, 9], e: [2020, 1], role: { ar: 'مشرف تدريب تعاوني ونظم معلومات إدارية', en: 'Cooperative Training Supervisor & MIS' } },
  { id: 'rt', type: 'work', org: 'rt', s: [2017, 3], e: [2019, 1], role: { ar: 'مشرف إدخال بيانات', en: 'Data Entry Supervisor' } },
  { id: 'msc', type: 'edu', s: [2024, 9], e: [2026, 4], role: { ar: 'ماجستير علوم البيانات وتقنية المعلومات', en: 'Master of Data Science & IT' }, orgText: { ar: 'الجامعة الأوروبية الدولية، باريس', en: 'European International University, Paris' } },
  { id: 'bsc', type: 'edu', s: [2015, 1], e: [2020, 2], role: { ar: 'بكالوريوس نظم المعلومات الإدارية', en: 'Bachelor of Management Information Systems' }, orgText: { ar: 'كلية ينبع الجامعية', en: 'Yanbu University College' } }
];

const EXPERIENCE = [
  { row: 'kw', tools: ['Power BI', 'DAX', 'UI/UX', 'HTML / CSS / JS', 'Odoo ERP', 'Asana'], open: true,
    b: [
      { ar: 'بنيت أكثر من 26 لوحة Power BI تفاعلية باستخدام DAX ونمذجة البيانات لمتابعة مؤشرات الجهة، مع ضمان دقة البيانات ودعم قرارات الإدارة التنفيذية.', en: 'Built 26+ interactive Power BI dashboards using DAX and data modeling to track organizational KPIs, ensuring data accuracy and enabling data-driven executive decisions.' },
      { ar: 'صممت أكثر من 103 مخططات انسيابية متعددة الإدارات لرسم مسارات العمل وتوثيقها وتوحيدها، وتقليل أوجه القصور في الإجراءات.', en: 'Designed 103+ cross-functional flowcharts to map, document and standardize workflows, reducing process inefficiencies.' },
      { ar: 'خصصت نظام Odoo ERP لتبسيط أكثر من 100 إجراء في الجهة وربطها ببعضها.', en: 'Customized the Odoo ERP system to streamline and integrate 100+ organizational processes.' },
      { ar: 'قدت متابعة المشاريع وأتمتة سير العمل لأكثر من 50 مشروعاً في Asana بنسبة تسليم في الموعد بلغت 95%.', en: 'Led project tracking and workflow automation for 50+ projects in Asana, achieving 95% on-time delivery.' },
      { ar: 'طورت موقع الجهة وتصميمه الأمامي بما يدعم أهداف التحول الرقمي.', en: "Enhanced the organization's website and front-end design to support digital transformation goals." }
    ] },
  { row: 'mda', tools: ['Power BI', 'Flowcharts', 'Financial reports'],
    b: [
      { ar: 'حللت العمليات في أكثر من 6 إدارات ونفذت تحسينات حققت مكاسب في الكفاءة بنسبة 40%.', en: 'Analyzed operations across 6+ departments and implemented improvements delivering 40% efficiency gains.' },
      { ar: 'أنشأت لوحات Power BI مالية تتابع ميزانيات ومصروفات أكثر من 50 مشروعاً بدقة كاملة.', en: 'Created Power BI financial dashboards tracking budgets and expenses for 50+ projects with full accuracy.' },
      { ar: 'أعددت تقارير تحليلية متقدمة للمراقب المالي لدعم التخطيط الاستراتيجي المبني على البيانات.', en: 'Produced advanced analytical reports for the Financial Controller to support data-driven strategic planning.' },
      { ar: 'طورت مخططات انسيابية بين الإدارات ودليل تشغيل موحّداً يغطي أكثر من 46 عملية رئيسية.', en: 'Developed cross-functional flowcharts and a standardized operations manual covering 46+ core processes.' }
    ] },
  { row: 'rc', tools: ['MIS', 'Digital archiving'],
    b: [
      { ar: 'بنيت نظام أرشفة رقمية حوّل أكثر من 2,000 ملف ورقي إلى ملفات رقمية وقلّل زمن الاسترجاع بنسبة 80%.', en: 'Built a digital archiving system that digitized 2,000+ paper files, cutting retrieval time by 80%.' },
      { ar: 'أشرفت على أكثر من 30 طالباً في برامج التدريب التعاوني بنسبة إتمام 100%.', en: 'Supervised 30+ students across cooperative training programs, achieving a 100% completion rate.' },
      { ar: 'عالجت أكثر من 150 طلب ابتعاث وفق معايير القبول والتوثيق.', en: 'Processed 150+ scholarship applications in full compliance with admission and documentation standards.' }
    ] },
  { row: 'rt', tools: ['Excel', 'Sales analysis'],
    b: [
      { ar: 'صممت أكثر من 8 لوحات Excel لمتابعة أداء المبيعات عبر أكثر من 20 خط منتجات.', en: 'Designed 8+ Excel dashboards to track sales performance across 20+ product lines.' },
      { ar: 'حللت بيانات المبيعات لتحديد المنتجات الأعلى ربحية (أعلى بنسبة 35%) والفروع الأضعف أداءً.', en: 'Analyzed sales data to identify top products (35% higher profitability) and underperforming branches.' },
      { ar: 'أدخلت ونظمت أكثر من 5,000 سجل مبيعات في قواعد بيانات الشركة بدقة 99.5%.', en: 'Entered and organized 5,000+ sales records in company databases with 99.5% accuracy.' }
    ] }
];

/* Skills, grouped as in the CV. ev = evidence ids */
const SKILL_GROUPS = [
  { id: 'bi', t: { ar: 'تحليل البيانات وذكاء الأعمال', en: 'Data analysis and BI' }, fb: ['kw_dash', 'mda_fin'], skills: [
    { n: 'Power BI', ev: ['kw_dash', 'mda_fin', 'cert_pbi', 'portfolio'] },
    { n: 'DAX', ev: ['kw_dash', 'cert_pbi'] },
    { n: 'Power Query', ev: ['kw_dash', 'cert_pbi'] },
    { n: 'SQL', ev: [] },
    { n: { ar: 'نمذجة البيانات', en: 'Data modeling' }, ev: ['kw_dash', 'cert_pbi'] },
    { n: { ar: 'تصور البيانات', en: 'Data visualization' }, ev: ['portfolio', 'kw_dash'] },
    { n: { ar: 'لوحات المؤشرات وتقارير KPI', en: 'Dashboards and KPI reporting' }, ev: ['portfolio', 'kw_dash', 'mda_fin', 'ret_dash'] },
    { n: { ar: 'Excel المتقدم', en: 'Advanced Excel' }, ev: ['ret_dash', 'ret_sales', 'ret_entry'] },
    { n: 'Microsoft Office', ev: [] },
    { n: { ar: 'التحليلات المدعومة بالذكاء الاصطناعي', en: 'AI-assisted analytics' }, ev: ['cert_ai'] },
    { n: { ar: 'سرد القصص بالبيانات', en: 'Data storytelling' }, ev: ['portfolio', 'mda_rep'] }
  ] },
  { id: 'web', t: { ar: 'التصميم وتجربة المستخدم (UI/UX)', en: 'Design and UI/UX' }, fb: ['portfolio', 'kw_web'], skills: [
    { n: { ar: 'تصميم واجهات المستخدم (UI)', en: 'User interface design (UI)' }, ev: ['portfolio', 'kw_web'] },
    { n: { ar: 'تجربة المستخدم (UX)', en: 'User experience (UX)' }, ev: [] },
    { n: { ar: 'النماذج الأولية والإطارات السلكية', en: 'Wireframing and prototyping' }, ev: [] },
    { n: { ar: 'تنسيق الواجهات وأنظمة التصميم', en: 'Layout and design systems' }, ev: ['portfolio'] },
    { n: { ar: 'واجهات الأنظمة وERP، ومنها Odoo', en: 'System and ERP interfaces, Odoo included' }, ev: ['kw_odoo'] },
    { n: { ar: 'تطوير الواجهات (HTML, CSS, JavaScript)', en: 'Front-end build (HTML, CSS, JavaScript)' }, ev: ['kw_web', 'cert_web'] },
    { n: { ar: 'تصميم التقارير والإنفوجرافيك', en: 'Report and infographic design' }, ev: ['kw_role', 'cert_gd'] },
    { n: { ar: 'التصميم الجرافيكي', en: 'Graphic design' }, ev: ['kw_role', 'cert_gd'] },
    { n: { ar: 'مونتاج الفيديو', en: 'Video editing' }, ev: [] },
    { n: 'Adobe Creative Suite', ev: ['kw_role', 'cert_gd'] },
    { n: 'Canva', ev: ['kw_role'] }
  ] },
  { id: 'ba', t: { ar: 'تحليل الأعمال وتحسين العمليات', en: 'Business analysis and process improvement' }, fb: ['kw_flow', 'mda_ops'], skills: [
    { n: { ar: 'جمع المتطلبات', en: 'Requirements gathering' }, ev: ['cert_ba', 'mda_ops'] },
    { n: { ar: 'إعادة هندسة العمليات (BPR)', en: 'Business process reengineering (BPR)' }, ev: ['cert_ba', 'kw_flow', 'mda_ops'] },
    { n: { ar: 'رسم العمليات', en: 'Process mapping' }, ev: ['kw_flow', 'mda_ops'] },
    { n: { ar: 'مخططات انسيابية متعددة الإدارات', en: 'Cross-functional flowcharts' }, ev: ['kw_flow', 'mda_ops'] },
    { n: { ar: 'توثيق إجراءات العمل (SOP)', en: 'SOP documentation' }, ev: ['mda_ops', 'kw_flow'] },
    { n: { ar: 'أتمتة سير العمل', en: 'Workflow automation' }, ev: ['kw_asana', 'kw_odoo'] }
  ] },
  { id: 'sys', t: { ar: 'الأنظمة وإدارة المشاريع', en: 'Systems and project management' }, fb: ['kw_odoo', 'kw_asana'], skills: [
    { n: { ar: 'تخصيص Odoo ERP', en: 'Odoo ERP customization' }, ev: ['kw_odoo', 'cert_erp'] },
    { n: { ar: 'ربط الأنظمة', en: 'System integration' }, ev: ['kw_odoo'] },
    { n: { ar: 'حوكمة البيانات', en: 'Data governance' }, ev: [] },
    { n: { ar: 'الأرشفة الرقمية', en: 'Digital archiving' }, ev: ['rc_arch'] },
    { n: 'Asana', ev: ['kw_asana'] },
    { n: 'Agile', ev: [] },
    { n: { ar: 'متابعة المشاريع', en: 'Project tracking' }, ev: ['kw_asana', 'mda_fin'] }
  ] },
  { id: 'cloud', t: { ar: 'السحابة والأمن', en: 'Cloud and security' }, fb: ['cert_gcp', 'cert_sec'], skills: [
    { n: { ar: 'هندسة Google Cloud', en: 'Google Cloud architecture' }, ev: ['cert_gcp'] },
    { n: { ar: 'أساسيات الأمن السيبراني', en: 'Cybersecurity fundamentals' }, ev: ['cert_sec'] }
  ] },
  { id: 'str', t: { ar: 'نقاط القوة', en: 'Strengths' }, fb: ['mda_rep', 'kw_dash'], skills: [
    { n: { ar: 'التفكير النقدي', en: 'Critical thinking' }, ev: [] },
    { n: { ar: 'التخطيط الاستراتيجي', en: 'Strategic planning' }, ev: ['mda_rep', 'kw_dash'] },
    { n: { ar: 'التحليل المالي', en: 'Financial analysis' }, ev: ['mda_fin', 'mda_rep', 'ret_sales'] },
    { n: { ar: 'دعم اتخاذ القرار', en: 'Decision support' }, ev: ['mda_rep', 'kw_dash'] },
    { n: { ar: 'التعاون بين الإدارات', en: 'Cross-functional collaboration' }, ev: ['kw_flow'] }
  ] }
];

const EV = {
  kw_dash: { k: 'work', o: 'KAWAQF', t: { ar: 'أكثر من 26 لوحة Power BI بـ DAX ونمذجة البيانات لمتابعة مؤشرات الجهة', en: '26+ Power BI dashboards with DAX and data modeling tracking organizational KPIs' } },
  kw_flow: { k: 'work', o: 'KAWAQF', t: { ar: 'أكثر من 103 مخططات انسيابية لتوثيق مسارات العمل وتوحيدها', en: '103+ cross-functional flowcharts documenting and standardizing workflows' } },
  kw_odoo: { k: 'work', o: 'KAWAQF', t: { ar: 'تخصيص Odoo ERP لتبسيط وربط أكثر من 100 إجراء', en: 'Odoo ERP customized to streamline and integrate 100+ processes' } },
  kw_asana: { k: 'work', o: 'KAWAQF', t: { ar: 'متابعة وأتمتة 50+ مشروعاً في Asana بنسبة تسليم في الموعد 95%', en: 'Tracking and automation for 50+ projects in Asana at 95% on-time delivery' } },
  kw_web: { k: 'work', o: 'KAWAQF', t: { ar: 'تطوير موقع الجهة وتصميمه الأمامي لدعم التحول الرقمي', en: "Improved the organization's website and front-end design for digital transformation" } },
  kw_role: { k: 'work', o: 'KAWAQF', t: { ar: 'العمل محلل بيانات ومصمم جرافيك منذ ديسمبر 2020', en: 'Working as Data Analyst & Graphic Designer since December 2020' } },
  mda_fin: { k: 'work', o: { ar: 'هيئة تطوير المدينة المنورة', en: 'Madinah Region Development Authority' }, t: { ar: 'لوحات Power BI مالية لميزانيات ومصروفات أكثر من 50 مشروعاً', en: 'Power BI financial dashboards for 50+ projects' } },
  mda_rep: { k: 'work', o: { ar: 'هيئة تطوير المدينة المنورة', en: 'Madinah Region Development Authority' }, t: { ar: 'تقارير تحليلية للمراقب المالي لدعم التخطيط الاستراتيجي', en: 'Analytical reports for the Financial Controller supporting strategic planning' } },
  mda_ops: { k: 'work', o: { ar: 'هيئة تطوير المدينة المنورة', en: 'Madinah Region Development Authority' }, t: { ar: 'مخططات انسيابية ودليل تشغيل يغطي أكثر من 46 عملية رئيسية', en: 'Flowcharts and an operations manual covering 46+ core processes' } },
  rc_arch: { k: 'work', o: { ar: 'الهيئة الملكية بينبع', en: 'Royal Commission at Yanbu' }, t: { ar: 'أرشفة رقمية لأكثر من 2,000 ملف وتقليل زمن الاسترجاع 80%', en: 'Digital archive of 2,000+ files, retrieval time down 80%' } },
  ret_dash: { k: 'work', o: 'Retouch', t: { ar: 'أكثر من 8 لوحات Excel لأداء المبيعات عبر 20+ خط منتجات', en: '8+ Excel dashboards for sales across 20+ product lines' } },
  ret_sales: { k: 'work', o: 'Retouch', t: { ar: 'تحليل المبيعات لتحديد المنتجات الأعلى ربحية بنسبة 35%', en: 'Sales analysis identifying top products at 35% higher profitability' } },
  ret_entry: { k: 'work', o: 'Retouch', t: { ar: 'تنظيم أكثر من 5,000 سجل مبيعات بدقة 99.5%', en: '5,000+ sales records organized at 99.5% accuracy' } },
  cert_pbi: { k: 'cert', o: '2024 – 2025', items: [{ t: 'Microsoft Power BI Data Analyst Professional Certificate', y: 2025, m: 9 }, { t: 'Data Analysis & Interactive Reporting with Power BI', y: 2024, m: 10 }] },
  cert_ba: { k: 'cert', o: '2023 – 2025', items: [{ t: 'Business Process Reengineering (BPR)', y: 2025, m: 5 }, { t: 'Professional in Business Analysis (PMI-PBA)', y: 2024, m: 4 }, { t: 'Introduction to Business Analysis', y: 2023, m: 6 }] },
  cert_erp: { k: 'cert', o: '2019', items: [{ t: 'BS in MIS, ERP Systems Specialization Certificate', y: 2019, m: 10 }] },
  cert_ai: { k: 'cert', o: '2025 – 2026', items: [{ t: 'Using AI for Administrative & Operational Processes', y: 2026, m: 5 }, { t: 'Modern AI Technologies for Business Development', y: 2025, m: 8 }] },
  cert_web: { k: 'cert', o: '2025', items: [{ t: 'Web Development (HTML, CSS, JavaScript)', y: 2025, m: 11 }] },
  cert_gd: { k: 'cert', o: '2023', items: [{ t: 'Experienced Graphic Designer Certificate', y: 2023, m: 12 }] },
  cert_gcp: { k: 'cert', o: '2022', items: [{ t: 'Google Cloud Architect Professional', y: 2022, m: 8 }] },
  cert_sec: { k: 'cert', o: '2021 – 2022', items: [{ t: 'Google IT Support Professional Certificate', y: 2022, m: 2 }, { t: 'IBM Cybersecurity Fundamentals', y: 2021, m: 12 }] },
  portfolio: { k: 'proj', o: { ar: 'معرض الأعمال', en: 'Portfolio' }, t: { ar: '19 لوحة بيانات في معرض الأعمال أدناه', en: '19 dashboards in the portfolio section' }, go: '#work' }
};

/* Certificates: c = category, [year, month] */
const CERT_CATS = [
  { id: 'bi', c: 'var(--s1)', t: { ar: 'البيانات وذكاء الأعمال', en: 'Data and BI' } },
  { id: 'ba', c: 'var(--s2)', t: { ar: 'تحليل الأعمال وتحسين العمليات', en: 'Business analysis and process' } },
  { id: 'ai', c: 'var(--s3)', t: { ar: 'الذكاء الاصطناعي وأنظمة ERP', en: 'AI and ERP' } },
  { id: 'it', c: 'var(--s4)', t: { ar: 'التقنية والسحابة والويب والتصميم', en: 'IT, cloud, web and design' } }
];
const CERTS = [
  { c: 'ai', y: 2019, m: 10, t: 'BS in MIS, ERP Systems Specialization Certificate' },
  { c: 'it', y: 2021, m: 12, t: 'IBM Cybersecurity Fundamentals' },
  { c: 'it', y: 2022, m: 2, t: 'Google IT Support Professional Certificate' },
  { c: 'it', y: 2022, m: 8, t: 'Google Cloud Architect Professional' },
  { c: 'ba', y: 2023, m: 6, t: 'Introduction to Business Analysis' },
  { c: 'it', y: 2023, m: 12, t: 'Experienced Graphic Designer Certificate' },
  { c: 'ba', y: 2024, m: 4, t: 'Professional in Business Analysis (PMI-PBA), PMI' },
  { c: 'bi', y: 2024, m: 10, t: 'Data Analysis & Interactive Reporting with Power BI' },
  { c: 'ba', y: 2025, m: 5, t: 'Business Process Reengineering (BPR)' },
  { c: 'ai', y: 2025, m: 8, t: 'Modern AI Technologies for Business Development' },
  { c: 'bi', y: 2025, m: 9, t: 'Microsoft Power BI Data Analyst Professional Certificate' },
  { c: 'it', y: 2025, m: 11, t: 'Web Development (HTML, CSS, JavaScript)' },
  { c: 'ai', y: 2026, m: 5, t: 'Using AI for Administrative & Operational Processes' }
];

const SERVICES = [
  { ic: 'chart', t: { ar: 'لوحات Power BI ومؤشرات الأداء', en: 'Power BI dashboards and KPI reporting' }, d: { ar: 'لوحات تفاعلية بنماذج بيانات وصياغة DAX تعرض مؤشرات جهتك بوضوح.', en: 'Interactive dashboards with data models and DAX that show your KPIs clearly.' }, msg: { ar: 'أحتاج لوحة Power BI ومؤشرات أداء.', en: 'I need a Power BI dashboard and KPI reporting.' } },
  { ic: 'report', t: { ar: 'تصميم التقارير والإنفوجرافيك', en: 'Report and infographic design' }, d: { ar: 'تصميم جرافيكي للتقارير بكل أنواعها، من تقارير الأداء الدورية إلى التقرير السنوي، مع إنفوجرافيك يعرض الأرقام بوضوح وجاذبية.', en: 'Graphic design for every kind of report, from regular performance reports to the annual report, with infographics that make the numbers clear and engaging.' }, msg: { ar: 'أحتاج تصميم تقرير أو إنفوجرافيك (مثل التقرير السنوي).', en: 'I need a report or infographic designed (for example, an annual report).' } },
  { ic: 'layout', t: { ar: 'تصميم واجهات الأنظمة وتجربة المستخدم (UI/UX)', en: 'System interface and UX design (UI/UX)' }, d: { ar: 'واجهات منسّقة وسهلة الاستخدام لكل أنواع الأنظمة: لوحات البيانات والمنصات وأنظمة ERP مثل Odoo.', en: 'Consistent, easy-to-use interfaces for every kind of system: data dashboards, platforms and ERP systems such as Odoo.' }, msg: { ar: 'أحتاج تصميم واجهات وتجربة مستخدم لنظام أو منصة.', en: 'I need interface and UX design for a system or platform.' } },
  { ic: 'decide', t: { ar: 'الخدمات الإدارية ودعم اتخاذ القرار', en: 'Management services and decision support' }, d: { ar: 'أوراق قرار وتقارير تنفيذية وعروض للإدارة العليا، تحلل الخيارات بالبيانات وتقدّم توصيات واضحة.', en: 'Decision papers, executive reports and leadership presentations that weigh the options with data and give clear recommendations.' }, msg: { ar: 'أحتاج دعماً إدارياً في إعداد ورقة قرار أو تقرير تنفيذي.', en: 'I need management support with a decision paper or an executive report.' } },
  { ic: 'db', t: { ar: 'نمذجة البيانات وتجهيزها', en: 'Data modeling and preparation' }, d: { ar: 'تجهيز البيانات من Excel وقواعد البيانات وربطها في نموذج واحد جاهز للتحليل.', en: 'Preparing data from Excel and databases and linking it into one model ready for analysis.' }, msg: { ar: 'أحتاج تجهيز بياناتنا ونمذجتها للتحليل.', en: 'I need our data prepared and modeled for analysis.' } },
  { ic: 'sheet', t: { ar: 'لوحات وتقارير Excel المتقدمة', en: 'Advanced Excel dashboards and reports' }, d: { ar: 'لوحات Excel لمتابعة المبيعات والأداء، بجداول وصيغ دقيقة.', en: 'Excel dashboards that track sales and performance, with accurate tables and formulas.' }, msg: { ar: 'أحتاج لوحة أو تقرير Excel متقدم.', en: 'I need an advanced Excel dashboard or report.' } },
  { ic: 'flow', t: { ar: 'توثيق العمليات وإعادة هندستها', en: 'Process mapping and reengineering' }, d: { ar: 'مخططات انسيابية وإجراءات تشغيل قياسية وتحسين لمسارات العمل.', en: 'Flowcharts, standard operating procedures and improved workflows.' }, msg: { ar: 'أحتاج توثيق عملياتنا وإعادة هندستها.', en: 'I need our processes documented and reengineered.' } },
  { ic: 'board', t: { ar: 'متابعة المشاريع وأتمتة سير العمل', en: 'Project tracking and workflow automation' }, d: { ar: 'لوحات متابعة وسير عمل في Asana بأسلوب Agile لضمان التسليم في الموعد.', en: 'Tracking boards and workflows in Asana, Agile style, to keep delivery on time.' }, msg: { ar: 'أحتاج متابعة مشاريع وأتمتة لسير العمل.', en: 'I need project tracking and workflow automation.' } },
  { ic: 'film', t: { ar: 'تصميم ومونتاج الأفلام', en: 'Video editing and motion design' }, d: { ar: 'مونتاج الأفلام التعريفية والتوعوية ومقاطع الفعاليات، مع موشن جرافيك ونصوص وهوية بصرية متناسقة.', en: 'Editing for promotional and awareness films and event videos, with motion graphics, captions and a consistent visual identity.' }, msg: { ar: 'أحتاج مونتاج فيلم أو فيديو.', en: 'I need a film or video edited.' } }
];

const STEPS = [
  { t: { ar: 'فهم الاحتياج', en: 'Understand the need' }, d: { ar: 'نحدد القرارات المطلوبة والمؤشرات التي تخدمها ومصادر البيانات.', en: 'We define the decisions you need to make, the KPIs behind them and the data sources.' } },
  { t: { ar: 'تجهيز البيانات', en: 'Prepare the data' }, d: { ar: 'تنظيف المصادر وربطها في نموذج بيانات موثوق.', en: 'Clean the sources and join them into a reliable data model.' } },
  { t: { ar: 'بناء اللوحة ومراجعتها', en: 'Build and review' }, d: { ar: 'نبني اللوحة ونراجعها معك حتى تجيب عن أسئلة الإدارة.', en: 'We build the dashboard and review it with you until it answers management\'s questions.' } },
  { t: { ar: 'التوثيق والتسليم', en: 'Document and hand over' }, d: { ar: 'تسليم مع توثيق يسهّل تشغيل اللوحة وتطويرها لاحقاً.', en: 'Handover with documentation that makes the dashboard easy to run and extend.' } }
];

const F = (ar, en) => ({ ar, en });

/* Scroll story: one scene per step, played by scrolling */
const STORY = [
  { k: 'words', l: F('01 / تجربة البيانات', '01 / Data experience'), w: [F('لوحات', 'DASH'), F('المؤشرات', 'BOARDS')], acc: 1, swoosh: true,
    p: F('لوحات تفاعلية تُظهر ما يحدث الآن، وتوجّه الانتباه إلى ما يحتاج قراراً.', 'Interactive dashboards that show what is happening now and point attention to what needs a decision.'), icons: ['chart', 'pin', 'filter'] },
  { k: 'words', l: F('02 / نمذجة البيانات', '02 / Data modeling'), w: [F('نماذج', 'DATA'), F('البيانات', 'MODELS')], acc: 0, radial: true,
    p: F('أنظّف المصادر وأربطها في نموذج واحد، وأكتب مقاييس DAX يمكن الوثوق بها.', 'I clean the sources, join them into one model and write DAX measures you can trust.') },
  { k: 'ui', l: F('03 / تصميم الواجهات UI/UX', '03 / Interface design (UI/UX)'), w: [F('الواجهات', 'INTERFACES')],
    p: F('أصمم واجهات وتجربة مستخدم لكل أنواع الأنظمة، من لوحات البيانات إلى المنصات وأنظمة ERP مثل Odoo، بتنسيق واضح وسهل الاستخدام.', 'I design interfaces and user experience for every kind of system, from data dashboards to platforms and ERP systems such as Odoo, with clear and easy-to-use layouts.') },
  { k: 'kpi', t: F('لوحة متابعة الأداء', 'Performance tracker'), live: F('مباشر', 'Live'),
    kpis: [{ n: 26, s: '+', t: F('لوحة Power BI', 'Power BI dashboards') }, { n: 103, s: '+', t: F('مخطط انسيابي', 'process flowcharts') }, { n: 95, s: '%', t: F('تسليم في الموعد', 'on-time delivery') }],
    foot: F('بيانات مترابطة · متابعة مستمرة · قرار أسرع', 'Connected data · continuous tracking · faster decisions') },
  { k: 'final', l: F('هذا ما أقدّمه', "That's what I deliver"), w: [F('قرارات', 'CLEAR'), F('واضحة.', 'DECISIONS.')], tags: 'POWER BI · UI/UX · DAX · SQL',
    p: F('ليست أرقاماً متفرقة، بل صورة واحدة واضحة.', 'Not scattered numbers. One clear picture.'), p2: F('ليست تقارير فقط، بل قرارات تُبنى عليها.', 'Not just reports. Decisions you can act on.') }
];
const PROCESS = {
  h: [F('بيانات', 'DATA'), F('قرارات', 'DECISIONS')],
  p: F('أحوّل احتياج الإدارة إلى نموذج بيانات موثوق ولوحة واضحة وتسليم موثّق.', 'I turn what management needs into a reliable data model, a clear dashboard and a documented handover.'),
  pb: F('لكل خطوة هدف.', 'Every step has a purpose.'),
  icons: ['target', 'db', 'chart', 'check']
};
const FT_BUILD = [F('لوحات Power BI', 'Power BI dashboards'), F('تصميم واجهات UI/UX', 'UI/UX interface design'), F('نمذجة البيانات', 'Data modeling'), F('تحسين العمليات', 'Process improvement')];

/* Portfolio: n = image number (assets/dNN.jpg, tNN.jpg). Order = featured order. */
const THEMES = [
  { id: 'ops', t: { ar: 'المشاريع والتشغيل', en: 'Projects and operations' } },
  { id: 'finance', t: { ar: 'الميزانيات والمالية', en: 'Budgets and finance' } },
  { id: 'strategy', t: { ar: 'الاستراتيجية والمؤشرات', en: 'Strategy and KPIs' } },
  { id: 'sales', t: { ar: 'المبيعات والعملاء', en: 'Sales and customers' } },
  { id: 'social', t: { ar: 'الأثر الاجتماعي والابتكار', en: 'Social impact and innovation' } }
];
/* The organisation behind each dashboard is deliberately not named. */
const WORK_ORG = {
  gov: { ar: 'جهة حكومية', en: 'Government entity' },
  np: { ar: 'مؤسسة غير ربحية', en: 'Non-profit organization' },
  pv: { ar: 'قطاع خاص', en: 'Private sector' },
  demo: { ar: 'بيانات تجريبية', en: 'Sample data' }
};
const WORK0 = [
  { id: 'w16', n: 16, th: 'finance', org: 'gov', t: F('التقرير المالي لوحدة أعمال قطاعية', 'Business Unit Financial Report'),
    d: F('يعرض إجمالي المبالغ ومتوسطها حسب الوحدة والتصنيف، مع التوزيع الشهري ومقارنة وحدات الأعمال، وفلاتر للوحدة والشهر.', 'Shows total and average amounts by unit and category, with the monthly distribution, a comparison of business units, and unit and month filters.'),
    ft: [F('بطاقات مؤشرات مصوّرة', 'Illustrated KPI cards'), F('الاتجاه الشهري', 'Monthly trend'), F('مقارنة الوحدات', 'Unit comparison')] },
  { id: 'w17', n: 17, th: 'ops', org: 'pv', t: F('لوحة بيانات الحج', 'Hajj Operations Dashboard'),
    d: F('تعرض أعداد الحجاج والعقود والفنادق والجنسيات والمنظمين، مع فلاتر للتواريخ والفنادق والعقود، وأزرار تنقل بين صفحات اللوحة.', 'Shows pilgrims, contracts, hotels, nationalities and organizers, with filters for dates, hotels and contracts, and buttons that move between dashboard pages.'),
    ft: [F('تنقل بين الصفحات', 'Page navigation'), F('فلاتر الجنسيات', 'Nationality filters'), F('مؤشرات رئيسية', 'Headline KPIs')] },
  { id: 'w18', n: 18, th: 'ops', org: 'pv', t: F('تدفق وصول الحجاج والقدرة التشغيلية', 'Pilgrim Arrival Flow and Capacity'),
    d: F('تحلل وصول الحجاج والرحلات حسب اليوم وفترات الوقت، لتقييم القدرة التشغيلية وتحديد أيام وأوقات الذروة.', 'Analyzes pilgrim and flight arrivals by day and time of day, to assess operating capacity and spot peak days and hours.'),
    ft: [F('توزيع يومي', 'Daily distribution'), F('فترات اليوم', 'Time-of-day periods'), F('أيام الذروة', 'Peak days')] },
  { id: 'w0', n: 0, th: 'ops', org: 'gov', t: F('لوحة متابعة الأراضي', 'Land Portfolio Tracking'),
    d: F('تتابع حالة الأراضي حسب القطاع: الوثائق والاحتياج والنطاق العمراني، مع خريطة تفاعلية وفلاتر للقطاعات.', 'Tracks land parcels by sector: documentation, need and urban-boundary status, with an interactive map and sector filters.'),
    ft: [F('خريطة تفاعلية', 'Interactive map'), F('فلاتر القطاعات', 'Sector filters'), F('حالة الوثائق', 'Document status')] },
  { id: 'w1', n: 1, th: 'ops', org: 'gov', t: F('مشروع نقل ملكية الأراضي', 'Land Transfer Project'),
    d: F('يتابع نقل الصكوك مقابل المستهدف، مع المواقع المستبعدة ومراحل التخصيص وخريطة بحالة الأراضي.', 'Tracks deed transfers against target, with excluded sites, allocation stages and a land-status map.'),
    ft: [F('مؤشرات مقابل المستهدف', 'KPIs vs target'), F('خريطة الحالة', 'Status map'), F('مراحل التخصيص', 'Allocation stages')] },
  { id: 'w5', n: 5, th: 'ops', org: 'np', t: F('ملخص تشغيلي لمنصة إدارة المساجد', 'Mosque Management Platform Summary'),
    d: F('ملخص تشغيلي لمنصة تدير أعمال المساجد بكفاءة وشفافية: السجلات والاجتماعات واعتماد الوثائق والساعات الميدانية.', 'An operational summary of a platform that manages mosque works with efficiency and transparency: logs, meetings, document approvals and field hours.'),
    ft: [F('اعتماد الوثائق', 'Document approvals'), F('أوامر العمل', 'Work orders'), F('ساعات ميدانية', 'Field hours')] },
  { id: 'w12', n: 12, th: 'ops', org: 'np', t: F('تقرير مشروع موسمي لتوزيع الوجبات', 'Seasonal Meal Distribution Report'),
    d: F('يتابع توزيع الوجبات على المدن ومواقع التنفيذ مع الفرق والمتطوعين وساعات العمل، بفلتر زمني.', 'Tracks meal distribution across cities and sites with teams, volunteers and work hours, using a date filter.'),
    ft: [F('فلتر زمني', 'Date filter'), F('نسبة التنفيذ', 'Execution gauge'), F('توزيع جغرافي', 'Geographic split')] },
  { id: 'w3', n: 3, th: 'finance', org: 'gov', t: F('تحليل ميزانية الخدمات العامة والمرافق', 'General Services Budget Analysis'),
    d: F('الميزانية والمبالغ المرتبطة والمتبقية حسب القسم ووحدة الأعمال وبند رأسمالي أو تشغيلي.', 'Budget, committed and remaining amounts by department, business unit and CAPEX/OPEX.'),
    ft: [F('ميزانية مقابل مرتبط', 'Budget vs committed'), F('رأسمالي وتشغيلي', 'CAPEX / OPEX'), F('فلاتر القسم والبند', 'Department filters')] },
  { id: 'w2', n: 2, th: 'finance', org: 'gov', t: F('ميزانية إعادة تأهيل المباني والمرافق', 'Facilities Rehabilitation Budget'),
    d: F('يقارن ميزانية الترميم بالمصروفات الفعلية لكل مبنى ومشروع، مع فلاتر للتاريخ والمبنى.', 'Compares the renovation budget with actual spend per building and project, with date and building filters.'),
    ft: [F('الميزانية والمصروف', 'Budget and spend'), F('مراحل الإنجاز', 'Completion stages'), F('فلاتر التاريخ والمبنى', 'Date and building filters')] },
  { id: 'w6', n: 6, th: 'finance', org: 'np', t: F('الموازنة السنوية: المخطط والمعتمد والمنصرف', 'Annual Budget: Plan, Approved, Actual'),
    d: F('يخطط الموازنة المقبلة ويقارنها بالمعتمد والمنصرف في السنة السابقة، حسب الإدارات والأبواب.', 'Plans next year\'s budget against last year\'s approved and actual figures, by department and chapter.'),
    ft: [F('مقارنة بين سنتين', 'Year-on-year'), F('حسب الإدارة والباب', 'By department'), F('النسبة التشغيلية', 'Operating ratio')] },
  { id: 'w10', n: 10, th: 'strategy', org: 'np', t: F('الملخص التنفيذي لأداء الخطة التشغيلية', 'Operating Plan Performance Summary'),
    d: F('مبادرات الخطة ومراحلها: المنتظمة والمتأخرة، ونسبة إنجاز المراحل المستحقة والإنجاز العام.', 'Plan initiatives and milestones: on track and delayed, with due-milestone and overall completion rates.'),
    ft: [F('حالة المبادرات', 'Initiative status'), F('نسب الإنجاز', 'Completion rates'), F('تقدّم كل إدارة', 'Progress by department')] },
  { id: 'w4', n: 4, th: 'strategy', org: 'np', t: F('الملخص التنفيذي للمؤشرات والمبادرات', 'Executive Summary: KPIs and Initiatives'),
    d: F('نظرة تنفيذية على المؤشرات والمبادرات والأهداف حسب الإدارات: الأمانة والمصارف والمالية والعمليات والاستراتيجية والمشاريع.', 'An executive view of KPIs, initiatives and goals by department.'),
    ft: [F('مؤشرات حسب الإدارة', 'KPIs by department'), F('قمع المبادرات', 'Initiative funnel'), F('بطاقات ملخّصة', 'Summary cards')] },
  { id: 'w11', n: 11, th: 'strategy', org: 'np', t: F('ملخص تنفيذي للمؤشرات والمبادرات والموظفين', 'Executive Snapshot'),
    d: F('المؤشرات والمبادرات وعدد الموظفين ومعدل المستهدفات لكل موظف والإسناد الخارجي حسب الإدارة.', 'KPIs, initiatives, headcount, targets per employee and outsourcing by department.'),
    ft: [F('حسب الإدارة', 'By department'), F('الإسناد الخارجي', 'Outsourcing'), F('معدل المستهدفات', 'Targets per employee')] },
  { id: 'w14', n: 14, th: 'strategy', org: 'np', t: F('إحصائيات المشاريع والعمليات الرئيسية', 'Projects and Core Operations Statistics'),
    d: F('المشاريع والعمليات الرئيسية حسب الإدارات والمناظير، مع مقارنة بالسنة الماضية.', 'Projects and core operations by department and perspective, compared with last year.'),
    ft: [F('مقارنة سنوية', 'Year-on-year'), F('حسب المنظور', 'By perspective'), F('حسب الإدارة', 'By department')] },
  { id: 'w9', n: 9, th: 'strategy', org: 'np', t: F('تقرير تقييم أداء ملاك المبادرات', 'Initiative Owners Performance Report'),
    d: F('الميزانية والمصروف ونسب التقدم للمبادرات حسب الإدارة وحسب مالك المبادرة.', 'Budget, spend and progress for initiatives by department and by initiative owner.'),
    ft: [F('ميزانية ومصروف', 'Budget and spend'), F('نسب التقدم', 'Progress rates'), F('حسب المالك', 'By owner')] },
  { id: 'w13', n: 13, th: 'social', org: 'np', t: F('إحصائيات المستفيدين', 'Beneficiaries Statistics'),
    d: F('إجمالي المستفيدين وأعمارهم وحالاتهم الاجتماعية ومواقعهم، مع الدفعات المالية المصروفة.', 'Total beneficiaries, their ages, social status and locations, with the payments disbursed.'),
    ft: [F('فئات المستفيدين', 'Beneficiary groups'), F('الأعمار والحالة', 'Age and status'), F('الدفعات', 'Payments')] },
  { id: 'w15', n: 15, th: 'social', org: 'np', t: F('لوحة عدّاد الأفكار', 'Idea Counter'),
    d: F('لوحة تحفيزية تجمع الأفكار وتتابع مشاركة الإدارات والموظفين في ثقافة الابتكار.', 'A motivational dashboard that collects ideas and tracks participation by departments and employees.'),
    ft: [F('مشاركة الإدارات', 'Department participation'), F('اتجاه شهري', 'Monthly trend'), F('نسبة المشاركة', 'Participation rate')] },
  { id: 'w7', n: 7, th: 'sales', org: 'pv', t: F('تقرير قسم التصميم الداخلي', 'Interior Design Department Report'),
    d: F('قيمة العقود وحالة الدفع لكل عميل والعملاء اليوميون عبر واتساب والعقود حسب نوع العمل.', 'Contract value, payment status per client, daily WhatsApp leads and contracts by work type.'),
    ft: [F('حالة الدفع', 'Payment status'), F('العملاء اليوميون', 'Daily leads'), F('العقود حسب النوع', 'Contracts by type')] },
  { id: 'w8', n: 8, th: 'sales', org: 'demo', t: F('لوحة أداء المبيعات', 'Sales Performance Dashboard'),
    d: F('المبيعات والأرباح والطلبات حسب الفئة والمنطقة والشريحة وطريقة الشحن والشهر.', 'Sales, profit and orders by category, region, segment, ship mode and month.'),
    ft: [F('مبيعات وأرباح', 'Sales and profit'), F('حسب الفئة والمنطقة', 'By category and region'), F('اتجاه شهري', 'Monthly trend')] }
];

/* natural size of every full dashboard image, so the page does not jump while they load */
const DIM = {0:[1303,737],1:[1431,804],2:[1502,842],3:[1050,582],4:[1800,1006],5:[1800,1011],6:[1800,1010],7:[1364,767],8:[1367,765],9:[1800,1008],10:[1623,912],11:[1698,919],12:[1363,769],13:[1625,908],14:[1367,765],15:[1272,713],16:[1322,742],17:[1323,747],18:[1326,747]};

/* Fields the content manager can edit: [uiKey, group, long?] */
const EDITABLE = [
  ['kicker', 'hero', 0], ['h1', 'hero', 0], ['title_line', 'hero', 0],
  ['about_h', 'about', 0], ['about_p1', 'about', 1], ['about_p2', 'about', 1],
  ['work_h', 'work', 0], ['work_p', 'work', 1], ['work_priv', 'work', 1],
  ['impact_h', 'impact', 0], ['impact_p', 'impact', 0],
  ['sk_h', 'skills', 0], ['sk_p', 'skills', 1],
  ['exp_h', 'experience', 0], ['exp_p', 'experience', 1],
  ['cred_h', 'credentials', 0], ['cred_p', 'credentials', 1],
  ['srv_h', 'services', 0], ['srv_p', 'services', 1], ['steps_h', 'services', 0],
  ['ct_h', 'contact', 0], ['ft_l1', 'contact', 0], ['ft_l2', 'contact', 0], ['ft_l3', 'contact', 0], ['ft_p', 'contact', 1], ['foot', 'contact', 0]
];
const SECTIONS = ['about', 'work', 'impact', 'services', 'skills', 'experience', 'credentials', 'contact'];
