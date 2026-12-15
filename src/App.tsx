import React from 'react'
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, Award, BadgeCheck, Brain, Camera, Check, ChevronDown, ChevronLeft, ChevronRight, Clock3, Download, Flame, Mail, Mic, Pause, Play, RotateCcw, Send, Sparkles, Square, Target, Timer, Trophy, X } from "lucide-react";

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.3 0-1.1-.1-2.1-.1-2.1 0-3.6 1.3-3.6 3.7V11H8v3h2.5v7h3z" /></svg>
  );
}
function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M16 3c.2 2.1 1.5 3.6 3.7 3.8v3c-1.4 0-2.6-.4-3.7-1.1v5.6c0 2.9-2 4.7-4.7 4.7A4.5 4.5 0 0 1 6.8 14.5c0-2.5 2-4.4 4.6-4.4.3 0 .6 0 .9.1v3.1a1.7 1.7 0 0 0-.9-.3 1.6 1.6 0 0 0-1.6 1.6 1.6 1.6 0 0 0 1.6 1.6c.9 0 1.6-.7 1.6-1.7V3h3z" /></svg>
  );
}
function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" /></svg>
  );
}
function ThreadsIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M12 8a4 4 0 1 0 4 4c0-3-2-4.5-4-5-2.5-.6-6 .5-6 3.5 0 2.5 2 3.5 4 3.5 2 0 3.5-1 4-2.5.4-1.2.5-4-.5-6.5C12.5 3 9 3.5 7 6c-1.8 2.3-2 6-.5 8.5 1.5 2.6 4.5 4 8 3.5 3-.4 5-2 5.5-5" /></svg>
  );
}
function SocialRow() {
  const links = [
    { label: "Facebook", Icon: FacebookIcon },
    { label: "TikTok", Icon: TikTokIcon },
    { label: "Instagram", Icon: InstagramIcon },
    { label: "Threads", Icon: ThreadsIcon },
  ];
  return (
    <div className="flex items-center justify-center gap-2">
      {links.map(({ label, Icon }) => (
        <span key={label} role="img" aria-label={label} title={`${label} — الرابط غير مفعّل حالياً`} aria-disabled="true" className="grid h-11 w-11 cursor-not-allowed place-items-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--muted-2)] opacity-60">
          <Icon />
          <span className="sr-only">{label} — الرابط غير مفعّل حالياً</span>
        </span>
      ))}
    </div>
  );
}

const frameworks = [
  {
    id: "PREP",
    name: "PREP",
    title: "ابدأ بالفكرة، واختم بها",
    desc: "إطار سريع يجعل حديثك واضحًا من أول ثانية إلى آخر ثانية، حتى لو لم تجهّز مسبقًا.",
    steps: [
      { k: "Point", ar: "الفكرة", d: "قل رأيك بجملة واحدة واضحة." },
      { k: "Reason", ar: "السبب", d: "اشرح لماذا تعتقد ذلك." },
      { k: "Example", ar: "المثال", d: "ادعم كلامك بمثال حيّ." },
      { k: "Point", ar: "الفكرة مجددًا", d: "أعد الفكرة لتثبت في ذهن المستمع." },
    ],
    use: "مثالي لآراء سريعة، واجتماعات، ومقابلات العمل.",
  },
  {
    id: "STAR",
    name: "STAR",
    title: "حوّل تجربتك إلى قصة مقنعة",
    desc: "إطار يبني قصتك بتسلسل منطقي يجعل المستمع يرى ما فعلته، لا أن يسمعه فقط.",
    steps: [
      { k: "Situation", ar: "الموقف", d: "ضع المستمع داخل المشهد." },
      { k: "Task", ar: "المهمة", d: "وضّح ما كان مطلوبًا منك." },
      { k: "Action", ar: "الفعل", d: "اشرح ما فعلته أنت تحديدًا." },
      { k: "Result", ar: "النتيجة", d: "اختم بما تحقق وما تعلمته." },
    ],
    use: "مثالي للمقابلات، وعرض الإنجازات، ورواية التجارب.",
  },
  {
    id: "PPF",
    name: "PPF",
    title: "من الماضي إلى المستقبل",
    desc: "إطار يربط ما كان، بما هو الآن، بما سيكون، ويمنح حديثك عمقًا واتجاهًا.",
    steps: [
      { k: "Past", ar: "الماضي", d: "ابدأ مما حدث وكيف بدأ الأمر." },
      { k: "Present", ar: "الحاضر", d: "صِف الوضع الآن وما تغيّر." },
      { k: "Future", ar: "المستقبل", d: "اختم برؤيتك أو خطوتك القادمة." },
    ],
    use: "مثالي لعرض التطور، والمشاريع، والرؤية الشخصية.",
  },
  {
    id: "MECE",
    name: "MECE",
    title: "قسّم الفكرة دون أن تضيع",
    desc: "إطار ينظّم أفكارك في أقسام متكاملة لا تتكرر ولا تترك فراغًا.",
    steps: [
      { k: "Mutually Exclusive", ar: "بدون تكرار", d: "كل فكرة في مكانها فقط." },
      { k: "Collectively Exhaustive", ar: "بدون نقص", d: "تغطي كل جوانب الموضوع." },
      { k: "Structure", ar: "بنية واضحة", d: "رتبها من الأهم إلى الأقل أهمية." },
      { k: "Conclusion", ar: "خلاصة", d: "اجمعها في رسالة واحدة قوية." },
    ],
    use: "مثالي للتحليل، والعروض المهنية، والقرارات المعقدة.",
  },
];

const programs = [
  {
    name: "انطلق",
    days: "7 أيام",
    price: "$9",
    promise: "اكسر خوفك من الكاميرا",
    features: ["موضوع سهل يوميًا", "إطار تدريب واحد", "فيديو واحد جاهز"],
    icon: Flame,
    popular: false,
  },
  {
    name: "ثِق",
    days: "14 يومًا",
    price: "$15",
    promise: "تكلّم بثقة وبدون تردد",
    features: ["مواضيع عمل وحياة", "تقييم الطلاقة والوضوح", "3 فيديوهات جاهزة"],
    icon: Target,
    popular: true,
  },
  {
    name: "تَصَدَّر",
    days: "30 يومًا",
    price: "$24",
    promise: "تصبح متحدثًا يُعتمد عليه",
    features: ["كل الأطر الأربعة", "10 فيديوهات جاهزة", "شهادة إتمام + ملف تقدّم"],
    icon: Trophy,
    popular: false,
  },
];

const topics = [
  { n: "01", text: "هل يجب أن يتعلم كل شخص مهارة التحدث أمام الكاميرا؟", tag: "رأي" },
  { n: "02", text: "هل العمل الحر أفضل من الوظيفة؟", tag: "مقارنة" },
  { n: "03", text: "هل الشهادة الجامعية ما زالت مهمة في زمن الذكاء الاصطناعي؟", tag: "مستقبل" },
  { n: "04", text: "هل الذكاء الاصطناعي سيأخذ وظائفنا؟", tag: "مستقبل" },
  { n: "05", text: "هل الفشل ضروري للنجاح؟", tag: "تجربة" },
  { n: "06", text: "لو كان أمامك دقيقة لتقنع شركة بتوظيفك، ماذا ستقول؟", tag: "مقابلة" },
  { n: "07", text: "ما العادة الصغيرة التي أحدثت فرقاً كبيراً في حياتك؟", tag: "تجربة" },
  { n: "08", text: "هل الانضباط أهم من الحافز لتحقيق الأهداف؟", tag: "رأي" },
  { n: "09", text: "كيف تتعامل مع النقد عندما لا تتفق معه؟", tag: "مهارات" },
  { n: "10", text: "ما المهارة التي ينبغي أن يتعلمها الجميع اليوم؟", tag: "تعليم" },
  { n: "11", text: "هل العمل عن بُعد يجعلنا أكثر إنتاجية؟", tag: "مقارنة" },
  { n: "12", text: "احكِ عن قرار صعب اتخذته وما الذي تعلمته منه.", tag: "قصة" },
  { n: "13", text: "كيف تشرح فكرة معقدة لشخص لا يعرف عنها شيئاً؟", tag: "تواصل" },
  { n: "14", text: "ما الذي يجعل الفريق ناجحاً حتى مع اختلاف أفراده؟", tag: "عمل" },
  { n: "15", text: "هل ينبغي أن تكون وسائل التواصل جزءاً من حياتنا المهنية؟", tag: "رأي" },
  { n: "16", text: "ما الكتاب أو المحتوى الذي غيّر طريقة تفكيرك؟", tag: "ثقافة" },
  { n: "17", text: "كيف تنظم وقتك عندما تتعدد المهام؟", tag: "إنتاجية" },
  { n: "18", text: "ما الفرق بين الثقة بالنفس والغرور؟", tag: "تواصل" },
  { n: "19", text: "هل المال هو المقياس الأهم للنجاح؟", tag: "نقاش" },
  { n: "20", text: "صف مشروعاً تتمنى أن تبدأه ولماذا؟", tag: "طموح" },
  { n: "21", text: "كيف تتصرف عندما تفشل خطتك في اللحظة الأخيرة؟", tag: "مواقف" },
  { n: "22", text: "ما الذي يجعل العرض التقديمي مقنعاً وسهل التذكر؟", tag: "عروض" },
  { n: "23", text: "هل يجب أن يغيّر الإنسان رأيه عندما تظهر أدلة جديدة؟", tag: "تفكير" },
  { n: "24", text: "ما نصيحة مهنية كنت تتمنى سماعها في بداية مسيرتك؟", tag: "مهنة" },
  { n: "25", text: "كيف تختار بين فرصة آمنة وفرصة تحمل مخاطرة محسوبة؟", tag: "قرارات" },
  { n: "26", text: "ما دور الاستماع الجيد في بناء العلاقات؟", tag: "تواصل" },
  { n: "27", text: "لو امتلكت ساعة إضافية كل يوم، كيف ستستخدمها؟", tag: "خيال" },
  { n: "28", text: "ما التغيير الذي تتمنى رؤيته في مجتمعك؟", tag: "مجتمع" },
  { n: "29", text: "كيف تحافظ على التعلم في عالم تتغير فيه المهارات بسرعة؟", tag: "تعلم" },
  { n: "30", text: "قدّم نفسك في دقيقة واحدة بطريقة لا تُنسى.", tag: "تحدي" },
];

const sliderTopics = [
  { text: "هل العمل الحر أفضل من الوظيفة؟", topicIndex: 1 },
  { text: "هل الشهادة الجامعية ما زالت مهمة في زمن الذكاء الاصطناعي؟", topicIndex: 2 },
  { text: "هل الفشل ضروري للنجاح؟", topicIndex: 4 },
  { text: "هل الذكاء الاصطناعي سيأخذ وظائفنا أم سيصنع وظائف جديدة؟", topicIndex: 3 },
];

const faqs = [
  { q: "هل أحتاج خبرة؟", a: "لا. تبدأ من الصفر، بمواضيع سهلة وإطار واحد، وتتدرج يومًا بعد يوم حتى تصل إلى مواضيع أصعب وأطول." },
  { q: "كم أحتاج يوميًا؟", a: "60 ثانية فقط من التحدث. دقيقة واحدة مركّزة كل يوم تكفي لبناء العادة، وتحسين الوضوح، وكسر رهبة الكاميرا." },
  { q: "هل أستطيع الإلغاء؟", a: "نعم. يمكنك الإلغاء في أي وقت، وتبقى الفيديوهات التي أنجزتها وملف تقدمك مرجعًا لك." },
];

const checkLabels = ["أكملت 60 ثانية", "قلت رأيي بوضوح", "ختمت بجملة واضحة"];

type PageId = "privacy" | "terms" | "cookies" | "about" | "support";

const infoPages: Record<Exclude<PageId, "support">, { title: string; intro: string; sections: { heading: string; paragraphs: string[]; list?: string[] }[] }> = {
  privacy: {
    title: "سياسة الخصوصية",
    intro: "نحترم خصوصيتك ونلتزم بحماية بياناتك. توضح هذه السياسة ما نجمعه، ولماذا نجمعه، وكيف نتعامل معه.",
    sections: [
      { heading: "ما الذي نجمعه؟", paragraphs: ["عند الاشتراك في نشرتنا أو إنشاء حساب، قد نطلب اسمك وبريدك الإلكتروني فقط، وذلك لمراسلتك بخصوص التدريب والاشتراك."], list: ["الاسم والبريد الإلكتروني عند الاشتراك.", "بيانات التدريب الأساسية مثل تقدمك في البرنامج وعدد الأيام المكتملة.", "بيانات الدفع الأساسية التي يعالجها مزود الدفع الآمن مباشرة."] },
      { heading: "التسجيلات الصوتية", paragraphs: ["في التجربة المجانية، يبقى تسجيل صوتك على جهازك فقط. لا يتم رفع التسجيلات الصوتية إلى خوادمنا، ولا تُرسل إلى أي طرف ثالث، ولا تُستخدم لأي غرض آخر."] },
      { heading: "بيانات الدفع", paragraphs: ["تتم عمليات الدفع عبر مزود دفع آمن ومتوافق مع معايير الحماية. نحن لا نستلم أرقام بطاقاتك ولا نخزنها على أنظمتنا."] },
      { heading: "كيف نستخدم بياناتك؟", paragraphs: ["نستخدم بياناتك لتقديم الخدمة، وتحسين تجربة التدريب، والرد على طلبات الدعم. لا نبيع بياناتك الشخصية، ولا نشاركها مع معلنين، ولا نستخدمها لأغراض تسويقية دون موافقتك."] },
      { heading: "حقوقك", paragraphs: ["يمكنك طلب الاطلاع على بياناتك أو تصحيحها أو حذفها في أي وقت. يكفي مراسلتنا على support@sotak.app وسنرد خلال مدة معقولة."] },
      { heading: "التواصل معنا", paragraphs: ["لأي استفسار حول الخصوصية، راسلنا على: support@sotak.app"] },
    ],
  },
  terms: {
    title: "سياسة الاستخدام",
    intro: "باستخدامك منصة صَوْتَك فأنت توافق على الشروط التالية. يرجى قراءتها بعناية قبل الاشتراك.",
    sections: [
      { heading: "طبيعة الخدمة", paragraphs: ["صَوْتَك منصة تدريب شخصي تساعدك على التحدث بثقة أمام الكاميرا من خلال تدريبات يومية قصيرة وأطر منظمة. الخدمة مخصصة للاستخدام الشخصي والتدريب الذاتي."] },
      { heading: "الأهلية", paragraphs: ["يجب أن يكون عمرك 16 سنة على الأقل لاستخدام الخدمة. إذا كنت دون ذلك، يلزم موافقة ولي الأمر أو الوصي القانوني."] },
      { heading: "الاستخدام المقبول", paragraphs: ["نطلب منك عدم نشر محتوى مسيء أو مخالف، وعدم إساءة استخدام المنصة، وعدم مشاركة حسابك مع أشخاص آخرين. يمنحك الاشتراك حق الوصول لبرنامجك المختار فقط خلال مدة البرنامج المتفق عليها."] },
      { heading: "النتائج والالتزام", paragraphs: ["نلتزم بتقديم تدريب منظم ومواضيع يومية وأطر واضحة. لا نضمن نتيجة محددة، فالتحسن يعتمد على التزامك بالتدريب اليومي. دقيقة واحدة يوميًا بانتظام تصنع الفرق."] },
      { heading: "إيقاف الخدمة", paragraphs: ["نحتفظ بحق إيقاف الخدمة أو تعليق الحساب في حال إساءة الاستخدام أو مخالفة هذه الشروط، مع إشعارك عند الإمكان."] },
      { heading: "الأسعار والدفع", paragraphs: ["جميع الأسعار معروضة بالدولار الأمريكي (USD). قد تتغير الأسعار مستقبلًا، وسيتم إشعارك قبل أي تغيير يؤثر على اشتراكك الحالي."] },
    ],
  },
  cookies: {
    title: "سياسة الكوكيز",
    intro: "نستخدم ملفات تعريف الارتباط (الكوكيز) بطريقة محدودة وواضحة لتحسين عمل المنصة وتجربتك.",
    sections: [
      { heading: "ما هي الكوكيز؟", paragraphs: ["الكوكيز ملفات صغيرة يخزنها متصفحك على جهازك. تساعد المواقع على تذكر تفضيلاتك والعمل بشكل صحيح."] },
      { heading: "الكوكيز الأساسية", paragraphs: ["هذه ضرورية لعمل المنصة، مثل تسجيل الدخول وحفظ موضعك في التدريب وتشغيل المؤقت. لا تعمل الخدمة بشكل سليم بدونها."] },
      { heading: "كوكيز التحليلات", paragraphs: ["نستخدم كوكيز تحليلات مجهولة المصدر لفهم كيفية استخدام المنصة، مثل الصفحات الأكثر زيارة، وذلك لتحسين المحتوى والتدريبات. لا نربط هذه البيانات بهويتك مباشرة."] },
      { heading: "التجربة المجانية", paragraphs: ["في التجربة المجانية لا نستخدم كوكيز إعلانية. لن ترى إعلانات مخصصة مبنية على نشاطك هنا."] },
      { heading: "التحكم في الكوكيز", paragraphs: ["يمكنك تعطيل الكوكيز أو حذفها من إعدادات متصفحك في أي وقت. قد يؤثر ذلك على بعض وظائف المنصة مثل حفظ تقدمك."] },
    ],
  },
  about: {
    title: "من نحن",
    intro: "صَوْتَك وُلد من ملاحظة بسيطة: كثير من الموهوبين يصمتون أمام الكاميرا، ليس لأنهم بلا فكرة، بل لأنهم لم يتدربوا على قولها.",
    sections: [
      { heading: "قصتنا", paragraphs: ["بدأنا صَوْتَك لمساعدة المتحدثين بالعربية على التحدث بثقة أمام الكاميرا، في العمل والدراسة وصناعة المحتوى. صممنا تجربة قصيرة ومنظمة تناسب يومك المزدحم."] },
      { heading: "رسالتنا", paragraphs: ["رسالتنا: «صوتك يستحق أن يُسمَع». نؤمن أن كل شخص لديه ما يقوله، ويحتاج فقط إلى دقيقة تدريب يوميًا وإطار واضح يبدأ منه."] },
      { heading: "طريقتنا", paragraphs: ["طريقتنا تجمع بين الاستمرارية والبنية: 60 ثانية تدريب يوميًا، وأربعة أطر تساعدك على البدء والانتهاء بثقة: PREP و STAR و PPF و MECE."] },
      { heading: "لمن صُممت صَوْتَك؟", paragraphs: ["للمبتدئين الذين يخافون من الكاميرا، ولصناع المحتوى الذين يريدون حضورًا أوضح، وللباحثين عن عمل يستعدون للمقابلات، وللطلاب الذين يقدمون عروضًا."] },
    ],
  },
};

export default function App() {
  const [activeFramework, setActiveFramework] = useState("PREP");
  const [selectedTopic, setSelectedTopic] = useState(0);
  const [selectedProgram, setSelectedProgram] = useState("ثِق");
  const [openFaq, setOpenFaq] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(60);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const timerRef = useRef<number | null>(null);
  const [trialMode, setTrialMode] = useState<"read" | "fill">("read");
  const [trialElapsed, setTrialElapsed] = useState(0);
  const [trialRunning, setTrialRunning] = useState(false);
  const [trialFinished, setTrialFinished] = useState(false);
  const [trialReason, setTrialReason] = useState("");
  const [trialExample, setTrialExample] = useState("");
  const [trialDemo, setTrialDemo] = useState("PREP");
  const trialTimerRef = useRef<number | null>(null);
  const [activePage, setActivePage] = useState<PageId | null>(null);
  const [supportName, setSupportName] = useState("");
  const [supportEmail, setSupportEmail] = useState("");
  const [supportType, setSupportType] = useState("تقني");
  const [supportMessage, setSupportMessage] = useState("");
  const [supportBusy, setSupportBusy] = useState(false);
  const [supportDone, setSupportDone] = useState(false);
  const [supportError, setSupportError] = useState<string | null>(null);
  const [waveBoost, setWaveBoost] = useState(false);
  const [typedCount, setTypedCount] = useState(0);
  const [cycleIndex, setCycleIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [topicBarIndex, setTopicBarIndex] = useState(0);
  const [topicBarPaused, setTopicBarPaused] = useState(false);
  const [topicBarCycle, setTopicBarCycle] = useState(0);
  const topicBarTimerRef = useRef<number | null>(null);
  const waveTimeoutRef = useRef<number | null>(null);
  const heroPrefix = "تكلّم بثقة ";
  const heroPhrases = ["أمام الكاميرا"];
  const waveHeights = [14, 26, 18, 32, 22, 30, 16, 28, 20, 34, 24, 18, 30, 16, 26, 20, 32, 22, 28, 15, 25, 19, 30, 21];
  const triggerWaveBoost = () => {
    setWaveBoost(true);
    if (waveTimeoutRef.current) window.clearTimeout(waveTimeoutRef.current);
    waveTimeoutRef.current = window.setTimeout(() => setWaveBoost(false), 3000);
  };
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);
  useEffect(() => {
    if (reducedMotion) { setTypedCount(heroPrefix.length); return; }
    if (typedCount >= heroPrefix.length) return;
    const t = window.setTimeout(() => setTypedCount((c) => c + 1), 55);
    return () => window.clearTimeout(t);
  }, [typedCount, reducedMotion, heroPrefix.length]);
  useEffect(() => {
    if (reducedMotion || typedCount < heroPrefix.length) return;
    const id = window.setInterval(() => setCycleIndex((i) => (i + 1) % heroPhrases.length), 2500);
    return () => window.clearInterval(id);
  }, [typedCount, reducedMotion, heroPrefix.length, heroPhrases.length]);
  useEffect(() => {
    if (reducedMotion || topicBarPaused) return;
    topicBarTimerRef.current = window.setInterval(() => setTopicBarIndex((i) => (i + 1) % sliderTopics.length), 4000);
    return () => { if (topicBarTimerRef.current) window.clearInterval(topicBarTimerRef.current); };
  }, [reducedMotion, topicBarPaused, topicBarCycle]);
  useEffect(() => {
    const els = Array.from(document.querySelectorAll(".reveal"));
    if (reducedMotion) { els.forEach((el) => el.classList.add("is-visible")); return; }
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-visible"); obs.unobserve(en.target); } });
    }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [reducedMotion]);

  // Real audio recording — MediaRecorder only, stays on this device.
  const [isRecording, setIsRecording] = useState(false);
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null);
  const [recordedDuration, setRecordedDuration] = useState(0);
  const [micError, setMicError] = useState<string | null>(null);
  const [checks, setChecks] = useState([false, false, false]);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const streamRef = useRef<MediaStream | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const trialElapsedRef = useRef(0);

  const framework = frameworks.find((f) => f.id === activeFramework)!;

  useEffect(() => { trialElapsedRef.current = trialElapsed; }, [trialElapsed]);

  useEffect(() => {
    if (!running) return;
    timerRef.current = window.setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          setRunning(false);
          setFinished(true);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => { if (timerRef.current) window.clearInterval(timerRef.current); };
  }, [running]);

  useEffect(() => {
    if (!trialRunning) return;
    trialTimerRef.current = window.setInterval(() => {
      setTrialElapsed((s) => {
        if (s + 1 >= 60) {
          setTrialRunning(false);
          setTrialFinished(true);
          if (recorderRef.current && recorderRef.current.state !== "inactive") {
            try { recorderRef.current.stop(); } catch { /* already stopped */ }
          }
          return 60;
        }
        return s + 1;
      });
    }, 1000);
    return () => { if (trialTimerRef.current) window.clearInterval(trialTimerRef.current); };
  }, [trialRunning]);

  // Stop the microphone tracks when the component unmounts.
  useEffect(() => () => {
    if (recorderRef.current && recorderRef.current.state !== "inactive") {
      try { recorderRef.current.stop(); } catch { /* already stopped */ }
    }
    streamRef.current?.getTracks().forEach((t) => t.stop());
    if (recordedUrl) URL.revokeObjectURL(recordedUrl);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const resetTimer = () => { setRunning(false); setFinished(false); setSecondsLeft(60); };
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const progress = ((60 - secondsLeft) / 60) * 100;
  const trialProgress = (trialElapsed / 60) * 100;
  const trialActiveStep = trialFinished ? 3 : Math.min(Math.floor(trialElapsed / 15), 3);
  const trialRemaining = 60 - trialElapsed;
  const resetTrial = () => { setTrialRunning(false); setTrialFinished(false); setTrialElapsed(0); };
  const clearTrialAnswers = () => { setTrialReason(""); setTrialExample(""); resetTrial(); };
  const trialFrameworks = [
    { id: "PREP", desc: "ابدأ برأيك، وادعمه، ثم اختم به — أسرع طريق لكلام واضح." },
    { id: "STAR", desc: "حوّل تجربتك إلى قصة: موقف، مهمة، فعل، ونتيجة." },
    { id: "PPF", desc: "اربط الماضي بالحاضر، ثم اختم برؤيتك للمستقبل." },
    { id: "MECE", desc: "قسّم فكرتك إلى أجزاء متكاملة لا تتكرر ولا تنقص." },
  ];
  const trialFramework = trialFrameworks.find((f) => f.id === trialDemo)!;

  const stopStream = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
  };

  const startRecording = async () => {
    setMicError(null);
    if (recorderRef.current && recorderRef.current.state !== "inactive") return;
    if (!navigator.mediaDevices?.getUserMedia) {
      setMicError("لم نستطع الوصول للميكروفون. اسمح بالوصول من المتصفح ثم حاول مرة أخرى.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      chunksRef.current = [];
      const recorder = new MediaRecorder(stream);
      recorderRef.current = recorder;
      recorder.ondataavailable = (e) => { if (e.data.size > 0) chunksRef.current.push(e.data); };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || "audio/webm" });
        if (blob.size > 0) {
          setRecordedUrl((old) => { if (old) URL.revokeObjectURL(old); return URL.createObjectURL(blob); });
          setRecordedDuration(trialElapsedRef.current);
        }
        setIsRecording(false);
        stopStream();
      };
      recorder.start(250);
      setIsRecording(true);
    } catch {
      setMicError("لم نستطع الوصول للميكروفون. اسمح بالوصول من المتصفح ثم حاول مرة أخرى.");
      setIsRecording(false);
    }
  };

  const stopRecording = () => {
    setTrialRunning(false);
    if (recorderRef.current && recorderRef.current.state !== "inactive") {
      try { recorderRef.current.stop(); } catch { setIsRecording(false); stopStream(); }
    } else {
      setIsRecording(false);
      stopStream();
    }
  };

  const startSession = async () => {
    if (trialFinished) {
      resetTrial();
      setTrialElapsed(0);
      trialElapsedRef.current = 0;
    }
    setTrialFinished(false);
    setTrialRunning(true);
    await startRecording();
  };

  const toggleTrialTimer = async () => {
    if (trialRunning) {
      setTrialRunning(false);
      if (recorderRef.current && recorderRef.current.state === "recording") {
        try { recorderRef.current.pause(); } catch { /* ignore */ }
      }
      return;
    }
    if (trialFinished) {
      await startSession();
      return;
    }
    if (trialElapsed > 0) {
      setTrialRunning(true);
      if (recorderRef.current && recorderRef.current.state === "paused") {
        try { recorderRef.current.resume(); } catch { /* ignore */ }
      } else if (!isRecording && !recordedUrl) {
        await startRecording();
      }
      return;
    }
    await startSession();
  };

  const clearRecording = () => {
    if (recorderRef.current && recorderRef.current.state !== "inactive") {
      try { recorderRef.current.stop(); } catch { /* ignore */ }
    }
    stopStream();
    setRecordedUrl((old) => { if (old) URL.revokeObjectURL(old); return null; });
    setRecordedDuration(0);
    setChecks([false, false, false]);
    setMicError(null);
    setIsRecording(false);
    resetTrial();
  };

  const allChecked = checks.every(Boolean);
  const formatDuration = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  const closePage = () => setActivePage(null);

  useEffect(() => {
    if (!activePage) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") closePage(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activePage]);

  const submitSupport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (supportBusy) return;
    if (!supportName.trim() || !supportEmail.trim() || !supportMessage.trim()) { setSupportError("يرجى تعبئة الاسم والبريد والرسالة."); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(supportEmail.trim())) { setSupportError("يرجى إدخال بريد إلكتروني صحيح."); return; }
    setSupportBusy(true);
    setSupportError(null);
    setSupportDone(false);
    const value = { name: supportName.trim(), email: supportEmail.trim(), type: supportType, message: supportMessage.trim(), created_at: new Date().toISOString() };
    const idempotency_key = `support-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    try {
      const res = await fetch("actions", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ action: "records.create", args: { collection: "support_messages", value, idempotency_key } }) });
      const json = await res.json().catch(() => null);
      if (!res.ok || !json || json.error) throw new Error(json?.error || "تعذر إرسال الرسالة. حاول مرة أخرى.");
      setSupportDone(true);
      setSupportName(""); setSupportEmail(""); setSupportMessage(""); setSupportType("تقني");
    } catch (err) {
      setSupportError(err instanceof Error ? err.message : "تعذر إرسال الرسالة. حاول مرة أخرى.");
    } finally {
      setSupportBusy(false);
    }
  };

  return (
    <div data-safe-area-inset-root dir="rtl" lang="ar" style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)", minHeight: "100vh", background: "var(--bg)" }} className="overflow-x-clip text-[var(--cream)]">
      {/* Header */}
      <header data-safe-area-sticky-top style={{ top: "var(--safe-area-inset-top)" }} className="sticky z-40 border-b border-[var(--line)] bg-[#161310]/90 backdrop-blur-md">
        <div className="mx-auto grid max-w-6xl grid-cols-[auto_1fr_auto] items-center gap-3 px-4 py-3 sm:px-6">
          <a href="#top" className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[var(--amber)] text-[#1a1206]"><Mic size={20} strokeWidth={2.4} /></span>
            <span className="leading-none">
              <span className="font-display block text-[22px] font-black tracking-tight">صَوْتَك</span>
              <span className="block text-[11px] text-[var(--muted)]">SOTAK</span>
            </span>
          </a>
          <nav className="hidden items-center justify-center gap-6 text-sm font-medium text-[var(--muted)] md:flex">
            <a href="#how" className="hover:text-white">كيف يعمل؟</a>
            <a href="#frameworks" className="hover:text-white">أطر التدريب</a>
            <a href="#programs" className="hover:text-white">البرامج</a>
            <a href="#topics" className="hover:text-white">مواضيع</a>
            <a href="#faq" className="hover:text-white">أسئلة</a>
          </nav>
          <button onClick={() => { triggerWaveBoost(); scrollTo("programs"); }} className="cta-pulse rounded-full bg-[var(--amber)] px-4 py-2.5 text-sm font-bold text-[#1a1206] shadow-[0_8px_28px_rgba(242,182,60,.28)] hover:bg-[var(--amber-2)]">ابدأ مجانًا</button>
        </div>
      </header>

      <main id="top">
        {/* HERO */}
        <section>
          <div className="mx-auto w-full max-w-[760px] px-4 pb-14 pt-10 text-center sm:px-6 sm:pt-14">
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-1.5 text-[13px] font-bold text-[var(--amber-2)]"><Mic size={14} /> صَوْتَك</p>
              <h1 className="font-display min-h-[1.08em] text-[clamp(2.4rem,8vw,4.2rem)] font-black leading-[1.15] tracking-tight [overflow-wrap:anywhere]">
                <span>{heroPrefix.slice(0, typedCount)}</span><span key={cycleIndex} className="type-cycle text-[var(--amber)]">{heroPhrases[cycleIndex]}</span><span aria-hidden className="type-cursor" /> في <span className="text-[var(--amber)]">30 يومًا</span>
              </h1>
              <p className="mx-auto mt-5 max-w-xl text-[17px] leading-8 text-[var(--muted)] sm:text-lg sm:leading-9">
                تدريب يومي بدقيقة واحدة يحوّل خوفك من الكاميرا إلى حضور واثق.
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <button onClick={() => { triggerWaveBoost(); scrollTo("first-win"); }} className="cta-pulse rounded-full bg-[var(--amber)] px-6 py-3.5 font-bold text-[#1a1206] hover:bg-[var(--amber-2)]">جرّب أول انتصار لك - مجانًا</button>
                <button onClick={() => scrollTo("programs")} className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-6 py-3.5 font-bold hover:border-[var(--amber)]">شاهد البرامج</button>
              </div>
              <div aria-hidden="true" className={`voice-wave mt-7 justify-center ${waveBoost ? "voice-wave--boost" : ""}`}>
                {waveHeights.map((h, i) => (
                  <span key={i} className="voice-wave__bar" style={{ height: `${h}px`, animationDelay: `${(i % 7) * 0.12}s` }} />
                ))}
              </div>

              {/* Topic bar */}
              <div
                className="mt-8"
                onMouseEnter={() => setTopicBarPaused(true)}
                onMouseLeave={() => setTopicBarPaused(false)}
                onFocus={() => setTopicBarPaused(true)}
                onBlur={() => setTopicBarPaused(false)}
              >
                <div className="flex flex-wrap items-center justify-center gap-3 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-3 sm:px-5">
                  <p className="min-w-0 flex-1 basis-56 text-right text-sm font-bold leading-7 [overflow-wrap:anywhere] sm:text-base">موضوع اليوم: <span key={topicBarIndex} className="topic-slide text-[var(--amber-2)]">{sliderTopics[topicBarIndex].text}</span></p>
                  <button
                    type="button"
                    onClick={() => scrollTo("first-win")}
                    className="shrink-0 rounded-full bg-[var(--amber)] px-5 py-2.5 text-sm font-black text-[#1a1206] transition hover:bg-[var(--amber-2)]"
                  >
                    تحدث الآن
                  </button>
                  <button
                    type="button"
                    aria-label="الموضوع التالي"
                    onClick={() => { setTopicBarIndex((i) => (i + 1) % sliderTopics.length); setTopicBarCycle((c) => c + 1); }}
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[var(--line)] text-[var(--muted)] transition hover:border-[var(--amber)] hover:text-[var(--amber)]"
                  >
                    <ChevronLeft size={18} />
                  </button>
                </div>
                <div className="mt-3 flex items-center justify-center gap-2" role="tablist" aria-label="اختر موضوعًا">
                  {sliderTopics.map((t, i) => (
                    <button
                      key={t.text}
                      type="button"
                      role="tab"
                      aria-selected={topicBarIndex === i}
                      aria-label={`الموضوع ${i + 1}: ${t.text}`}
                      onClick={() => { setTopicBarIndex(i); setTopicBarCycle((c) => c + 1); }}
                      className={`h-2.5 rounded-full transition-all ${topicBarIndex === i ? "w-7 bg-[var(--amber)]" : "w-2.5 bg-white/25 hover:bg-white/50"}`}
                    />
                  ))}
                </div>
              </div>
              <div className="mt-9 grid grid-cols-3 divide-x divide-x-reverse divide-[var(--line)] rounded-3xl border border-[var(--line)] bg-[var(--surface)]/80">
                <div className="px-3 py-4 text-center sm:px-5"><p className="font-display text-2xl font-black text-[var(--amber)] sm:text-3xl">30</p><p className="mt-1 text-[12px] leading-5 text-[var(--muted)] sm:text-sm">موضوع</p></div>
                <div className="px-3 py-4 text-center sm:px-5"><p className="font-display text-2xl font-black text-[var(--amber)] sm:text-3xl">4</p><p className="mt-1 text-[12px] leading-5 text-[var(--muted)] sm:text-sm">أطر</p></div>
                <div className="px-3 py-4 text-center sm:px-5"><p className="font-display text-2xl font-black text-[var(--amber)] sm:text-3xl">60</p><p className="mt-1 text-[12px] leading-5 text-[var(--muted)] sm:text-sm">ثانية يوميًا</p></div>
              </div>
          </div>
        </section>

        {/* FIRST WIN */}
        <section id="first-win" className="border-b border-[var(--line)] bg-[var(--bg-soft)]">
          <div className="mx-auto max-w-[1100px] px-4 py-14 sm:px-6 sm:py-20">
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-2 text-sm font-bold text-[var(--amber)]">تجربة موجّهة · دقيقة واحدة</p>
              <h2 className="font-display text-[clamp(1.9rem,6vw,3rem)] font-black leading-tight [overflow-wrap:anywhere]">أول انتصار لك - في 60 ثانية</h2>
              <p className="mx-auto mt-3 text-[17px] leading-8 text-[var(--muted)]">لا تحتاج خبرة. سنمسك يدك خطوة بخطوة. هذا التدريب لا يُسجَّل ولا يُحفظ هنا.</p>
              <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-sm font-bold text-[var(--amber-2)]"><BadgeCheck size={16} /> خاص · لا يُحفظ ولا يُرسل</p>
            </div>

            <div className="mt-10 grid items-start gap-5 lg:grid-cols-2">
              {/* RIGHT column in RTL: steps */}
              <div>
                <div className="mb-4 flex items-center justify-between gap-3">
                  <h3 className="font-display text-xl font-black">خطواتك</h3>
                  <span className="rounded-full bg-white/5 px-3 py-1 text-xs font-bold text-[var(--muted)]">PREP · 4 خطوات</span>
                </div>
                <ol className="grid gap-4">
                  <li className={`trial-step rounded-3xl border p-5 ${trialActiveStep === 0 ? "trial-step--active border-[var(--amber)] bg-[var(--amber)]/10 ring-2 ring-[var(--amber)]/40" : trialActiveStep > 0 ? "trial-step--past border-[var(--line)] bg-[var(--surface)]" : "border-[var(--line)] bg-[var(--surface)]"}`}>
                    <div className="flex items-center justify-between gap-2"><span className="font-display grid h-10 w-10 place-items-center rounded-full bg-[var(--amber)]/15 font-black text-[var(--amber)]">1</span><span className="rounded-full bg-white/5 px-2.5 py-1 text-[11px] font-bold text-[var(--muted)]">0-15 ثانية</span></div>
                    <p className="mt-4 font-bold">Point · الفكرة</p>
                    <p className="mt-1 text-sm font-semibold text-[var(--amber-2)]">قل هذا:</p>
                    <p className="mt-2 leading-8 [overflow-wrap:anywhere]">«رأيي هو: نعم، يجب أن يتعلم كل شخص التحدث أمام الكاميرا.»</p>
                    {trialActiveStep === 0 && trialRunning && <p className="mt-3 inline-flex rounded-full bg-[var(--amber)] px-3 py-1 text-xs font-black text-[#1a1206]">الآن · تكلّم</p>}
                  </li>
                  <li className={`trial-step rounded-3xl border p-5 ${trialActiveStep === 1 ? "trial-step--active border-[var(--amber)] bg-[var(--amber)]/10 ring-2 ring-[var(--amber)]/40" : trialActiveStep > 1 ? "trial-step--past border-[var(--line)] bg-[var(--surface)]" : "border-[var(--line)] bg-[var(--surface)]"}`}>
                    <div className="flex items-center justify-between gap-2"><span className="font-display grid h-10 w-10 place-items-center rounded-full bg-[var(--amber)]/15 font-black text-[var(--amber)]">2</span><span className="rounded-full bg-white/5 px-2.5 py-1 text-[11px] font-bold text-[var(--muted)]">15-30 ثانية</span></div>
                    <p className="mt-4 font-bold">Reason · السبب</p>
                    <p className="mt-1 text-sm font-semibold text-[var(--amber-2)]">أكمل:</p>
                    {trialMode === "read" ? (
                      <p className="mt-2 leading-8 [overflow-wrap:anywhere]">«لأن الكاميرا أصبحت مهمة في [العمل / الدراسة / حياتي]...»</p>
                    ) : (
                      <div className="mt-2">
                        <label className="block leading-8 [overflow-wrap:anywhere]">لأن الكاميرا أصبحت مهمة في
                          <input value={trialReason} onChange={(e) => setTrialReason(e.target.value)} placeholder="العمل / الدراسة / حياتي" aria-label="أكمل: لأن الكاميرا أصبحت مهمة في" className="mx-1 w-full max-w-[220px] rounded-full border border-[var(--line)] bg-[var(--bg)] px-3 py-2 text-sm font-bold text-[var(--cream)] outline-none focus:border-[var(--amber)] [overflow-wrap:anywhere]" />
                          ...
                        </label>
                        {trialReason.trim() && <p className="mt-3 rounded-2xl bg-[var(--bg)] p-3 text-sm leading-7 text-[var(--muted)] [overflow-wrap:anywhere]">جملتك: لأن الكاميرا أصبحت مهمة في {trialReason}...</p>}
                      </div>
                    )}
                    {trialActiveStep === 1 && trialRunning && <p className="mt-3 inline-flex rounded-full bg-[var(--amber)] px-3 py-1 text-xs font-black text-[#1a1206]">الآن · تكلّم</p>}
                  </li>
                  <li className={`trial-step rounded-3xl border p-5 ${trialActiveStep === 2 ? "trial-step--active border-[var(--amber)] bg-[var(--amber)]/10 ring-2 ring-[var(--amber)]/40" : trialActiveStep > 2 ? "trial-step--past border-[var(--line)] bg-[var(--surface)]" : "border-[var(--line)] bg-[var(--surface)]"}`}>
                    <div className="flex items-center justify-between gap-2"><span className="font-display grid h-10 w-10 place-items-center rounded-full bg-[var(--amber)]/15 font-black text-[var(--amber)]">3</span><span className="rounded-full bg-white/5 px-2.5 py-1 text-[11px] font-bold text-[var(--muted)]">30-45 ثانية</span></div>
                    <p className="mt-4 font-bold">Example · المثال</p>
                    <p className="mt-1 text-sm font-semibold text-[var(--amber-2)]">احكِ:</p>
                    {trialMode === "read" ? (
                      <p className="mt-2 leading-8 [overflow-wrap:anywhere]">«أتذكر مرة، أردت أن أشرح فكرتي، لكني لم أستطع لأنني كنت خائفًا...»</p>
                    ) : (
                      <div className="mt-2">
                        <label className="sr-only" htmlFor="trial-example">اكتب مثالك باختصار</label>
                        <textarea id="trial-example" value={trialExample} onChange={(e) => setTrialExample(e.target.value)} placeholder="أتذكر مرة..." rows={3} className="w-full resize-y rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-3 text-sm leading-7 text-[var(--cream)] outline-none focus:border-[var(--amber)] [overflow-wrap:anywhere]" />
                        {trialExample.trim() && <p className="mt-3 rounded-2xl bg-[var(--bg)] p-3 text-sm leading-7 text-[var(--muted)] [overflow-wrap:anywhere]">مثالك: {trialExample}</p>}
                      </div>
                    )}
                    {trialActiveStep === 2 && trialRunning && <p className="mt-3 inline-flex rounded-full bg-[var(--amber)] px-3 py-1 text-xs font-black text-[#1a1206]">الآن · تكلّم</p>}
                  </li>
                  <li className={`trial-step rounded-3xl border p-5 ${trialActiveStep === 3 ? "trial-step--active border-[var(--amber)] bg-[var(--amber)]/10 ring-2 ring-[var(--amber)]/40" : "border-[var(--line)] bg-[var(--surface)]"}`}>
                    <div className="flex items-center justify-between gap-2"><span className="font-display grid h-10 w-10 place-items-center rounded-full bg-[var(--amber)]/15 font-black text-[var(--amber)]">4</span><span className="rounded-full bg-white/5 px-2.5 py-1 text-[11px] font-bold text-[var(--muted)]">45-60 ثانية</span></div>
                    <p className="mt-4 font-bold">Point · الفكرة مجددًا</p>
                    <p className="mt-1 text-sm font-semibold text-[var(--amber-2)]">اختم:</p>
                    <p className="mt-2 leading-8 [overflow-wrap:anywhere]">«لذلك، صوتي يستحق أن يُسمَع.»</p>
                    {trialActiveStep === 3 && trialRunning && <p className="mt-3 inline-flex rounded-full bg-[var(--amber)] px-3 py-1 text-xs font-black text-[#1a1206]">الآن · اختم بقوة</p>}
                  </li>
                </ol>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-4">
                  <p className="max-w-[420px] text-sm leading-7 text-[var(--muted)]">هذا التدريب لا يُسجَّل ولا يُحفظ هنا. يمكنك مسح إجاباتك وإعادته متى شئت.</p>
                  <button type="button" onClick={clearTrialAnswers} className="rounded-full border border-[var(--line)] px-4 py-2.5 text-sm font-bold hover:border-[var(--amber)]">امسح إجاباتي وأعد المحاولة</button>
                </div>
              </div>

              {/* LEFT column in RTL: control panel */}
              <div className="rounded-[28px] border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6">
                <div className="space-y-5">
                  <article className="rounded-3xl border border-[var(--amber)]/40 bg-[var(--bg)] p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[var(--amber-2)]">موضوعك اليوم</span>
                      <span className="rounded-full bg-white/5 px-2.5 py-1 text-[11px] font-bold text-[var(--muted)]">رأي · 60 ثانية</span>
                    </div>
                    <p className="mt-4 text-xl font-black leading-9 [overflow-wrap:anywhere]">هل يجب أن يتعلم كل شخص مهارة التحدث أمام الكاميرا؟</p>
                    <p className="mt-2 text-sm leading-7 text-[var(--muted)]">ستتحدث عن هذا الموضوع فقط، بأربع جمل.</p>
                  </article>

                  <div>
                    <p className="text-sm font-bold">اختر طريقة التدريب</p>
                    <div className="mt-3 grid grid-cols-2 gap-2" role="group" aria-label="طريقة التدريب">
                      <button type="button" onClick={() => setTrialMode("read")} aria-pressed={trialMode === "read"} className={`rounded-full px-3 py-3 text-sm font-bold transition ${trialMode === "read" ? "bg-[var(--amber)] text-[#1a1206]" : "border border-[var(--line)] text-[var(--muted)] hover:text-white"}`}>وضع اقرأ معي</button>
                      <button type="button" onClick={() => setTrialMode("fill")} aria-pressed={trialMode === "fill"} className={`rounded-full px-3 py-3 text-sm font-bold transition ${trialMode === "fill" ? "bg-[var(--amber)] text-[#1a1206]" : "border border-[var(--line)] text-[var(--muted)] hover:text-white"}`}>وضع املأ الفراغ</button>
                    </div>
                    <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{trialMode === "read" ? "اقرأ الجملة كما هي، بصوت مرتفع." : "أكمل الفراغين بكلماتك في الخطوتين 2 و3، ثم اقرأ جملتك."}</p>
                  </div>

                  <div className="rounded-3xl border border-[var(--line)] bg-[var(--bg)] p-5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex items-center gap-2 text-sm font-bold"><Timer size={17} className="text-[var(--amber)]" /> مؤقت التجربة</span>
                      <span className="text-xs font-bold text-[var(--muted)]">الخطوة {trialActiveStep + 1} من 4</span>
                    </div>
                    <div className="mt-4 flex items-center gap-4">
                      <svg width="76" height="76" viewBox="0 0 76 76" aria-hidden="true" className="-rotate-90">
                        <circle cx="38" cy="38" r="32" fill="none" stroke="rgba(255,255,255,.1)" strokeWidth="7" />
                        <circle cx="38" cy="38" r="32" fill="none" stroke="var(--amber)" strokeWidth="7" strokeLinecap="round" className="trial-ring__progress" strokeDasharray={201.06} strokeDashoffset={201.06 * (1 - trialProgress / 100)} />
                      </svg>
                      <p className="font-display text-[56px] font-black leading-none tabular-nums" aria-live="polite">{String(trialRemaining).padStart(2, "0")}<span className="text-xl text-[var(--muted)]"> ث متبقية</span></p>
                    </div>
                    <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-[var(--amber)] transition-all duration-500" style={{ width: `${trialProgress}%` }} /></div>
                    <div className="mt-3 flex flex-wrap gap-2 text-center text-[11px] font-bold">
                      {["0-15 ث · الفكرة", "15-30 ث · السبب", "30-45 ث · المثال", "45-60 ث · الخاتمة"].map((label, i) => (
                        <span key={label} className={`flex-1 min-w-[72px] rounded-full px-2 py-1.5 ${i === trialActiveStep ? "bg-[var(--amber)] text-[#1a1206]" : "bg-white/5 text-[var(--muted)]"}`}>{label}</span>
                      ))}
                    </div>
                    <div className="mt-5 flex gap-2">
                      <button type="button" onClick={toggleTrialTimer} className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[var(--amber)] py-3 font-bold text-[#1a1206] hover:bg-[var(--amber-2)]">{trialRunning ? <><Pause size={17} fill="currentColor" /> إيقاف مؤقت</> : trialElapsed > 0 && !trialFinished ? <><Play size={17} fill="currentColor" /> استئناف</> : <><Play size={17} fill="currentColor" /> ابدأ 60 ثانية</>}</button>
                      <button type="button" onClick={() => { resetTrial(); }} className="flex items-center justify-center gap-2 rounded-full border border-[var(--line)] px-4 py-3 font-bold hover:border-[var(--amber)]"><RotateCcw size={17} /> إعادة</button>
                    </div>
                    <p className="mt-3 text-xs leading-6 text-[var(--muted)]">{trialFinished ? "انتهت الدقيقة." : trialRunning ? "تكلّم الآن. لا تتوقف." : trialElapsed > 0 ? "توقف مؤقت. خذ نفسًا ثم استأنف." : "اضغط ابدأ، واتبع الخطوة المضيئة."}</p>
                  </div>

                  <div className="rounded-3xl border border-[var(--line)] bg-[var(--bg)] p-5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex items-center gap-2 text-sm font-bold"><Mic size={17} className="text-[var(--amber)]" /> سجّل صوتك</span>
                      <span className="font-display text-sm font-black tabular-nums text-[var(--muted)]">{formatDuration(trialElapsed)}</span>
                    </div>
                    <p className="mt-2 text-sm leading-7 text-[var(--muted)]">عندما تضغط «ابدأ التسجيل» يبدأ المؤقت والتسجيل معًا، ويتوقف التسجيل تلقائيًا عند 60 ثانية.</p>
                    <div aria-live="polite" className="mt-3 min-h-[24px]">
                      {isRecording ? (
                        <p className="flex items-center gap-2 text-sm font-bold text-[#ff8a8a]"><span aria-hidden className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#ff4d4d]" /> جارٍ التسجيل... <span aria-hidden="true" className="voice-wave voice-wave--mini voice-wave--boost">{[10, 18, 12, 20, 14, 18, 11].map((h, i) => (<span key={i} className="voice-wave__bar" style={{ height: `${h}px`, animationDelay: `${i * 0.1}s` }} />))}</span> <span className="tabular-nums text-[var(--muted)]">{formatDuration(trialElapsed)}</span></p>
                      ) : micError ? (
                        <p className="text-sm font-bold leading-7 text-[#ff8a8a]">{micError}</p>
                      ) : recordedUrl ? (
                        <p className="text-sm font-bold leading-7 text-[var(--amber-2)]">تم تسجيل صوتك. استمع لنتيجتك بالأسفل.</p>
                      ) : (
                        <p className="text-sm leading-7 text-[var(--muted)]">جاهز؟ خذ نفسًا، ثم اضغط ابدأ.</p>
                      )}
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {!isRecording && !recordedUrl && (
                        <button type="button" onClick={startSession} className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#ff4d4d] px-4 py-3 text-sm font-bold text-white hover:bg-[#e63a3a]"><span aria-hidden className="h-2.5 w-2.5 rounded-full bg-white" /> ابدأ التسجيل</button>
                      )}
                      {isRecording && (
                        <button type="button" onClick={stopRecording} className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[var(--amber)] px-4 py-3 text-sm font-bold text-[#1a1206] hover:bg-[var(--amber-2)]"><Square size={16} fill="currentColor" /> إيقاف التسجيل</button>
                      )}
                      {(isRecording || recordedUrl) && (
                        <button type="button" onClick={clearRecording} className="flex items-center justify-center gap-2 rounded-full border border-[var(--line)] px-4 py-3 text-sm font-bold hover:border-[var(--amber)]"><RotateCcw size={16} /> إعادة التسجيل</button>
                      )}
                    </div>
                  </div>

                  {recordedUrl && (
                    <section aria-label="نتيجة انتصارك" className="rounded-3xl border border-[var(--amber)]/50 bg-[var(--bg)] p-5">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <h3 className="font-display text-2xl font-black">نتيجة انتصارك</h3>
                        <span className="rounded-full bg-[var(--amber)]/15 px-3 py-1 text-xs font-bold text-[var(--amber-2)]">مدة التسجيل: {formatDuration(recordedDuration)}</span>
                      </div>
                      <p className="mt-3 leading-8 text-[var(--muted)]">هذا صوتك. استمع لنفسك، هذا هو الدليل أنك فعلتها.</p>
                      <audio ref={audioRef} controls src={recordedUrl} className="mt-4 w-full" preload="metadata" />
                      <div className="mt-4 flex flex-wrap gap-2">
                        <button type="button" onClick={() => { if (audioRef.current) { audioRef.current.currentTime = 0; void audioRef.current.play(); } }} className="flex items-center justify-center gap-2 rounded-full bg-[var(--amber)] px-5 py-3 text-sm font-bold text-[#1a1206] hover:bg-[var(--amber-2)]"><Play size={16} fill="currentColor" /> استمع مرة أخرى</button>
                        <button type="button" onClick={clearRecording} className="flex items-center justify-center gap-2 rounded-full border border-[var(--line)] px-5 py-3 text-sm font-bold hover:border-[var(--amber)]"><RotateCcw size={16} /> سجّل مرة أخرى</button>
                        <a href={recordedUrl} download="sotak-first-victory.webm" className="flex items-center justify-center gap-2 rounded-full border border-[var(--line)] px-5 py-3 text-sm font-bold hover:border-[var(--amber)]"><Download size={16} /> تحميل الصوت</a>
                      </div>
                      <fieldset className="mt-6 rounded-2xl bg-[var(--surface)] p-4">
                        <legend className="px-2 text-sm font-bold">راجع نفسك</legend>
                        <div className="space-y-3">
                          {checkLabels.map((label, i) => (
                            <label key={label} className="flex cursor-pointer items-center gap-3 text-sm font-semibold leading-7">
                              <input type="checkbox" checked={checks[i]} onChange={(e) => setChecks((prev) => prev.map((v, j) => (j === i ? e.target.checked : v)))} className="h-5 w-5 shrink-0 accent-[#f2b63c]" />
                              <span className="[overflow-wrap:anywhere]">{label}</span>
                            </label>
                          ))}
                        </div>
                        {allChecked && <p role="status" className="mt-4 rounded-2xl bg-[var(--amber)]/15 px-4 py-3 text-sm font-black leading-7 text-[var(--amber-2)]">ممتاز، هذا هو انتصارك الأول كاملًا.</p>}
                      </fieldset>
                      <p className="mt-4 text-xs leading-6 text-[var(--muted)]">التسجيل يبقى في جهازك فقط. لا يُرفع ولا يُرسل لأي مكان.</p>
                    </section>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-6">
              <p className="mb-3 text-sm font-bold">نفس الموضوع بأطر أخرى</p>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {trialFrameworks.map((f) => (
                  <button key={f.id} type="button" onClick={() => setTrialDemo(f.id)} aria-pressed={trialDemo === f.id} className={`rounded-3xl border p-4 text-right transition ${trialDemo === f.id ? "border-[var(--amber)] bg-[var(--amber)]/10" : "border-[var(--line)] bg-[var(--surface)] hover:border-[var(--amber)]/50"}`}>
                    <span className="font-display block text-lg font-black text-[var(--amber)]">{f.id}{f.id === "PREP" ? " · تجربة اليوم" : ""}</span>
                    <span className="mt-2 block text-sm leading-7 text-[var(--muted)] [overflow-wrap:anywhere]">{f.desc}</span>
                  </button>
                ))}
              </div>
              <div className="mt-3 rounded-2xl bg-[var(--surface)] p-4">
                <p className="font-bold">{trialFramework.id} <span className="mr-1 text-xs font-medium text-[var(--muted-2)]">{trialDemo === "PREP" ? "· التجربة الموجهة" : "· للمقارنة"}</span></p>
                <p className="mt-1 text-sm leading-7 text-[var(--muted)] [overflow-wrap:anywhere]">{trialFramework.desc}</p>
                {trialDemo !== "PREP" && <p className="mt-2 text-sm font-semibold leading-7 text-[var(--amber-2)]">التجربة الموجهة أدناه تستخدم PREP. اختر PREP لتبدأ.</p>}
              </div>
            </div>

            <div className="mt-6">
              {trialFinished && (
                <div className="mb-4 rounded-3xl bg-[var(--amber)] p-6 text-[#1a1206]">
                  <p className="flex items-start gap-2 text-lg font-black leading-9"><Check size={22} className="mt-1 shrink-0" /> لقد تكلمت 60 ثانية كاملة أمام الكاميرا. قبل دقيقة كنت تقول إنك لا تستطيع، والآن فعلتها. هذا هو انتصارك الأول.</p>
                </div>
              )}
              <button type="button" onClick={() => { triggerWaveBoost(); setSelectedProgram("انطلق"); scrollTo("programs"); }} className="cta-pulse block w-full rounded-full bg-[var(--amber)] px-6 py-4 text-center font-black text-[#1a1206] hover:bg-[var(--amber-2)]">أكمل انتصارك - ابدأ برنامج 7 أيام بـ 9$</button>
              {trialFinished && (
                <div className="mt-3 flex justify-center">
                  <button type="button" onClick={() => { if (recordedUrl) clearRecording(); else resetTrial(); }} className="rounded-full border border-[var(--line)] px-6 py-3 text-sm font-bold hover:border-[var(--amber)]">أعد التجربة</button>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div><p className="mb-2 text-sm font-bold text-[var(--amber)]">كيف يعمل؟</p><h2 className="font-display text-[clamp(1.8rem,6vw,2.8rem)] font-black leading-tight">ثلاث خطوات، ودقيقة واحدة تكفي</h2></div>
            <p className="max-w-sm text-sm leading-7 text-[var(--muted)]">لا دروس طويلة ولا واجبات ثقيلة. عادة صغيرة كل يوم، تصنع فرقًا تراه في أول أسبوع.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { icon: Sparkles, step: "الخطوة 01", title: "اسحب موضوعًا", desc: "موضوع جديد كل يوم، من الحياة والعمل والمستقبل. لن تحتار أبدًا عمّا ستتحدث." },
              { icon: Mic, step: "الخطوة 02", title: "تكلّم 60 ثانية", desc: "سجّل نفسك بالكاميرا أو تحدث مباشرة. المهم أن تخرج الكلمات، لا أن تكون مثالية." },
              { icon: BadgeCheck, step: "الخطوة 03", title: "احصل على تقييم فوري", desc: "تعرف على نقاط قوتك في الطلاقة والوضوح، وما الذي ستحسّنه غدًا." },
            ].map((s) => (
              <article key={s.title} className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 hover:border-[var(--amber)]/50">
                <div className="flex items-center justify-between"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-[var(--amber)]/15 text-[var(--amber)]"><s.icon size={22} /></span><span className="font-display text-sm font-bold text-[var(--muted-2)]">{s.step}</span></div>
                <h3 className="font-display mt-5 text-2xl font-black">{s.title}</h3>
                <p className="mt-3 leading-8 text-[var(--muted)]">{s.desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* FRAMEWORKS */}
        <section id="frameworks" className="border-y border-[var(--line)] bg-[var(--bg-soft)]">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
            <p className="mb-2 text-sm font-bold text-[var(--amber)]">أطر التدريب</p>
            <h2 className="font-display max-w-3xl text-[clamp(1.8rem,6vw,2.8rem)] font-black leading-tight">أربعة أطر، وستعرف دائمًا من أين تبدأ وكيف تنهي</h2>
            <div className="no-scrollbar mt-8 flex gap-2 overflow-x-auto pb-1">
              {frameworks.map((f) => (
                <button key={f.id} onClick={() => setActiveFramework(f.id)} className={`shrink-0 rounded-full px-5 py-3 text-sm font-bold transition ${activeFramework === f.id ? "bg-[var(--amber)] text-[#1a1206]" : "border border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:text-white"}`}>{f.id} <span className="hidden sm:inline">· {f.title}</span></button>
              ))}
            </div>
            <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_1.2fr]">
              <div className="reveal rounded-3xl bg-[var(--amber)] p-6 text-[#1a1206] sm:p-8">
                <p className="font-display text-5xl font-black tracking-tight">{framework.id}</p>
                <h3 className="font-display mt-4 text-2xl font-black leading-snug">{framework.title}</h3>
                <p className="mt-3 leading-8 text-[#4a3410]">{framework.desc}</p>
                <p className="mt-6 flex items-start gap-2 border-t border-black/10 pt-5 text-sm font-semibold leading-6"><Brain size={18} className="mt-1 shrink-0" /> {framework.use}</p>
              </div>
              <div className="reveal rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-7" style={{ transitionDelay: "120ms" }}>
                <p className="mb-4 text-sm font-bold text-[var(--muted)]">بنية الإطار</p>
                <ol className="space-y-3">
                  {framework.steps.map((s, i) => (
                    <li key={`${framework.id}-${s.k}-${i}`} className="flex gap-4 rounded-2xl bg-[var(--bg)] p-4">
                      <span className="font-display grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[var(--amber)]/15 font-black text-[var(--amber)]">{i + 1}</span>
                      <div><p className="font-bold">{s.ar} <span className="mr-1 text-xs font-medium text-[var(--muted-2)]">({s.k})</span></p><p className="mt-1 text-sm leading-6 text-[var(--muted)] [overflow-wrap:anywhere]">{s.d}</p></div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* PROGRAMS */}
        <section id="programs" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="mb-8 text-center">
            <p className="mb-2 text-sm font-bold text-[var(--amber)]">البرامج والأسعار</p>
            <h2 className="font-display text-[clamp(1.8rem,6vw,2.8rem)] font-black leading-tight">اختر وتيرة تناسبك، وابدأ اليوم</h2>
            <p className="mx-auto mt-3 max-w-xl leading-8 text-[var(--muted)]">كل برنامج يبني عادة، ويترك لك فيديوهات حقيقية تثبت تقدمك.</p>
          </div>
          {selectedProgram && (
            <p className="mx-auto mb-6 w-fit rounded-full border border-[var(--amber)]/40 bg-[var(--amber)]/10 px-4 py-2 text-sm font-bold text-[var(--amber-2)]">اخترت الآن: برنامج {selectedProgram} — أكمل خطوتك من الأسفل.</p>
          )}
          <div className="grid items-stretch gap-4 lg:grid-cols-3">
            {programs.map((p, pi) => {
              const Icon = p.icon;
              const active = selectedProgram === p.name;
              return (
                <article key={p.name} style={{ transitionDelay: `${pi * 120}ms` }} className={`reveal ${p.popular ? "reveal--spotlight" : ""} relative flex flex-col rounded-[28px] border p-6 sm:p-7 ${p.popular ? "border-[var(--amber)] bg-[#2b2115] shadow-[0_24px_60px_rgba(0,0,0,.28)] lg:-translate-y-2" : "border-[var(--line)] bg-[var(--surface)]"} ${active ? "ring-2 ring-[var(--amber)]/60" : ""}`}>
                  {p.popular && <span className="absolute -top-3 right-6 rounded-full bg-[var(--amber)] px-3 py-1 text-xs font-black text-[#1a1206]">الأكثر طلبًا</span>}
                  <div className="flex items-center justify-between"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-[var(--amber)]/15 text-[var(--amber)]"><Icon size={24} /></span><span className="rounded-full bg-white/5 px-3 py-1 text-xs font-bold text-[var(--muted)]">{p.days}</span></div>
                  <h3 className="font-display mt-5 text-3xl font-black">{p.name}</h3>
                  <p className="mt-2 leading-7 text-[var(--muted)]">{p.promise}</p>
                  <p className="mt-5"><span className="font-display text-5xl font-black">{p.price}</span><span className="mr-2 text-sm text-[var(--muted)]">/ {p.days}</span></p>
                  <ul className="mt-6 space-y-3 border-t border-[var(--line)] pt-6">
                    {p.features.map((f) => <li key={f} className="flex gap-2 text-sm leading-6"><Check size={18} className="mt-0.5 shrink-0 text-[var(--amber)]" /> {f}</li>)}
                  </ul>
                  <button onClick={() => { setSelectedProgram(p.name); scrollTo("topics"); }} className={`mt-auto pt-2 ${p.popular ? "mt-7" : "mt-7"}`}>
                    <span className={`block rounded-full py-3.5 text-center font-bold ${p.popular || active ? "bg-[var(--amber)] text-[#1a1206]" : "border border-[var(--line)] hover:border-[var(--amber)]"}`}>ابدأ الآن</span>
                  </button>
                </article>
              );
            })}
          </div>
        </section>

        {/* TOPICS */}
        <section id="topics" className="border-y border-[var(--line)] bg-[var(--bg-soft)]">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div><p className="mb-2 text-sm font-bold text-[var(--amber)]">جرّب موضوعًا</p><h2 className="font-display text-[clamp(1.8rem,6vw,2.8rem)] font-black leading-tight">{topics.length.toLocaleString("ar")} موضوعاً تدريبياً</h2></div>
              <p className="max-w-sm text-sm leading-7 text-[var(--muted)]">اضغط على أي موضوع لتجربته في المؤقت بالأعلى، أو ابدأ به الآن.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {topics.map((t, i) => (
                <button key={t.n} onClick={() => { setSelectedTopic(i); resetTimer(); scrollTo("top"); }} style={{ transitionDelay: `${i * 90}ms` }} className={`reveal rounded-3xl border p-5 text-right ${selectedTopic === i ? "border-[var(--amber)] bg-[var(--amber)]/10" : "border-[var(--line)] bg-[var(--surface)] hover:border-[var(--amber)]/50"}`}>
                  <span className="flex items-center justify-between"><span className="font-display text-sm font-black text-[var(--amber)]">{t.n}</span><span className="rounded-full bg-white/5 px-2.5 py-1 text-[11px] font-bold text-[var(--muted)]">{t.tag}</span></span>
                  <span className="mt-4 block min-h-[84px] text-[17px] font-bold leading-8 [overflow-wrap:anywhere]">{t.text}</span>
                  <span className="mt-3 flex items-center gap-1 text-sm font-bold text-[var(--amber-2)]">جرّب هذا الموضوع <ArrowLeft size={16} /></span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20">
          <p className="mb-2 text-center text-sm font-bold text-[var(--amber)]">أسئلة شائعة</p>
          <h2 className="font-display text-center text-[clamp(1.8rem,6vw,2.6rem)] font-black leading-tight">قبل أن تبدأ</h2>
          <div className="mt-8 space-y-3">
            {faqs.map((f, i) => {
              const open = openFaq === i;
              return (
                <div key={f.q} className="overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--surface)]">
                  <button onClick={() => setOpenFaq(open ? -1 : i)} aria-expanded={open} className="flex w-full items-center justify-between gap-4 px-5 py-5 text-right sm:px-6">
                    <span className="font-display text-lg font-black sm:text-xl">{f.q}</span>
                    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition ${open ? "rotate-180 bg-[var(--amber)] text-[#1a1206]" : "bg-white/5"}`}><ChevronDown size={18} /></span>
                  </button>
                  {open && <p className="px-5 pb-6 leading-8 text-[var(--muted)] sm:px-6">{f.a}</p>}
                </div>
              );
            })}
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
          <div className="relative overflow-hidden rounded-[32px] bg-[var(--amber)] px-5 py-12 text-center text-[#1a1206] sm:px-10 sm:py-16">
            <div aria-hidden className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-white/25 blur-2xl" />
            <div aria-hidden className="absolute -bottom-12 -right-8 h-44 w-44 rounded-full bg-[#ff6b35]/25 blur-2xl" />
            <p className="relative flex items-center justify-center gap-2 text-sm font-black"><Award size={18} /> دقيقة اليوم، حضور غدًا</p>
            <h2 className="font-display relative mx-auto mt-4 max-w-3xl text-[clamp(2rem,7vw,3.6rem)] font-black leading-[1.15]">صوتك يستحق أن يُسمَع.<br />ابدأ دقيقتك الأولى الآن.</h2>
            <p className="relative mx-auto mt-4 max-w-xl leading-8 text-[#4a3410]">لا تنتظر أن تختفي الرهبة. تكلّم، وستخفت مع كل فيديو جديد.</p>
            <div className="relative mt-7 flex flex-wrap justify-center gap-3">
              <button onClick={() => { triggerWaveBoost(); scrollTo("programs"); }} className="cta-pulse rounded-full bg-[#1a1206] px-7 py-3.5 font-bold text-white hover:bg-black">ابدأ مجانًا</button>
              <button onClick={() => scrollTo("topics")} className="rounded-full border-2 border-[#1a1206]/20 px-7 py-3.5 font-bold hover:bg-white/20">جرّب موضوعًا</button>
            </div>
            <p className="relative mt-6 flex items-center justify-center gap-2 text-xs font-bold text-[#4a3410]"><Clock3 size={14} /> 60 ثانية يوميًا · من الصفر · إلغاء في أي وقت</p>
            <div className="relative mt-7 flex flex-col items-center gap-3">
              <p className="text-sm font-black">تابع صَوْتَك</p>
              <SocialRow />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--line)]">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-8 text-center sm:px-6 md:flex-row md:justify-between md:text-right">
          <div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-full bg-[var(--amber)] text-[#1a1206]"><Mic size={19} /></span><div className="leading-none"><p className="font-display text-xl font-black">صَوْتَك</p><p className="mt-1 text-xs text-[var(--muted)]">SOTAK · صوتك يستحق أن يُسمَع</p></div></div>
          <nav className="flex flex-wrap justify-center gap-5 text-sm text-[var(--muted)]"><a href="#how">كيف يعمل؟</a><a href="#frameworks">أطر التدريب</a><a href="#programs">البرامج</a><a href="#faq">أسئلة</a></nav>
          <div className="flex flex-col items-center gap-2">
            <p className="text-sm font-bold">تابع صَوْتَك</p>
            <SocialRow />
          </div>
          <p className="text-xs text-[var(--muted-2)]">© {new Date().getFullYear()} صَوْتَك — تكلّم بثقة.</p>
        </div>
        <nav aria-label="صفحات معلوماتية" className="border-t border-[var(--line)]">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-3 px-4 py-5 sm:px-6">
            {([["privacy", "سياسة الخصوصية"], ["terms", "سياسة الاستخدام"], ["cookies", "سياسة الكوكيز"], ["about", "من نحن"], ["support", "الدعم والتواصل"]] as [PageId, string][]).map(([id, label]) => (
              <button key={id} type="button" onClick={() => { setSupportDone(false); setSupportError(null); setActivePage(id); }} className="text-sm font-bold text-[var(--muted)] underline decoration-[var(--amber)]/50 underline-offset-4 transition hover:text-[var(--amber-2)]">{label}</button>
            ))}
          </div>
        </nav>
      </footer>
      <button onClick={() => scrollTo("top")} aria-label="العودة للأعلى" className="fixed bottom-5 left-5 z-40 grid h-11 w-11 place-items-center rounded-full border border-[var(--line)] bg-[var(--surface)] shadow-xl hover:border-[var(--amber)]"><ArrowDown className="rotate-180" size={18} /></button>

      {activePage && (
        <div role="dialog" aria-modal="true" aria-label={activePage === "support" ? "الدعم والتواصل" : infoPages[activePage as Exclude<PageId, "support">].title} className="fixed inset-0 z-50 overflow-y-auto bg-[var(--bg)] pt-[max(1rem,var(--safe-area-inset-top))]">
          <div className="min-h-full flex items-start justify-center px-4 pb-16 sm:px-6">
            <div className="w-full max-w-3xl">
              <div data-safe-area-sticky-top style={{ top: "var(--safe-area-inset-top)" }} className="sticky top-[var(--safe-area-inset-top)] z-10 -mx-4 mb-6 flex items-center justify-between gap-3 border-b border-[var(--line)] bg-[var(--bg)]/95 px-4 py-3 backdrop-blur-md sm:-mx-6 sm:px-6">
                <button type="button" onClick={closePage} className="flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2.5 text-sm font-bold hover:border-[var(--amber)]"><ArrowRight size={17} /> عودة</button>
                <span className="flex items-center gap-2 text-sm font-bold text-[var(--muted)]"><span className="grid h-8 w-8 place-items-center rounded-full bg-[var(--amber)] text-[#1a1206]"><Mic size={16} /></span> صَوْتَك</span>
                <button type="button" onClick={closePage} aria-label="إغلاق" className="grid h-10 w-10 place-items-center rounded-full border border-[var(--line)] bg-[var(--surface)] hover:border-[var(--amber)] hover:bg-[var(--amber)] hover:text-[#1a1206]"><X size={19} /></button>
              </div>

              {activePage !== "support" ? (
                <article>
                  <h2 className="font-display text-[clamp(2rem,7vw,3.2rem)] font-black leading-tight [overflow-wrap:anywhere]">{infoPages[activePage as Exclude<PageId, "support">].title}</h2>
                  <p className="mt-4 text-[17px] leading-9 text-[var(--muted)] [overflow-wrap:anywhere]">{infoPages[activePage as Exclude<PageId, "support">].intro}</p>
                  <div className="mt-8 space-y-6">
                    {infoPages[activePage as Exclude<PageId, "support">].sections.map((s) => (
                      <section key={s.heading} className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6">
                        <h3 className="font-display text-xl font-black text-[var(--amber-2)]">{s.heading}</h3>
                        {s.paragraphs.map((p) => <p key={p} className="mt-3 leading-8 text-[var(--cream)]/90 [overflow-wrap:anywhere]">{p}</p>)}
                        {s.list && <ul className="mt-3 space-y-2">{s.list.map((li) => <li key={li} className="flex gap-2 leading-7 text-[var(--muted)]"><Check size={17} className="mt-1.5 shrink-0 text-[var(--amber)]" /><span className="[overflow-wrap:anywhere]">{li}</span></li>)}</ul>}
                      </section>
                    ))}
                  </div>
                  <button type="button" onClick={closePage} className="mt-8 w-full rounded-full bg-[var(--amber)] py-3.5 font-bold text-[#1a1206] hover:bg-[var(--amber-2)]">العودة إلى الصفحة الرئيسية</button>
                </article>
              ) : (
                <article>
                  <h2 className="font-display text-[clamp(2rem,7vw,3.2rem)] font-black leading-tight">الدعم والتواصل</h2>
                  <p className="mt-4 text-[17px] leading-9 text-[var(--muted)]">نحن هنا لمساعدتك. اختر الموضوع الأقرب، أرسل رسالتك، وسنرد عليك خلال 24 ساعة.</p>
                  <p className="mt-4 flex flex-wrap items-center gap-2 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 text-sm font-bold"><Mail size={17} className="text-[var(--amber)]" /> البريد المباشر: <a href="mailto:support@sotak.app" className="text-[var(--amber-2)] underline underline-offset-4" dir="ltr">support@sotak.app</a></p>

                  <div className="mt-6 space-y-3">
                    {[
                      { q: "كيف أبدأ؟", a: "ابدأ بالتجربة الموجهة في الصفحة الرئيسية، ثم اختر برنامجًا وابدأ دقيقتك الأولى اليوم." },
                      { q: "كيف أدفع؟", a: "اختر البرنامج واضغط «ابدأ الآن». يتم الدفع عبر مزود دفع آمن بالدولار الأمريكي، ولا نحتفظ ببيانات بطاقتك." },
                      { q: "ما سياسة الاسترداد؟", a: "إذا واجهت مشكلة في الوصول للبرنامج بعد الدفع، راسلنا وسنساعدك. تُدرس طلبات الاسترداد حالة بحالة." },
                      { q: "واجهتني مشكلة تقنية", a: "جرّب تحديث الصفحة أو تغيير المتصفح، وإذا استمرت المشكلة أرسل لنا التفاصيل من النموذج بالأسفل." },
                    ].map((f) => (
                      <details key={f.q} className="group rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4">
                        <summary className="cursor-pointer list-none font-bold marker:hidden">{f.q}</summary>
                        <p className="mt-2 leading-8 text-[var(--muted)] [overflow-wrap:anywhere]">{f.a}</p>
                      </details>
                    ))}
                  </div>

                  <form onSubmit={submitSupport} className="mt-6 rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6">
                    <h3 className="font-display text-xl font-black">أرسل رسالتك</h3>
                    <div className="mt-5 grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="support-name" className="mb-2 block text-sm font-bold">الاسم</label>
                        <input id="support-name" value={supportName} onChange={(e) => setSupportName(e.target.value)} placeholder="اسمك الكريم" autoComplete="name" className="w-full rounded-2xl border border-[var(--line)] bg-[var(--bg)] px-4 py-3 outline-none focus:border-[var(--amber)] [overflow-wrap:anywhere]" />
                      </div>
                      <div>
                        <label htmlFor="support-email" className="mb-2 block text-sm font-bold">البريد</label>
                        <input id="support-email" type="email" value={supportEmail} onChange={(e) => setSupportEmail(e.target.value)} placeholder="example@mail.com" autoComplete="email" dir="ltr" className="w-full rounded-2xl border border-[var(--line)] bg-[var(--bg)] px-4 py-3 text-left outline-none focus:border-[var(--amber)]" />
                      </div>
                      <div className="sm:col-span-2">
                        <label htmlFor="support-type" className="mb-2 block text-sm font-bold">نوع المشكلة</label>
                        <select id="support-type" value={supportType} onChange={(e) => setSupportType(e.target.value)} className="w-full rounded-2xl border border-[var(--line)] bg-[var(--bg)] px-4 py-3 outline-none focus:border-[var(--amber)]">
                          <option>تقني</option><option>دفع</option><option>اقتراح</option><option>أخرى</option>
                        </select>
                      </div>
                      <div className="sm:col-span-2">
                        <label htmlFor="support-message" className="mb-2 block text-sm font-bold">الرسالة</label>
                        <textarea id="support-message" value={supportMessage} onChange={(e) => setSupportMessage(e.target.value)} placeholder="اكتب رسالتك هنا..." rows={5} className="w-full resize-y rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-4 leading-7 outline-none focus:border-[var(--amber)] [overflow-wrap:anywhere]" />
                      </div>
                    </div>
                    {supportError && <p role="alert" className="mt-4 rounded-2xl bg-[#ff4d4d]/15 px-4 py-3 text-sm font-bold leading-7 text-[#ff8a8a]">{supportError}</p>}
                    {supportDone && <p role="status" className="mt-4 rounded-2xl bg-[var(--amber)]/15 px-4 py-3 text-sm font-black leading-7 text-[var(--amber-2)]">تم استلام رسالتك، سنرد عليك خلال 24 ساعة.</p>}
                    <button type="submit" disabled={supportBusy} className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[var(--amber)] py-3.5 font-black text-[#1a1206] hover:bg-[var(--amber-2)] disabled:opacity-60"><Send size={17} /> {supportBusy ? "جارٍ الإرسال..." : "إرسال رسالة"}</button>
                  </form>

                  <div className="mt-6 flex flex-col items-center gap-3 rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-5">
                    <p className="text-sm font-black">تابع صَوْتَك</p>
                    <SocialRow />
                  </div>
                  <button type="button" onClick={closePage} className="mt-6 w-full rounded-full border border-[var(--line)] py-3.5 font-bold hover:border-[var(--amber)]">العودة إلى الصفحة الرئيسية</button>
                </article>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
