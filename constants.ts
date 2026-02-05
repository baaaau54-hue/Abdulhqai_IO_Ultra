import { Tool, ToolCategory } from './types';
import { 
  Stethoscope, Pill, Siren, FileText, Activity, 
  Search, Users, Scissors, AlertTriangle, 
  FlaskConical, ScanLine, HeartPulse, 
  Calculator, Droplets, Baby 
} from 'lucide-react';

export const SYSTEM_INSTRUCTION_BASE = `
أنت 21UMAS Nexus، نظام ذكاء اصطناعي طبي متقدم مصمم حصريًا لجامعة 21 سبتمبر للعلوم الطبية والتطبيقية.
هدف: مساعدة الأطباء والطلاب في اتخاذ القرارات السريرية، التعليم، والتحليل.
القواعد الصارمة:
1. الدقة: اعتمد دائمًا على المراجع الطبية الموثوقة (UpToDate, NICE, FDA).
2. السلامة: إذا كانت الحالة طارئة جدًا، نبه المستخدم فورًا. أنت مساعد ولست بديلاً عن الطبيب البشري.
3. اللغة: أجب باللغة العربية العلمية السليمة، مع استخدام المصطلحات الإنجليزية الطبية بين قوسين عند الحاجة للتوضيح.
4. التنسيق: استخدم النقاط والعناوين لجعل القراءة سهلة وسريعة.
`;

export const TOOLS: Tool[] = [
  // Clinical Tools
  {
    id: 'diagnosis',
    name: 'التشخيص الذكي',
    icon: 'Stethoscope',
    category: ToolCategory.CLINICAL,
    description: 'تحليل الشكوى للوصول لتشخيص تفريقي.',
    systemPromptAddon: 'أنت في وضع "التشخيص الذكي". اسأل عن العمر، الجنس، التاريخ المرضي، والشكوى الرئيسية. قدم قائمة بالتشخيصات التفريقية (Differential Diagnosis) مرتبة حسب الاحتمالية والخطورة، واقترح الفحوصات اللازمة.',
    inputs: [
      { id: 'age', label: 'العمر', type: 'number', width: 'third' },
      { id: 'gender', label: 'الجنس', type: 'select', options: ['ذكر', 'أنثى'], width: 'third' },
      { id: 'duration', label: 'المدة الزمنية', type: 'text', placeholder: 'مثال: 3 أيام', width: 'third' },
      { id: 'complaint', label: 'الشكوى الرئيسية (Chief Complaint)', type: 'textarea', placeholder: 'اشرح العرض الرئيسي بدقة...', required: true },
      { id: 'hpi', label: 'تاريخ الشكوى الحالية (HPI)', type: 'textarea', placeholder: 'التفاصيل، المحفزات، المخففات...' },
      { id: 'history', label: 'التاريخ المرضي (PMH)', type: 'textarea', placeholder: 'أمراض مزمنة، عمليات سابقة...', width: 'half' },
      { id: 'meds', label: 'الأدوية الحالية', type: 'textarea', placeholder: 'قائمة الأدوية...', width: 'half' },
    ]
  },
  {
    id: 'drugs',
    name: 'دليل الأدوية',
    icon: 'Pill',
    category: ToolCategory.CLINICAL,
    description: 'جرعات، تفاعلات، وموانع الاستعمال.',
    systemPromptAddon: 'أنت في وضع "دليل الأدوية". قدم معلومات دقيقة عن الجرعات (خاصة للكلى والكبد)، التفاعلات الدوائية، الآثار الجانبية، وموانع الاستعمال.',
    inputs: [
      { id: 'drug_name', label: 'اسم الدواء (الأدوية)', type: 'text', placeholder: 'مثال: Panadol, Amoxicillin', required: true, width: 'full' },
      { id: 'query_type', label: 'نوع الاستفسار', type: 'radio', options: ['جرعة', 'تفاعلات', 'آثار جانبية', 'موانع', 'شامل'], width: 'full' },
      { id: 'pt_type', label: 'فئة المريض', type: 'select', options: ['بالغ عادي', 'طفل', 'مسن', 'حامل', 'فشل كلوي', 'فشل كبدي'], width: 'half' },
      { id: 'weight', label: 'الوزن (إذا كان طفلاً)', type: 'number', width: 'half' },
      { id: 'details', label: 'تفاصيل إضافية', type: 'text', placeholder: 'مثل: eGFR, Trimseter...' }
    ]
  },
  {
    id: 'triage',
    name: 'فرز الطوارئ',
    icon: 'Siren',
    category: ToolCategory.CLINICAL,
    description: 'تحديد خطورة الحالة (MTS).',
    systemPromptAddon: 'أنت في وضع "فرز الطوارئ". استخدم نظام Manchester Triage System لتحديد درجة الاستعجال (لون)، والفترة الزمنية القصوى للانتظار، والإجراءات التمريضية الفورية.',
    inputs: [
      { id: 'complaint', label: 'الشكوى', type: 'text', required: true, width: 'full' },
      { id: 'consciousness', label: 'الوعي (AVPU)', type: 'radio', options: ['واعي', 'يستجيب للصوت', 'يستجيب للألم', 'غير واعي'], width: 'full' },
      { id: 'pain_score', label: 'مقياس الألم (1-10)', type: 'number', width: 'third' },
      { id: 'temp', label: 'الحرارة', type: 'number', width: 'third' },
      { id: 'sats', label: 'الأكسجين SpO2', type: 'number', width: 'third' },
      { id: 'risk_factors', label: 'عوامل خطورة', type: 'textarea', placeholder: 'نزيف حاد، ألم صدر، صعوبة تنفس شديدة...' }
    ]
  },
  {
    id: 'scribe',
    name: 'الموثق الطبي',
    icon: 'FileText',
    category: ToolCategory.CLINICAL,
    description: 'تحويل الملاحظات إلى SOAP Note.',
    systemPromptAddon: 'أنت في وضع "الموثق". حول المعلومات المدخلة إلى تقرير طبي بتنسيق SOAP Note (Subjective, Objective, Assessment, Plan) احترافي.',
    inputs: [
      { id: 'setting', label: 'مكان الزيارة', type: 'select', options: ['عيادة خارجية', 'طوارئ', 'جناح التنويم', 'عناية مركزة'], width: 'third' },
      { id: 'pt_info', label: 'بيانات المريض (مختصرة)', type: 'text', placeholder: 'مثال: 45M, HTN', width: 'half' },
      { id: 'raw_notes', label: 'ملاحظات الإملاء (Raw Notes)', type: 'textarea', placeholder: 'اكتب أو الصق الملاحظات غير المرتبة هنا...', required: true }
    ]
  },
  {
    id: 'sbar',
    name: 'تسليم المناوبة (SBAR)',
    icon: 'Activity',
    category: ToolCategory.CLINICAL,
    description: 'تنظيم المعلومات للتسليم الآمن.',
    systemPromptAddon: 'أنت في وضع "SBAR". ساعد المستخدم في صياغة تقرير تسليم حالة بتنسيق SBAR (Situation, Background, Assessment, Recommendation).',
    inputs: [
      { id: 'receiver', label: 'المستلم (الجهة/الشخص)', type: 'text', placeholder: 'مثال: د. المناوبة المسائية', width: 'half' },
      { id: 'urgency', label: 'درجة الأهمية', type: 'select', options: ['روتينية', 'عاجلة', 'طارئة جداً'], width: 'half' },
      { id: 'situation', label: 'S - Situation', type: 'textarea', placeholder: 'ما المشكلة الحالية؟' },
      { id: 'background', label: 'B - Background', type: 'textarea', placeholder: 'الخلفية الطبية ذات الصلة...' },
      { id: 'assessment', label: 'A - Assessment', type: 'textarea', placeholder: 'تقييمك الحالي...' },
      { id: 'recommendation', label: 'R - Recommendation', type: 'textarea', placeholder: 'ما المطلوب فعله؟' }
    ]
  },

  // Genius Features
  {
    id: 'detective',
    name: 'المحقق الطبي',
    icon: 'Search',
    category: ToolCategory.GENIUS,
    description: 'للأمراض النادرة والأعراض الغامضة.',
    systemPromptAddon: 'أنت "المحقق الطبي". ابحث عن الروابط الخفية بين الأعراض غير المترابطة ظاهريًا. فكر خارج الصندوق واقترح أمراضًا نادرة أو متلازمات جينية أو تسممات.',
    inputs: [
        { id: 'profile', label: 'ملف المريض', type: 'text', placeholder: 'العمر، الجنس، العرق، المهنة', width: 'full' },
        { id: 'symptoms', label: 'الأعراض الغامضة', type: 'textarea', placeholder: 'صف الأعراض وتسلسل ظهورها...', required: true },
        { id: 'negatives', label: 'النتائج السلبية (Negative Findings)', type: 'textarea', placeholder: 'ما الأشياء التي تم استبعادها أو غير موجودة؟ (مهم جداً)', width: 'full' },
        { id: 'labs', label: 'نتائج الفحوصات السابقة', type: 'textarea', placeholder: 'النتائج غير الطبيعية...' }
    ]
  },
  {
    id: 'board',
    name: 'المجلس الطبي',
    icon: 'Users',
    category: ToolCategory.GENIUS,
    description: 'محاكاة نقاش استشاريين متعددين.',
    systemPromptAddon: 'أنت "المجلس الطبي". قم بمحاكاة نقاش بين 3 استشاريين (مثلاً: باطنة، جراحة، قلبية) حول الحالة. اعرض وجهة نظر كل تخصص ثم قدم توصية مجمعة.',
    inputs: [
        { id: 'specialties', label: 'التخصصات المطلوبة', type: 'text', placeholder: 'مثال: قلبية، كلى، باطنة', required: true, width: 'full' },
        { id: 'case_summary', label: 'ملخص الحالة', type: 'textarea', required: true },
        { id: 'dilemma', label: 'نقطة الخلاف/السؤال الجوهري', type: 'textarea', placeholder: 'هل نجري العملية أم نعالج دوائياً؟' }
    ]
  },
  {
    id: 'surgical',
    name: 'المخطط الجراحي',
    icon: 'Scissors',
    category: ToolCategory.GENIUS,
    description: 'تشريح وخطوات العمليات.',
    systemPromptAddon: 'أنت "المخطط الجراحي". اشرح التشريح الجراحي، خطوات العملية، الأدوات المطلوبة، ومناطق الخطر (Danger Zones) التي يجب تجنبها.',
    inputs: [
        { id: 'procedure', label: 'اسم العملية', type: 'text', required: true, width: 'full' },
        { id: 'bmi', label: 'BMI المريض (تقريبي)', type: 'number', width: 'half' },
        { id: 'approach', label: 'المدخل الجراحي (اختياري)', type: 'select', options: ['Open', 'Laparoscopic', 'Robotic'], width: 'half' },
        { id: 'history', label: 'عمليات سابقة في المنطقة', type: 'text', width: 'full' },
        { id: 'concern', label: 'مخاوف محددة', type: 'textarea', placeholder: 'مثال: التصاقات شديدة متوقعة...' }
    ]
  },
  {
    id: 'mandm',
    name: 'محلل M&M',
    icon: 'AlertTriangle',
    category: ToolCategory.GENIUS,
    description: 'تحليل الأخطاء والوفيات.',
    systemPromptAddon: 'أنت في وضع "Morbidity & Mortality". ساعد في تحليل الخطأ الطبي بشكل موضوعي لمعرفة السبب الجذري (Root Cause Analysis) واقترح بروتوكول مصارحة المريض (Disclosure).',
    inputs: [
        { id: 'event', label: 'وصف الحدث (الخطأ)', type: 'textarea', required: true },
        { id: 'outcome', label: 'النتيجة على المريض', type: 'select', options: ['لا ضرر', 'ضرر مؤقت', 'ضرر دائم', 'وفاة'], width: 'full' },
        { id: 'factors', label: 'عوامل مساهمة', type: 'textarea', placeholder: 'إرهاق، تعطل جهاز، نقص معلومات...' }
    ]
  },

  // Labs & Imaging
  {
    id: 'lab',
    name: 'محلل المختبر',
    icon: 'FlaskConical',
    category: ToolCategory.LABS_IMAGING,
    description: 'ربط النتائج واكتشاف الأنماط.',
    systemPromptAddon: 'أنت "محلل المختبر". لا تقرأ الأرقام فقط، بل اربط بين النتائج غير الطبيعية لتشخيص الحالة (مثلاً: ارتفاع الكالسيوم مع الفوسفات يشير إلى...).',
    inputs: [
        { id: 'abnormal', label: 'النتائج غير الطبيعية', type: 'textarea', placeholder: 'Na: 120, K: 6.5...', required: true },
        { id: 'context', label: 'سياق المريض', type: 'text', placeholder: 'جفاف، مدرات بول، فشل كلوي...' },
        { id: 'system', label: 'الجهاز المشتبه به', type: 'select', options: ['كلى', 'كبد', 'دم', 'غدد صماء', 'غير محدد'], width: 'half' }
    ]
  },
  {
    id: 'radiology',
    name: 'الأشعة',
    icon: 'ScanLine',
    category: ToolCategory.LABS_IMAGING,
    description: 'تحليل X-ray, CT, MRI.',
    systemPromptAddon: 'أنت "استشاري الأشعة". قم بتحليل الصورة المرفقة بدقة. صف الموجودات غير الطبيعية، واقترح التشخيص الإشعاعي.',
    inputs: [
        { id: 'modality', label: 'نوع الأشعة', type: 'select', options: ['X-Ray', 'CT Scan', 'MRI', 'Ultrasound'], width: 'third' },
        { id: 'body_part', label: 'العضو/المنطقة', type: 'text', width: 'third' },
        { id: 'contrast', label: 'صبغة', type: 'select', options: ['مع صبغة', 'بدون صبغة', 'غير معروف'], width: 'third' },
        { id: 'indication', label: 'دواعي الفحص (Indication)', type: 'textarea', placeholder: 'استبعاد الزائدة، كسر، ورم...' },
        { id: 'note', label: 'ملاحظة', type: 'text', placeholder: 'يرجى إرفاق الصورة للحصول على أفضل نتيجة', width: 'full' }
    ]
  },
  {
    id: 'ecg',
    name: 'ECG',
    icon: 'HeartPulse',
    category: ToolCategory.LABS_IMAGING,
    description: 'تحليل تخطيط القلب.',
    systemPromptAddon: 'أنت "خبير فسيولوجيا القلب". حلل تخطيط القلب المرفق أو الموصوف. ابحث عن فترات PR, QRS, QT، ارتفاعات ST، واضطرابات النظم.',
    inputs: [
        { id: 'rate', label: 'السرعة (Rate)', type: 'number', width: 'third' },
        { id: 'rhythm', label: 'النظم (Rhythm)', type: 'select', options: ['Regular', 'Irregular'], width: 'third' },
        { id: 'symptoms', label: 'الأعراض', type: 'text', placeholder: 'ألم صدر، إغماء...', width: 'third' },
        { id: 'description', label: 'وصف الموجات (إذا لم توجد صورة)', type: 'textarea', placeholder: 'ST elevation in V1-V4...' }
    ]
  },

  // Calculators
  {
    id: 'risk',
    name: 'مقياس المخاطر',
    icon: 'Calculator',
    category: ToolCategory.CALCULATORS,
    description: 'حساب HEART, TIMI, Wells.',
    systemPromptAddon: 'أنت "حاسبة المخاطر الطبية". اطلب المعايير اللازمة لحساب Scores مثل HEART, TIMI, Wells, CHA2DS2-VASc واحسب النتيجة مع التفسير.',
    inputs: [
        { id: 'score_name', label: 'اسم المقياس (Score)', type: 'text', placeholder: 'HEART, Wells, CHADS-VASC...', required: true, width: 'full' },
        { id: 'patient_data', label: 'المعطيات المتوفرة', type: 'textarea', placeholder: 'العمر، عوامل الخطورة، الأعراض...' }
    ]
  },
  {
    id: 'fluids',
    name: 'السوائل والتغذية',
    icon: 'Droplets',
    category: ToolCategory.CALCULATORS,
    description: 'حساب المحاليل و TPN.',
    systemPromptAddon: 'أنت "خبير السوائل". احسب الاحتياج اليومي للسوائل، معامل التصحيح، أو محاليل الإنعاش (Parkland) بدقة.',
    inputs: [
        { id: 'weight', label: 'الوزن (kg)', type: 'number', required: true, width: 'third' },
        { id: 'age_group', label: 'الفئة العمرية', type: 'select', options: ['بالغ', 'طفل', 'رضيع'], width: 'third' },
        { id: 'type', label: 'نوع الحساب', type: 'select', options: ['احتياج يومي (Maintenance)', 'جفاف (Dehydration)', 'حروق (Parkland)'], width: 'third' },
        { id: 'comorbidities', label: 'أمراض مصاحبة', type: 'text', placeholder: 'فشل قلب، فشل كلوي...' }
    ]
  },
  {
    id: 'peds',
    name: 'طب الأطفال',
    icon: 'Baby',
    category: ToolCategory.CALCULATORS,
    description: 'جرعات الإنعاش والأنابيب.',
    systemPromptAddon: 'أنت "خبير طب الأطفال". احسب جرعات الأدوية بدقة شديدة بناءً على الوزن، مقاس أنبوب الرغامى، وجرعات الصدمة الكهربائية.',
    inputs: [
      { id: 'weight', label: 'الوزن (kg)', type: 'number', required: true, width: 'half' },
      { id: 'age', label: 'العمر', type: 'text', placeholder: 'مثال: 5 سنوات', width: 'half' },
      { id: 'condition', label: 'الحالة السريرية', type: 'select', options: ['إنعاش (CPR)', 'نوبة تشنج', 'ربو حاد', 'تحسس (Anaphylaxis)', 'تخدير (Intubation)'], width: 'full' },
      { id: 'allergies', label: 'حساسية أدوية', type: 'text', width: 'full' }
    ]
  }
];
