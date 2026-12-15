import React from 'react'
import { useEffect, useRef, useState } from "react";
import { frameworks, topics, sliderTopics, faqs, checkLabels, getNextIndex } from "./data/practice";
import { buildSupportMailto, validateSupportForm } from "./lib/support";
import { createSessionGuard, isRecorderActive, shouldKeepAudioChunk, stopTracks } from "./lib/recording";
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

type PageId = "privacy" | "terms" | "cookies" | "about" | "support";

const infoPages: Record<Exclude<PageId, "support">, { title: string; intro: string; sections: { heading: string; paragraphs: string[]; list?: string[] }[] }> = {
  privacy: {
    title: "سياسة الخصوصية",
    intro: "نحترم خصوصيتك ونلتزم بحماية بياناتك. توضح هذه السياسة ما نجمعه، ولماذا نجمعه، وكيف نتعامل معه.",
    sections: [
      { heading: "ما الذي نجمعه؟", paragraphs: ["لا تتضمن النسخة الحالية إنشاء حسابات أو قاعدة بيانات أو حفظاً سحابياً لتقدم المتدرب. عند استخدام نموذج الدعم، يجهز الموقع رسالة في تطبيق البريد لديك، ولا تُرسل إلا إذا أكدت الإرسال من ذلك التطبيق."], list: ["لا نطلب بيانات حساب أو تسجيل دخول.", "لا يُحفظ تقدم التدريب على خادم في النسخة الحالية.", "بيانات نموذج الدعم تُمرر إلى تطبيق البريد فقط بعد اختيارك ذلك."] },
      { heading: "التسجيلات الصوتية", paragraphs: ["في التجربة المجانية، يبقى تسجيل صوتك على جهازك فقط. لا يتم رفع التسجيلات الصوتية إلى خوادمنا، ولا تُرسل إلى أي طرف ثالث، ولا تُستخدم لأي غرض آخر."] },
      { heading: "بيانات الدفع", paragraphs: ["لا تتوفر عملية شراء أو معالجة دفع داخل النسخة الحالية. الأسعار الظاهرة تعريفية ولا تعني أن الاشتراك أو الدفع متاحان حالياً."] },
      { heading: "كيف نستخدم بياناتك؟", paragraphs: ["تعمل تجربة التدريب داخل المتصفح. لا يتضمن الموقع حالياً نظام تحليلات أو حسابات أو مزامنة بيانات. إذا اخترت إرسال طلب دعم، فستنتقل الرسالة إلى تطبيق البريد لديك لتراجعها وترسلها بنفسك."] },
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
      { heading: "الاستخدام المقبول", paragraphs: ["استخدم التمارين لأغراض التدريب الشخصي، ولا تستخدم الموقع لإرسال محتوى مخالف للقانون أو ينتهك حقوق الآخرين. لا توفر النسخة الحالية حسابات مستخدمين أو اشتراكات مفعّلة."] },
      { heading: "النتائج والالتزام", paragraphs: ["نلتزم بتقديم تدريب منظم ومواضيع يومية وأطر واضحة. لا نضمن نتيجة محددة، فالتحسن يعتمد على التزامك بالتدريب اليومي. دقيقة واحدة يوميًا بانتظام تصنع الفرق."] },
      { heading: "إيقاف الخدمة", paragraphs: ["نحتفظ بحق إيقاف الخدمة أو تعليق الحساب في حال إساءة الاستخدام أو مخالفة هذه الشروط، مع إشعارك عند الإمكان."] },
      { heading: "الأسعار والدفع", paragraphs: ["الأسعار المعروضة بالدولار الأمريكي هي أسعار تعريفية فقط. لا توجد حالياً بوابة دفع أو عملية شراء أو اشتراك مفعّل من خلال الموقع."] },
    ],
  },
  cookies: {
    title: "سياسة الكوكيز",
    intro: "نستخدم ملفات تعريف الارتباط (الكوكيز) بطريقة محدودة وواضحة لتحسين عمل المنصة وتجربتك.",
    sections: [
      { heading: "ما هي الكوكيز؟", paragraphs: ["الكوكيز ملفات صغيرة يخزنها متصفحك على جهازك. تساعد المواقع على تذكر تفضيلاتك والعمل بشكل صحيح."] },
      { heading: "الكوكيز الأساسية", paragraphs: ["لا تستخدم النسخة الحالية ملفات تعريف ارتباط لتسجيل الدخول أو حفظ تقدم التدريب. يعمل المؤقت والتسجيل الصوتي داخل جلسة المتصفح."] },
      { heading: "كوكيز التحليلات", paragraphs: ["لا تتضمن النسخة الحالية أدوات تحليلات أو كوكيز مخصصة لقياس الاستخدام. إذا أُضيفت خدمة تحليلات مستقبلاً، فسيتم تحديث هذه السياسة قبل تفعيلها."] },
      { heading: "التجربة المجانية", paragraphs: ["في التجربة المجانية لا نستخدم كوكيز إعلانية. لن ترى إعلانات مخصصة مبنية على نشاطك هنا."] },
      { heading: "التحكم في الكوكيز", paragraphs: ["يمكنك إدارة ملفات تعريف الارتباط من إعدادات المتصفح. لا يعتمد المؤقت أو التسجيل المحلي في النسخة الحالية على كوكيز لحفظ التقدم."] },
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
  const [topicSearch, setTopicSearch] = useState("");
  const [topicFilter, setTopicFilter] = useState("رأي");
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
  const dialogRef = useRef<HTMLDivElement>(null);
  const pageTriggerRef = useRef<HTMLElement | null>(null);
  const [supportName, setSupportName] = useState("");
  const [supportEmail, setSupportEmail] = useState("");
  const [supportType, setSupportType] = useState("تقني");
  const [supportMessage, setSupportMessage] = useState("");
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
    topicBarTimerRef.current = window.setInterval(() => setTopicBarIndex((i) => getNextIndex(i, sliderTopics.length)), 4000);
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
  const recordingSessionRef = useRef(createSessionGuard());
  const recordedUrlRef = useRef<string | null>(null);

  const framework = frameworks.find((f) => f.id === activeFramework)!;

  const normalizeTopicText = (value: string) => value.toLocaleLowerCase("ar")
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .trim();
  const normalizedTopicSearch = normalizeTopicText(topicSearch);
  const topicTags = Array.from(new Set(topics.map((topic) => topic.tag)));
  const visibleTopics = topics.map((topic, index) => ({ topic, index })).filter(({ topic }) => {
    const matchesSearch = !normalizedTopicSearch || normalizeTopicText(`${topic.text} ${topic.tag} ${topic.n}`).includes(normalizedTopicSearch);
    const matchesTag = !topicFilter || topic.tag === topicFilter;
    return matchesSearch && matchesTag;
  });
  const resetTopicDiscovery = () => { setTopicSearch(""); setTopicFilter("رأي"); };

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

  // Invalidate pending permission requests and release browser resources on unmount.
  useEffect(() => () => {
    recordingSessionRef.current.invalidate();
    if (recorderRef.current && isRecorderActive(recorderRef.current.state)) {
      try { recorderRef.current.stop(); } catch { /* already stopped */ }
    }
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    if (recordedUrlRef.current) URL.revokeObjectURL(recordedUrlRef.current);
    recordedUrlRef.current = null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const resetTimer = () => { setRunning(false); setFinished(false); setSecondsLeft(60); };
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const progress = ((60 - secondsLeft) / 60) * 100;
  const trialProgress = (trialElapsed / 60) * 100;
  const trialActiveStep = trialFinished ? 3 : Math.min(Math.floor(trialElapsed / 15), 3);
  const trialRemaining = 60 - trialElapsed;
  const resetTrial = () => {
    setTrialRunning(false);
    setTrialFinished(false);
    setTrialElapsed(0);
    trialElapsedRef.current = 0;
    recordingSessionRef.current.invalidate();
    if (recorderRef.current && isRecorderActive(recorderRef.current.state)) {
      try { recorderRef.current.stop(); } catch { /* already stopped */ }
    }
    recorderRef.current = null;
    chunksRef.current = [];
    stopStream();
    if (recordedUrlRef.current) URL.revokeObjectURL(recordedUrlRef.current);
    recordedUrlRef.current = null;
    setRecordedUrl(null);
    setRecordedDuration(0);
    setIsRecording(false);
    setChecks([false, false, false]);
  };
  const clearTrialAnswers = () => { setTrialReason(""); setTrialExample(""); resetTrial(); };
  const trialFrameworks = [
    { id: "PREP", desc: "ابدأ برأيك، وادعمه، ثم اختم به — أسرع طريق لكلام واضح." },
    { id: "STAR", desc: "حوّل تجربتك إلى قصة: موقف، مهمة، فعل، ونتيجة." },
    { id: "PPF", desc: "اربط الماضي بالحاضر، ثم اختم برؤيتك للمستقبل." },
    { id: "MECE", desc: "قسّم فكرتك إلى أجزاء متكاملة لا تتكرر ولا تنقص." },
  ];
  const trialFramework = trialFrameworks.find((f) => f.id === trialDemo)!;

  const stopStream = () => {
    if (streamRef.current) stopTracks(streamRef.current.getTracks());
    streamRef.current = null;
  };

  const startRecording = async () => {
    setMicError(null);
    if (recorderRef.current && isRecorderActive(recorderRef.current.state)) return true;
    if (!navigator.mediaDevices?.getUserMedia) {
      setMicError("لم نستطع الوصول للميكروفون. اسمح بالوصول من المتصفح ثم حاول مرة أخرى.");
      return false;
    }

    const sessionToken = recordingSessionRef.current.begin();
    let acquiredStream: MediaStream | null = null;

    try {
      acquiredStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!recordingSessionRef.current.isCurrent(sessionToken)) {
        stopTracks(acquiredStream.getTracks());
        return false;
      }

      const sessionStream = acquiredStream;
      streamRef.current = sessionStream;
      chunksRef.current = [];
      const recorder = new MediaRecorder(sessionStream);
      recorderRef.current = recorder;

      recorder.ondataavailable = (event) => {
        if (recordingSessionRef.current.isCurrent(sessionToken) && shouldKeepAudioChunk(event.data.size)) {
          chunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        if (recordingSessionRef.current.isCurrent(sessionToken)) {
          const blob = new Blob(chunksRef.current, { type: recorder.mimeType || "audio/webm" });
          if (blob.size > 0) {
            const nextUrl = URL.createObjectURL(blob);
            if (recordedUrlRef.current) URL.revokeObjectURL(recordedUrlRef.current);
            recordedUrlRef.current = nextUrl;
            setRecordedUrl(nextUrl);
            setRecordedDuration(trialElapsedRef.current);
          }
          setIsRecording(false);
        }

        stopTracks(sessionStream.getTracks());
        if (streamRef.current === sessionStream) streamRef.current = null;
      };

      recorder.start(250);
      setIsRecording(true);
      return true;
    } catch {
      if (acquiredStream) {
        stopTracks(acquiredStream.getTracks());
        if (streamRef.current === acquiredStream) streamRef.current = null;
      }
      if (recordingSessionRef.current.isCurrent(sessionToken)) {
        setMicError("لم نستطع الوصول للميكروفون. اسمح بالوصول من المتصفح ثم حاول مرة أخرى.");
        setIsRecording(false);
      }
      return false;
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
    if (trialFinished || trialElapsed > 0 || recordedUrl) resetTrial();
    setMicError(null);
    const started = await startRecording();
    if (!started) return;
    setTrialFinished(false);
    setTrialRunning(true);
  };

  const toggleTrialTimer = async () => {
    if (trialRunning) {
      if (recorderRef.current && recorderRef.current.state === "recording") {
        try {
          recorderRef.current.pause();
          setTrialRunning(false);
        } catch {
          setMicError("تعذر إيقاف التسجيل مؤقتًا. أعد التسجيل للمحاولة من جديد.");
        }
      } else {
        setTrialRunning(false);
      }
      return;
    }
    if (trialFinished) {
      await startSession();
      return;
    }
    if (trialElapsed > 0) {
      if (recorderRef.current && recorderRef.current.state === "paused") {
        try {
          recorderRef.current.resume();
          setTrialRunning(true);
          setMicError(null);
        } catch {
          setMicError("تعذر استئناف التسجيل. أعد التسجيل للمحاولة من جديد.");
        }
      } else {
        setMicError("توقف التسجيل الحالي. أعد التسجيل لبدء دقيقة جديدة.");
      }
      return;
    }
    await startSession();
  };

  const clearRecording = () => {
    resetTrial();
    setMicError(null);
  };

  const allChecked = checks.every(Boolean);
  const formatDuration = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  const openPage = (page: PageId) => {
    pageTriggerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setSupportDone(false);
    setSupportError(null);
    setActivePage(page);
  };
  const closePage = () => setActivePage(null);

  useEffect(() => {
    if (!activePage) return;

    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const getFocusableElements = () => Array.from(
      dialog?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      ) ?? []
    ).filter((element) => !element.hasAttribute("hidden") && element.getAttribute("aria-hidden") !== "true");

    const initialFocus = dialog?.querySelector<HTMLElement>("[data-dialog-initial-focus]") ?? getFocusableElements()[0];
    initialFocus?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closePage();
        return;
      }
      if (event.key !== "Tab") return;

      const focusable = getFocusableElements();
      if (focusable.length === 0) {
        event.preventDefault();
        dialog?.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && (document.activeElement === first || !dialog?.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !dialog?.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      pageTriggerRef.current?.focus();
      pageTriggerRef.current = null;
    };
  }, [activePage]);

  const submitSupport = (e: React.FormEvent) => {
    e.preventDefault();
    const input = {
      name: supportName,
      email: supportEmail,
      type: supportType,
      message: supportMessage,
    };
    const validationError = validateSupportForm(input);
    if (validationError) {
      setSupportError(validationError);
      return;
    }

    setSupportError(null);
    window.location.href = buildSupportMailto(input);
    setSupportDone(true);
  };

  return (
    <div data-safe-area-inset-root dir="rtl" lang="ar" style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)", minHeight: "100vh", background: "var(--bg)" }} className="overflow-x-clip text-[var(--cream)]">
      <a href="#top" className="skip-link">تجاوز إلى المحتوى الرئيسي</a>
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

      <main id="top" tabIndex={-1}>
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
                    onClick={() => { setTopicBarIndex((i) => getNextIndex(i, sliderTopics.length)); setTopicBarCycle((c) => c + 1); }}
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

                  <div data-testid="trial-timer" className="min-w-0 rounded-3xl border border-[var(--line)] bg-[var(--bg)] p-4 sm:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="flex min-w-0 items-center gap-2 text-sm font-bold"><Timer size={17} className="shrink-0 text-[var(--amber)]" /> مؤقت التجربة</span>
                      <span className="text-xs font-bold text-[var(--muted)]">الخطوة {trialActiveStep + 1} من 4</span>
                    </div>
                    <div className="trial-timer__clock mt-4 flex min-w-0 flex-col items-center justify-center gap-3 sm:flex-row sm:justify-start sm:gap-4">
                      <svg width="76" height="76" viewBox="0 0 76 76" aria-hidden="true" className="shrink-0 -rotate-90">
                        <circle cx="38" cy="38" r="32" fill="none" stroke="rgba(255,255,255,.1)" strokeWidth="7" />
                        <circle cx="38" cy="38" r="32" fill="none" stroke="var(--amber)" strokeWidth="7" strokeLinecap="round" className="trial-ring__progress" strokeDasharray={201.06} strokeDashoffset={201.06 * (1 - trialProgress / 100)} />
                      </svg>
                      <p data-testid="trial-timer-value" className="font-display text-[clamp(2.5rem,13vw,3.5rem)] font-black leading-none tabular-nums text-center sm:text-right" aria-live="polite">{String(trialRemaining).padStart(2, "0")}<span className="mr-1 text-base font-bold text-[var(--muted)] sm:text-xl">ث متبقية</span></p>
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
        <section id="programs" data-testid="pricing-section" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="mx-auto mb-8 max-w-2xl text-center">
            <p className="mb-2 text-sm font-bold text-[var(--amber)]">البرامج والأسعار</p>
            <h2 className="font-display text-[clamp(1.8rem,6vw,2.8rem)] font-black leading-tight">قارن البرامج واختر مسارك</h2>
            <p className="mx-auto mt-3 max-w-xl leading-8 text-[var(--muted)]">قارن المدة والمحتوى وما يتضمنه كل برنامج، ثم اختر الوتيرة التي تناسب هدفك.</p>
          </div>
          {selectedProgram && (
            <p role="status" data-testid="selected-program" className="mx-auto mb-6 w-fit rounded-full border border-[var(--amber)]/40 bg-[var(--amber)]/10 px-4 py-2 text-center text-sm font-bold leading-6 text-[var(--amber-2)]">اخترت برنامج {selectedProgram}. يمكنك متابعة استكشاف موضوعات التدريب أدناه.</p>
          )}
          <div className="grid items-stretch gap-4 lg:grid-cols-3">
            {programs.map((p, pi) => {
              const Icon = p.icon;
              const active = selectedProgram === p.name;
              return (
                <article key={p.name} data-testid="pricing-plan" data-plan={p.name} style={{ transitionDelay: `${pi * 100}ms` }} className={`reveal relative flex min-w-0 flex-col rounded-[28px] border p-5 sm:p-7 ${p.popular ? "reveal--spotlight border-[var(--amber)] bg-[#2b2115] shadow-[0_24px_60px_rgba(0,0,0,.28)]" : "border-[var(--line)] bg-[var(--surface)]"} ${active ? "ring-2 ring-[var(--amber)]/60" : ""}`}>
                  {p.popular && <span className="mb-3 w-fit rounded-full bg-[var(--amber)] px-3 py-1 text-xs font-black text-[#1a1206]">خيار متوازن</span>}
                  <div className="flex items-center justify-between gap-3">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[var(--amber)]/15 text-[var(--amber)]"><Icon size={22} /></span>
                    <span className="rounded-full bg-white/5 px-3 py-1 text-xs font-bold text-[var(--muted)]">{p.days}</span>
                  </div>
                  <h3 className="font-display mt-4 text-2xl font-black sm:text-3xl">{p.name}</h3>
                  <p className="mt-2 min-h-14 leading-7 text-[var(--muted)]">{p.promise}</p>
                  <div className="mt-4 rounded-2xl border border-[var(--line)] bg-black/10 p-4">
                    <p className="text-xs font-bold text-[var(--muted-2)]">السعر التعريفي</p>
                    <p className="mt-1 flex flex-wrap items-baseline gap-x-2">
                      <span className="font-display text-4xl font-black tabular-nums sm:text-5xl">{p.price}</span>
                      <span className="text-sm text-[var(--muted)]">لـ {p.days}</span>
                    </p>
                  </div>
                  <div className="mt-5">
                    <p className="mb-3 text-xs font-bold text-[var(--muted-2)]">ماذا يتضمن البرنامج؟</p>
                    <ul className="space-y-3 border-t border-[var(--line)] pt-4">
                      {p.features.map((f) => <li key={f} className="flex min-w-0 gap-2 text-sm leading-7"><Check size={18} className="mt-1 shrink-0 text-[var(--amber)]" /> <span>{f}</span></li>)}
                    </ul>
                  </div>
                  <button type="button" aria-pressed={active} onClick={() => { setSelectedProgram(p.name); scrollTo("topics"); }} className="mt-auto pt-7">
                    <span className={`block rounded-full px-4 py-3.5 text-center font-bold transition ${active || p.popular ? "bg-[var(--amber)] text-[#1a1206] hover:bg-[var(--amber-2)]" : "border border-[var(--line)] hover:border-[var(--amber)] hover:text-[var(--amber-2)]"}`}>
                      {active ? "تم اختيار هذا البرنامج" : "استكشف البرنامج"}
                    </span>
                  </button>
                </article>
              );
            })}
          </div>
          <div className="mt-6 rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-4 py-4 text-center sm:px-6">
            <p className="text-sm font-bold leading-7">معلومة مهمة قبل الاختيار</p>
            <p className="mt-1 text-sm leading-7 text-[var(--muted)]">الأسعار المعروضة بالدولار الأمريكي تعريفية فقط. لا تتوفر حالياً عملية شراء أو بوابة دفع أو اشتراك مفعّل داخل الموقع. اختيارك هنا يحدد البرنامج لاستكشاف موضوعاته فقط.</p>
          </div>
        </section>

        {/* TOPICS */}
        <section id="topics" className="border-y border-[var(--line)] bg-[var(--bg-soft)]">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div><p className="mb-2 text-sm font-bold text-[var(--amber)]">جرّب موضوعًا</p><h2 className="font-display text-[clamp(1.8rem,6vw,2.8rem)] font-black leading-tight">اكتشف موضوعك التدريبي</h2></div>
              <p className="max-w-sm text-sm leading-7 text-[var(--muted)]">ابحث عمّا يشغلك أو صفِّ الموضوعات حسب المجال، ثم اختر موضوعك وابدأ التدريب.</p>
            </div>
            <div className="mb-6 rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-4 sm:p-5">
              <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(180px,240px)_auto] md:items-end">
                <div>
                  <label htmlFor="topic-search" className="mb-2 block text-sm font-bold text-[var(--cream)]">ابحث في الموضوعات</label>
                  <input id="topic-search" type="search" value={topicSearch} onChange={(event) => setTopicSearch(event.target.value)} placeholder="مثال: الذكاء الاصطناعي، العمل، الثقة..." className="w-full rounded-2xl border border-[var(--line)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--cream)] outline-none placeholder:text-[var(--muted-2)] focus:border-[var(--amber)]" />
                </div>
                <div>
                  <label htmlFor="topic-filter" className="mb-2 block text-sm font-bold text-[var(--cream)]">المجال</label>
                  <select id="topic-filter" value={topicFilter} onChange={(event) => setTopicFilter(event.target.value)} className="w-full rounded-2xl border border-[var(--line)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--cream)] outline-none focus:border-[var(--amber)]">
                    <option value="رأي">رأي</option>
                    <option value="">كل المجالات</option>
                    {topicTags.map((tag) => <option key={tag} value={tag}>{tag}</option>)}
                  </select>
                </div>
                <button id="topic-reset" type="button" onClick={resetTopicDiscovery} disabled={!topicSearch && !topicFilter} className="rounded-2xl border border-[var(--line)] px-5 py-3 text-sm font-bold text-[var(--muted)] transition hover:border-[var(--amber)] hover:text-[var(--amber-2)] disabled:cursor-not-allowed disabled:opacity-40">إعادة الضبط</button>
              </div>
              <p id="topic-results-count" className="mt-4 text-sm font-bold text-[var(--muted)]" role="status" aria-live="polite">عرض {visibleTopics.length.toLocaleString("en")} من {topics.length.toLocaleString("en")} موضوعاً</p>
            </div>
            {visibleTopics.length > 0 ? (
              <div className="grid items-stretch gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {visibleTopics.map(({ topic: t, index: originalIndex }, i) => (
                  <button key={t.n} data-topic-index={originalIndex} aria-pressed={selectedTopic === originalIndex} onClick={() => { setSelectedTopic(originalIndex); resetTimer(); scrollTo("top"); }} style={{ transitionDelay: `${i * 45}ms` }} className={`reveal flex h-full min-h-[210px] flex-col rounded-3xl border p-5 text-right transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--amber-2)] ${selectedTopic === originalIndex ? "border-[var(--amber)] bg-[var(--amber)]/10 ring-1 ring-[var(--amber)]/40" : "border-[var(--line)] bg-[var(--surface)] hover:border-[var(--amber)]/50"}`}>
                    <span className="flex w-full items-center justify-between gap-3"><span className="font-display text-sm font-black text-[var(--amber)]">{t.n}</span><span className="rounded-full bg-white/5 px-2.5 py-1 text-[11px] font-bold text-[var(--muted)]">{t.tag}</span></span>
                    <span className="mt-4 block flex-1 text-[17px] font-bold leading-8 [overflow-wrap:anywhere]">{t.text}</span>
                    <span className="mt-4 flex items-center gap-1 text-sm font-bold text-[var(--amber-2)]">جرّب هذا الموضوع <ArrowLeft size={16} /></span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="rounded-3xl border border-dashed border-[var(--line)] bg-[var(--surface)] px-5 py-10 text-center" role="status">
                <p className="font-display text-xl font-black">لم نعثر على موضوع مطابق</p>
                <p className="mt-2 text-sm leading-7 text-[var(--muted)]">جرّب كلمة أخرى أو غيّر المجال المحدد.</p>
                <button type="button" onClick={resetTopicDiscovery} className="mt-5 rounded-full bg-[var(--amber)] px-5 py-2.5 text-sm font-black text-[#1a1206] hover:bg-[var(--amber-2)]">عرض كل الموضوعات</button>
              </div>
            )}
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
                  <button onClick={() => setOpenFaq(open ? -1 : i)} aria-expanded={open} aria-controls={`faq-answer-${i}`} className="flex w-full items-center justify-between gap-4 px-5 py-5 text-right sm:px-6">
                    <span id={`faq-question-${i}`} className="font-display text-lg font-black sm:text-xl">{f.q}</span>
                    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition ${open ? "rotate-180 bg-[var(--amber)] text-[#1a1206]" : "bg-white/5"}`}><ChevronDown size={18} /></span>
                  </button>
                  <p id={`faq-answer-${i}`} hidden={!open} role="region" aria-labelledby={`faq-question-${i}`} className="px-5 pb-6 leading-8 text-[var(--muted)] sm:px-6">{f.a}</p>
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
            <p className="relative mt-6 flex items-center justify-center gap-2 text-xs font-bold text-[#4a3410]"><Clock3 size={14} /> 60 ثانية يوميًا · من الصفر · بلا حساب</p>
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
              <button key={id} type="button" onClick={() => openPage(id)} className="text-sm font-bold text-[var(--muted)] underline decoration-[var(--amber)]/50 underline-offset-4 transition hover:text-[var(--amber-2)]">{label}</button>
            ))}
          </div>
        </nav>
      </footer>
      <button onClick={() => scrollTo("top")} aria-label="العودة للأعلى" className="fixed bottom-5 left-5 z-40 grid h-11 w-11 place-items-center rounded-full border border-[var(--line)] bg-[var(--surface)] shadow-xl hover:border-[var(--amber)]"><ArrowDown className="rotate-180" size={18} /></button>

      {activePage && (
        <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="page-dialog-title" tabIndex={-1} className="fixed inset-0 z-50 overflow-y-auto bg-[var(--bg)] pt-[max(1rem,var(--safe-area-inset-top))]">
          <div className="min-h-full flex items-start justify-center px-4 pb-16 sm:px-6">
            <div className="w-full max-w-3xl">
              <div data-safe-area-sticky-top style={{ top: "var(--safe-area-inset-top)" }} className="sticky top-[var(--safe-area-inset-top)] z-10 -mx-4 mb-6 flex items-center justify-between gap-3 border-b border-[var(--line)] bg-[var(--bg)]/95 px-4 py-3 backdrop-blur-md sm:-mx-6 sm:px-6">
                <button type="button" data-dialog-initial-focus onClick={closePage} className="flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2.5 text-sm font-bold hover:border-[var(--amber)]"><ArrowRight size={17} /> عودة</button>
                <span className="flex items-center gap-2 text-sm font-bold text-[var(--muted)]"><span className="grid h-8 w-8 place-items-center rounded-full bg-[var(--amber)] text-[#1a1206]"><Mic size={16} /></span> صَوْتَك</span>
                <button type="button" onClick={closePage} aria-label="إغلاق" className="grid h-10 w-10 place-items-center rounded-full border border-[var(--line)] bg-[var(--surface)] hover:border-[var(--amber)] hover:bg-[var(--amber)] hover:text-[#1a1206]"><X size={19} /></button>
              </div>

              {activePage !== "support" ? (
                <article>
                  <h2 id="page-dialog-title" className="font-display text-[clamp(2rem,7vw,3.2rem)] font-black leading-tight [overflow-wrap:anywhere]">{infoPages[activePage as Exclude<PageId, "support">].title}</h2>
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
                  <h2 id="page-dialog-title" className="font-display text-[clamp(2rem,7vw,3.2rem)] font-black leading-tight">الدعم والتواصل</h2>
                  <p className="mt-4 text-[17px] leading-9 text-[var(--muted)]">نحن هنا لمساعدتك. اختر الموضوع الأقرب، أرسل رسالتك، وسنرد عليك خلال 24 ساعة.</p>
                  <p className="mt-4 flex flex-wrap items-center gap-2 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 text-sm font-bold"><Mail size={17} className="text-[var(--amber)]" /> البريد المباشر: <a href="mailto:support@sotak.app" className="text-[var(--amber-2)] underline underline-offset-4" dir="ltr">support@sotak.app</a></p>

                  <div className="mt-6 space-y-3">
                    {[
                      { q: "كيف أبدأ؟", a: "ابدأ بالتجربة الموجهة في الصفحة الرئيسية، ثم اختر برنامجًا وابدأ دقيقتك الأولى اليوم." },
                      { q: "كيف أدفع؟", a: "لا تتوفر حالياً عملية شراء أو بوابة دفع داخل الموقع. الأسعار المعروضة تعريفية فقط، واختيار البرنامج يتيح لك استكشاف موضوعات التدريب." },
                      { q: "ما سياسة الاسترداد؟", a: "لا توجد حالياً عملية شراء أو اشتراكات مفعّلة، لذلك لا توجد مدفوعات أو طلبات استرداد تتم عبر الموقع." },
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
                    {supportDone && <p role="status" className="mt-4 rounded-2xl bg-[var(--amber)]/15 px-4 py-3 text-sm font-black leading-7 text-[var(--amber-2)]">تم تجهيز الرسالة. راجعها وأرسلها من تطبيق البريد الذي فتحه المتصفح؛ لن تُرسل تلقائياً من الموقع.</p>}
                    <button type="submit" className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[var(--amber)] py-3.5 font-black text-[#1a1206] hover:bg-[var(--amber-2)]"><Send size={17} /> فتح تطبيق البريد لإرسال الرسالة</button>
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
