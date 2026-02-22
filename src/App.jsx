import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FiArrowRight,
  FiCheckCircle,
  FiCode,
  FiEdit3,
  FiLayers,
  FiMail,
  FiMapPin,
  FiMenu,
  FiPhone,
  FiSend,
  FiTrendingUp,
  FiX,
} from "react-icons/fi";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import textureBanner from "../ims/banner,texture.png";
import textureSecondary from "../ims/texture2.png";
import textureLine from "../ims/Line.jpeg";
import textureBunner from "../ims/bunner.jpeg";
import textureLogoBg from "../ims/logowithbackground.jpeg";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const navHrefs = ["#home", "#services", "#process", "#products", "#contact"];
const serviceIcons = [FiCode, FiTrendingUp, FiEdit3, FiLayers];
const processIds = ["01", "02", "03", "04"];
const productImages = [
  "/identity/products/product-1.jpeg",
  "/identity/products/product-2.jpeg",
  "/identity/products/product-3.jpeg",
];
const langCodes = ["en", "ar", "es"];
const defaultStats = [
  { value: "30+", label: "Business clients supported end-to-end." },
  { value: "4.9/5", label: "Average client satisfaction rating." },
  { value: "72h", label: "Typical first sprint execution after kickoff." },
];

const services = [
  { title: "Software Systems", text: "Custom websites, dashboards, and operational tools built around your business workflow." },
  { title: "Marketing Performance", text: "Campaign planning and channel execution tied directly to lead and revenue outcomes." },
  { title: "Creative Direction", text: "Unified visual communication for social, web, and launch assets with one brand language." },
  { title: "Client Handling", text: "Structured handoff and communication flow from first contact to long-term retention." },
];

const process = [
  { title: "Audit + Discovery", text: "We review your current software, funnel, and client communication points." },
  { title: "Growth Blueprint", text: "A single execution plan combining development tracks and marketing priorities." },
  { title: "Build + Launch", text: "Rapid production cycles with weekly releases and transparent reporting." },
  { title: "Scale + Optimize", text: "Continuous improvements based on conversion data and operational feedback." },
];

const products = [
  { title: "Identity Product Pack", desc: "Launch-ready visual assets and card templates for product storytelling." },
  { title: "Campaign Product Visual", desc: "High-clarity composition built for paid ads, social, and sales pages." },
  { title: "Brand Card Direction", desc: "Core visual identity piece translated into web-ready product presentation." },
];

const faqs = [
  { q: "Do you handle both software and marketing together?", a: "Yes. SoftLine is structured as one delivery team so product and growth move in the same direction." },
  { q: "Can we start with one scope first?", a: "Yes. Most clients start with a focused track, then expand after the first delivery cycle." },
  { q: "How often do you report progress?", a: "We run weekly checkpoints with clear updates on implementation status and performance metrics." },
];

const localizedContent = {
  ar: {
    services: [
      { title: "أنظمة برمجية", text: "مواقع ولوحات تحكم وأدوات تشغيل مخصصة لطريقة عمل شركتك." },
      { title: "أداء تسويقي", text: "تخطيط وتنفيذ الحملات بطريقة مرتبطة مباشرة بالعملاء والعائد." },
      { title: "اتجاه إبداعي", text: "لغة بصرية موحدة للمحتوى والسوشيال وصفحات الإطلاق." },
      { title: "إدارة العملاء", text: "تواصل واضح من أول تواصل حتى الاحتفاظ طويل المدى." },
    ],
    process: [
      { title: "تدقيق واكتشاف", text: "نراجع البرمجيات الحالية ومسار التحويل ونقاط تواصل العملاء." },
      { title: "خطة نمو", text: "خطة تنفيذ واحدة تجمع أولويات التطوير والتسويق." },
      { title: "بناء وإطلاق", text: "دورات تنفيذ سريعة مع تسليمات أسبوعية وتقارير واضحة." },
      { title: "توسيع وتحسين", text: "تحسين مستمر بناء على بيانات الأداء ونتائج التحويل." },
    ],
    products: [
      { title: "حزمة هوية المنتج", desc: "أصول إطلاق جاهزة وقوالب بطاقات لسرد قصة المنتج." },
      { title: "تصميم تسويقي للمنتج", desc: "عرض بصري عالي الوضوح للإعلانات والسوشيال وصفحات المبيعات." },
      { title: "اتجاه بطاقة الهوية", desc: "عنصر هوية أساسي مترجم بصيغة مناسبة للويب." },
    ],
    faqs: [
      { q: "هل تتعاملون مع البرمجيات والتسويق معاً؟", a: "نعم، نعمل كفريق واحد حتى يتحرك المنتج والنمو في نفس الاتجاه." },
      { q: "هل يمكن أن نبدأ بنطاق واحد أولاً؟", a: "نعم، أغلب العملاء يبدأون بمسار محدد ثم يتوسعون." },
      { q: "كم مرة تقدمون تقارير التقدم؟", a: "نقدم متابعة أسبوعية واضحة عن التنفيذ والمؤشرات الأساسية." },
    ],
  },
  es: {
    services: [
      { title: "Sistemas de Software", text: "Sitios, paneles y herramientas operativas adaptadas a tu flujo de negocio." },
      { title: "Rendimiento de Marketing", text: "Planeacion y ejecucion de campanas conectadas a leads e ingresos." },
      { title: "Direccion Creativa", text: "Comunicacion visual unificada para social media, web y lanzamientos." },
      { title: "Gestion de Clientes", text: "Flujo estructurado de atencion desde el primer contacto hasta la retencion." },
    ],
    process: [
      { title: "Auditoria y Descubrimiento", text: "Revisamos software actual, embudo y puntos de contacto con clientes." },
      { title: "Plan de Crecimiento", text: "Un plan de ejecucion unico que une prioridades tecnicas y de marketing." },
      { title: "Construccion y Lanzamiento", text: "Ciclos rapidos con entregas semanales y reportes claros." },
      { title: "Escalar y Optimizar", text: "Mejora continua basada en datos de conversion y rendimiento." },
    ],
    products: [
      { title: "Paquete de Identidad de Producto", desc: "Activos listos para lanzamiento y tarjetas para contar tu propuesta." },
      { title: "Visual de Campana", desc: "Composicion de alta claridad para anuncios, social y paginas de venta." },
      { title: "Direccion de Tarjeta de Marca", desc: "Pieza central de identidad adaptada a presentacion web." },
    ],
    faqs: [
      { q: "Trabajan software y marketing juntos?", a: "Si. Trabajamos como un solo equipo para alinear producto y crecimiento." },
      { q: "Podemos empezar con un solo alcance?", a: "Si. La mayoria inicia con un frente y luego amplia." },
      { q: "Con que frecuencia reportan avances?", a: "Compartimos seguimiento semanal con estado y metricas clave." },
    ],
  },
};

const translations = {
  en: {
    dir: "ltr",
    openMenu: "Open menu",
    langLabel: "Language",
    brandTagline: "SOFTWARE X MARKETING",
    nav: ["Home", "Services", "Process", "Products", "Contact Us"],
    navCta: "Free Consultation",
    heroBadge: "We Are Expert Team",
    heroTitle1: "We build products that make client growth",
    heroTitle2: "easier and faster.",
    heroSubtitle: "SoftLine combines software delivery and marketing execution in one team, so your company scales with clearer strategy and faster launches.",
    heroPrimary: "How It Works?",
    heroSecondary: "Read the full story line",
    trustA: "+32% conversion growth",
    trustB: "72h first sprint delivery",
    resultLabel: "SoftLine Results",
    resultValue: "+30 Clients",
    sectionServices: "Services",
    sectionServicesTitle: "Full-stack software and marketing execution.",
    sectionServicesDesc: "One integrated operating model for product, growth, and client handling.",
    sectionProcess: "Process",
    sectionProcessTitle: "How your project is handled.",
    sectionProducts: "Products",
    sectionProductsTitle: "Product visuals from your image set.",
    sectionProductsDesc: "All product images are integrated as dedicated showcase cards.",
    contactBadge: "Contact Us",
    contactTitle: "Let's build your next growth system.",
    contactDesc: "Share your scope and SoftLine will send a practical action plan for software and marketing.",
    location: "6th of October, Egypt",
    quickBadge: "Quick Request",
    quickTitle: "Send A Request",
    quickDesc: "This will open WhatsApp with your message pre-filled.",
    formName: "Name",
    formEmail: "Email",
    formCompany: "Company",
    formMessage: "What do you need from SoftLine?",
    formSubmit: "Send on WhatsApp",
    faqBadge: "FAQ",
    faqTitle: "Quick answers before kickoff.",
    footerServices: "Services",
    footerProducts: "Products",
    footerContact: "Contact",
    copyPrefix: "Copyright",
    copySuffix: "SoftLine. Software x Marketing.",
    waGreeting: "Hello SoftLine,",
    waIntro: "I want to send a project request:",
    waName: "Name",
    waEmail: "Email",
    waCompany: "Company",
    waDetails: "Details",
  },
  ar: {
    dir: "rtl",
    openMenu: "فتح القائمة",
    langLabel: "اللغة",
    brandTagline: "البرمجيات × التسويق",
    nav: ["الرئيسية", "الخدمات", "العملية", "المنتجات", "تواصل معنا"],
    navCta: "استشارة مجانية",
    heroBadge: "فريق خبراء",
    heroTitle1: "نطوّر منتجات تدعم نمو عملائك",
    heroTitle2: "بشكل أسرع وأسهل.",
    heroSubtitle: "تجمع SoftLine بين تطوير البرمجيات وتنفيذ التسويق ضمن فريق واحد، لتوسّع أعمالك بخطة أوضح وإطلاق أسرع.",
    heroPrimary: "كيف نعمل؟",
    heroSecondary: "اقرأ القصة الكاملة",
    trustA: "+32% زيادة في التحويل",
    trustB: "أول Sprint خلال 72 ساعة",
    resultLabel: "نتائج SoftLine",
    resultValue: "+30 عميل",
    sectionServices: "الخدمات",
    sectionServicesTitle: "تنفيذ متكامل للبرمجيات والتسويق.",
    sectionServicesDesc: "نظام تشغيل واحد يربط المنتج والنمو وإدارة العملاء.",
    sectionProcess: "العملية",
    sectionProcessTitle: "كيف ندير مشروعك.",
    sectionProducts: "المنتجات",
    sectionProductsTitle: "عرض المنتجات باستخدام صورك.",
    sectionProductsDesc: "تم دمج كل صور المنتجات في بطاقات عرض مخصصة.",
    contactBadge: "تواصل معنا",
    contactTitle: "لنبنِ نظام النمو التالي لشركتك.",
    contactDesc: "شارك نطاق مشروعك وسنرسل لك خطة عملية للبرمجيات والتسويق.",
    location: "6 أكتوبر، مصر",
    quickBadge: "طلب سريع",
    quickTitle: "أرسل طلبك",
    quickDesc: "سيتم فتح واتساب برسالة جاهزة تلقائياً.",
    formName: "الاسم",
    formEmail: "البريد الإلكتروني",
    formCompany: "الشركة",
    formMessage: "ما الذي تحتاجه من SoftLine؟",
    formSubmit: "إرسال عبر واتساب",
    faqBadge: "الأسئلة الشائعة",
    faqTitle: "إجابات سريعة قبل البدء.",
    footerServices: "الخدمات",
    footerProducts: "المنتجات",
    footerContact: "تواصل",
    copyPrefix: "حقوق النشر",
    copySuffix: "SoftLine. برمجيات وتسويق.",
    waGreeting: "مرحباً SoftLine،",
    waIntro: "أرغب في إرسال طلب مشروع:",
    waName: "الاسم",
    waEmail: "البريد الإلكتروني",
    waCompany: "الشركة",
    waDetails: "التفاصيل",
  },
  es: {
    dir: "ltr",
    openMenu: "Abrir menu",
    langLabel: "Idioma",
    brandTagline: "SOFTWARE X MARKETING",
    nav: ["Inicio", "Servicios", "Proceso", "Productos", "Contacto"],
    navCta: "Consulta Gratis",
    heroBadge: "Somos un equipo experto",
    heroTitle1: "Creamos productos que impulsan",
    heroTitle2: "el crecimiento de tus clientes.",
    heroSubtitle: "SoftLine integra desarrollo de software y ejecucion de marketing en un solo equipo, para escalar con mas claridad y lanzamientos mas rapidos.",
    heroPrimary: "Como funciona?",
    heroSecondary: "Leer la historia completa",
    trustA: "+32% crecimiento en conversion",
    trustB: "Primer sprint en 72h",
    resultLabel: "Resultados SoftLine",
    resultValue: "+30 Clientes",
    sectionServices: "Servicios",
    sectionServicesTitle: "Ejecucion completa de software y marketing.",
    sectionServicesDesc: "Un modelo operativo integrado para producto, crecimiento y gestion de clientes.",
    sectionProcess: "Proceso",
    sectionProcessTitle: "Como gestionamos tu proyecto.",
    sectionProducts: "Productos",
    sectionProductsTitle: "Visuales de producto con tus imagenes.",
    sectionProductsDesc: "Todas las imagenes de producto fueron integradas en tarjetas dedicadas.",
    contactBadge: "Contacto",
    contactTitle: "Construyamos tu proximo sistema de crecimiento.",
    contactDesc: "Comparte tu alcance y SoftLine te enviara un plan practico de software y marketing.",
    location: "6th of October, Egipto",
    quickBadge: "Solicitud rapida",
    quickTitle: "Enviar solicitud",
    quickDesc: "Esto abrira WhatsApp con tu mensaje prellenado.",
    formName: "Nombre",
    formEmail: "Correo electronico",
    formCompany: "Empresa",
    formMessage: "Que necesitas de SoftLine?",
    formSubmit: "Enviar por WhatsApp",
    faqBadge: "FAQ",
    faqTitle: "Respuestas rapidas antes de empezar.",
    footerServices: "Servicios",
    footerProducts: "Productos",
    footerContact: "Contacto",
    copyPrefix: "Copyright",
    copySuffix: "SoftLine. Software y Marketing.",
    waGreeting: "Hola SoftLine,",
    waIntro: "Quiero enviar una solicitud de proyecto:",
    waName: "Nombre",
    waEmail: "Correo",
    waCompany: "Empresa",
    waDetails: "Detalles",
  },
};

function App() {
  const rootRef = useRef(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [language, setLanguage] = useState("en");
  const [contactForm, setContactForm] = useState({ name: "", email: "", company: "", message: "" });

  const t = translations[language] ?? translations.en;
  const navLinks = t.nav.map((label, index) => ({ label, href: navHrefs[index] }));
  const activeStats = t.stats ?? defaultStats;
  const activeServices = localizedContent[language]?.services ?? services;
  const activeProcess = localizedContent[language]?.process ?? process;
  const activeProducts = localizedContent[language]?.products ?? products;
  const activeFaqs = localizedContent[language]?.faqs ?? faqs;

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = t.dir;
  }, [language, t.dir]);

  const handleContactFieldChange = (field) => (event) => {
    const { value } = event.target;
    setContactForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleWhatsAppSubmit = (event) => {
    event.preventDefault();
    const whatsappNumber = "201000000000";
    const lines = [
      t.waGreeting,
      "",
      t.waIntro,
      `${t.waName}: ${contactForm.name || "-"}`,
      `${t.waEmail}: ${contactForm.email || "-"}`,
      `${t.waCompany}: ${contactForm.company || "-"}`,
      `${t.waDetails}: ${contactForm.message || "-"}`,
    ];
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReducedMotion) return;

      gsap.from("[data-hero-kicker]", { y: 18, opacity: 0, duration: 0.6, ease: "power2.out" });
      gsap.from("[data-hero-title-line]", { y: 42, opacity: 0, duration: 0.9, stagger: 0.1, ease: "power3.out" });
      gsap.from("[data-hero-sub]", { y: 24, opacity: 0, duration: 0.8, delay: 0.3, ease: "power3.out" });
      gsap.from("[data-hero-cta]", { y: 20, opacity: 0, duration: 0.7, delay: 0.45, ease: "power3.out" });
      gsap.from("[data-hero-card]", { x: 48, opacity: 0, duration: 1, delay: 0.25, ease: "power3.out" });
      gsap.from("[data-hero-proof]", { y: 24, opacity: 0, duration: 0.8, delay: 0.4, ease: "power3.out" });
      gsap.from("[data-hero-trust]", { y: 20, opacity: 0, duration: 0.75, delay: 0.45, ease: "power3.out" });

      gsap.to("[data-orb-a]", { y: 28, x: 10, duration: 6.5, ease: "sine.inOut", repeat: -1, yoyo: true });
      gsap.to("[data-orb-b]", { y: -24, x: -12, duration: 7.5, ease: "sine.inOut", repeat: -1, yoyo: true });

      gsap.utils.toArray("[data-reveal]").forEach((item) => {
        gsap.from(item, {
          y: 42,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: { trigger: item, start: "top 86%" },
        });
      });
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} dir={t.dir} className="relative min-h-screen bg-background text-foreground">
      <header className="fixed inset-x-0 top-0 z-50 pt-4">
        <div className="container">
          <div className="relative flex h-20 items-center justify-between rounded-[2.5rem] border border-[#dce5e4] bg-white/95 px-5 shadow-[0_22px_45px_-34px_rgba(15,108,115,0.55)] backdrop-blur-xl sm:px-7">
            <a href="#home" className="flex items-center gap-3">
              <img src="/identity/logo/logo.png" alt="SoftLine logo" className="h-12 w-12 shrink-0 object-contain sm:h-14 sm:w-14" />
              <div>
                <p className="font-display text-2xl font-bold leading-none">SoftLine</p>
                <p className="mt-1 text-[11px] tracking-[0.22em] text-muted-foreground">{t.brandTagline}</p>
              </div>
            </a>

            <nav className="hidden items-center gap-3 lg:flex">
              {navLinks.map((item, index) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    index === 0 ? "bg-[#e7f4f3] text-primary" : "text-foreground/80 hover:bg-[#eef5f4] hover:text-primary"
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="hidden items-center gap-2 lg:flex">
              <div className="flex items-center gap-1 rounded-full border border-[#dce7e6] bg-white p-1">
                {langCodes.map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLanguage(code)}
                    className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                      language === code ? "bg-primary text-white" : "text-foreground/65 hover:bg-[#eef5f4]"
                    }`}
                    aria-label={`${t.langLabel}: ${code.toUpperCase()}`}
                  >
                    {code.toUpperCase()}
                  </button>
                ))}
              </div>
              <Button asChild className="h-12 bg-[linear-gradient(135deg,#0F6C73,#2FA3B0)] px-8 font-bold hover:brightness-105">
                <a href="#contact">{t.navCta}</a>
              </Button>
            </div>

            <button
              type="button"
              aria-label={t.openMenu}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground lg:hidden"
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>

          {mobileOpen ? (
            <div className="mt-3 rounded-3xl border border-border bg-white px-4 py-4 shadow-md lg:hidden">
              <div className="space-y-3">
                {navLinks.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="block rounded-xl px-3 py-2 text-sm font-semibold hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </a>
                ))}
                <div className="flex items-center justify-between rounded-2xl border border-[#dce7e6] bg-white px-3 py-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">{t.langLabel}</span>
                  <div className="flex items-center gap-1">
                    {langCodes.map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setLanguage(code)}
                        className={`rounded-full px-2.5 py-1 text-xs font-bold transition ${
                          language === code ? "bg-primary text-white" : "text-foreground/65 hover:bg-[#eef5f4]"
                        }`}
                        aria-label={`${t.langLabel}: ${code.toUpperCase()}`}
                      >
                        {code.toUpperCase()}
                      </button>
                    ))}
                  </div>
                </div>
                <Button asChild className="w-full bg-[linear-gradient(135deg,#0F6C73,#2FA3B0)]">
                  <a href="#contact" onClick={() => setMobileOpen(false)}>
                    {t.navCta}
                  </a>
                </Button>
              </div>
            </div>
          ) : null}
        </div>
      </header>

      <main id="home" className="overflow-hidden">
        <section className="relative overflow-hidden bg-[#f1f4f4] pt-40 md:pt-44">
          <img src={textureBanner} alt="" aria-hidden className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.07]" />
          <img src={textureSecondary} alt="" aria-hidden className="pointer-events-none absolute right-[-10rem] top-[-8rem] h-[34rem] w-[34rem] object-cover opacity-[0.06]" />
          <div data-orb-a className="pointer-events-none absolute -left-20 top-20 h-[18rem] w-[18rem] rounded-full bg-[#6FD0D7]/20 blur-3xl" />
          <div data-orb-b className="pointer-events-none absolute right-[-4rem] top-[-2rem] h-[15rem] w-[15rem] rounded-full bg-[#B7F34A]/25 blur-3xl" />

          <div className="container relative grid gap-10 pb-20 lg:grid-cols-[0.55fr_0.45fr] lg:items-center lg:gap-12 lg:pb-24">
            <div className="max-w-xl">
              <Badge data-hero-kicker className="w-fit border-primary/25 bg-primary/10 px-4 text-primary">{t.heroBadge}</Badge>

              <h1 className="mt-6 font-display text-5xl font-bold leading-[1.02] tracking-tight text-[#121317] md:text-6xl">
                <span data-hero-title-line className="block">{t.heroTitle1}</span>
                <span data-hero-title-line className="block text-[#0F6C73]">{t.heroTitle2}</span>
              </h1>

              <p data-hero-sub className="mt-6 text-lg leading-relaxed text-foreground/75">{t.heroSubtitle}</p>

              <div data-hero-cta className="mt-8 flex flex-wrap items-center gap-4">
                <Button asChild size="lg" className="h-12 bg-[linear-gradient(135deg,#0F6C73,#2FA3B0)] px-8 text-base font-bold hover:brightness-105">
                  <a href="#process">{t.heroPrimary}</a>
                </Button>
                <Button asChild variant="ghost" className="h-11 px-1 text-base font-semibold text-muted-foreground hover:bg-transparent hover:text-primary">
                  <a href="#products">{t.heroSecondary}</a>
                </Button>
              </div>

              <div data-hero-trust className="mt-8 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#d8e6e5] bg-white px-4 py-2 text-sm font-semibold text-foreground/70">
                  <FiCheckCircle className="text-[#9BEA3A]" />
                  {t.trustA}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#d8e6e5] bg-white px-4 py-2 text-sm font-semibold text-foreground/70">
                  <FiCheckCircle className="text-[#9BEA3A]" />
                  {t.trustB}
                </span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[640px]">
              <div className="absolute -inset-3 rounded-[42%_58%_56%_44%/48%_46%_54%_52%] border-[10px] border-[#d9e5e4] opacity-85" />
              <div data-hero-proof className="relative aspect-[0.96] overflow-hidden rounded-[42%_58%_58%_42%/42%_36%_64%_58%] border-[12px] border-[#dce8e7] bg-white shadow-[0_28px_52px_-34px_rgba(22,53,59,0.55)]">
                <img src={productImages[1]} alt="SoftLine visual" className="h-full w-full object-cover" />
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.32),rgba(255,255,255,0.06))]" />
              </div>
              <div data-hero-card className="absolute bottom-6 left-6 rounded-2xl border border-[#d8e6e5] bg-white/92 px-4 py-3 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-primary">{t.resultLabel}</p>
                <p className="mt-1 font-display text-2xl font-bold text-[#0F6C73]">{t.resultValue}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="relative z-10 -mt-8 pb-10 md:-mt-10">
          <div className="container">
            <Card data-reveal className="rounded-[2rem] border-[#d9e6e5] bg-white shadow-[0_20px_45px_-35px_rgba(13,46,50,0.6)]">
              <CardContent className="grid gap-5 p-7 md:grid-cols-3 md:p-8">
                {activeStats.map((item) => (
                  <div key={item.value}>
                    <p className="font-display text-5xl font-bold text-primary">{item.value}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{item.label}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </section>

        <section id="services" className="relative py-20">
          <img src={textureLine} alt="" aria-hidden className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.035]" />
          <div className="container relative">
            <div data-reveal className="max-w-3xl">
              <Badge className="w-fit">{t.sectionServices}</Badge>
              <h2 className="mt-5 font-display text-4xl font-bold tracking-tight md:text-5xl">{t.sectionServicesTitle}</h2>
              <p className="mt-4 text-lg text-muted-foreground">{t.sectionServicesDesc}</p>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {activeServices.map((service, index) => {
                const Icon = serviceIcons[index];
                return (
                  <Card key={service.title} data-reveal className="bg-card/95">
                    <CardHeader>
                      <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                        <Icon />
                      </div>
                      <CardTitle>{service.title}</CardTitle>
                      <CardDescription>{service.text}</CardDescription>
                    </CardHeader>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section id="process" className="relative py-20">
          <img src={textureLogoBg} alt="" aria-hidden className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.03]" />
          <div className="container relative">
            <div data-reveal className="max-w-3xl">
              <Badge className="w-fit">{t.sectionProcess}</Badge>
              <h2 className="mt-5 font-display text-4xl font-bold tracking-tight md:text-5xl">{t.sectionProcessTitle}</h2>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {activeProcess.map((step, index) => (
                <Card key={processIds[index]} data-reveal className="bg-card/95">
                  <CardContent className="p-7">
                    <p className="font-display text-6xl font-bold text-primary/35">{processIds[index]}</p>
                    <h3 className="mt-2 font-display text-2xl font-bold">{step.title}</h3>
                    <p className="mt-2 text-muted-foreground">{step.text}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="products" className="relative py-20">
          <img src={textureBunner} alt="" aria-hidden className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.035]" />
          <div className="container relative">
            <div data-reveal className="max-w-3xl">
              <Badge className="w-fit">{t.sectionProducts}</Badge>
              <h2 className="mt-5 font-display text-4xl font-bold tracking-tight md:text-5xl">{t.sectionProductsTitle}</h2>
              <p className="mt-4 text-lg text-muted-foreground">{t.sectionProductsDesc}</p>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {activeProducts.map((product, index) => (
                <Card key={product.title} data-reveal className="overflow-hidden bg-card/95">
                  <div className="h-64 overflow-hidden">
                    <img src={productImages[index]} alt={product.title} className="h-full w-full object-cover" />
                  </div>
                  <CardContent className="p-6">
                    <h3 className="font-display text-2xl font-bold">{product.title}</h3>
                    <p className="mt-2 text-muted-foreground">{product.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="relative overflow-hidden py-24">
          <img src={textureSecondary} alt="" aria-hidden className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.03]" />
          <div className="pointer-events-none absolute left-[6%] top-16 hidden h-24 w-24 rounded-full border border-primary/30 bg-[#6FD0D7]/20 md:block float-vector-one" />
          <svg aria-hidden className="pointer-events-none absolute right-[11%] top-20 hidden h-20 w-40 text-primary/40 lg:block float-vector-two" viewBox="0 0 220 100" fill="none">
            <path d="M8 68C44 10 78 10 110 48C142 86 176 84 212 30" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          </svg>

          <div className="container relative grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <Card data-reveal className="relative overflow-hidden border-[#d4e7e6] bg-[linear-gradient(150deg,rgba(255,255,255,0.98),rgba(240,248,247,0.92))] shadow-[0_24px_48px_-36px_rgba(15,108,115,0.6)]">
              <div className="pointer-events-none absolute -right-8 -top-12 h-44 w-44 rounded-full bg-[#6FD0D7]/28 blur-2xl float-vector-one" />
              <div className="pointer-events-none absolute -bottom-12 -left-8 h-40 w-40 rounded-full bg-[#B7F34A]/22 blur-2xl float-vector-three" />
              <CardHeader className="relative z-10 pb-4">
                <Badge className="w-fit border-primary/25 bg-primary/10 text-primary">{t.contactBadge}</Badge>
                <CardTitle className="text-4xl leading-[1.06] md:text-[2.65rem]">{t.contactTitle}</CardTitle>
                <CardDescription className="max-w-md text-base leading-relaxed text-foreground/72 md:text-lg">{t.contactDesc}</CardDescription>
              </CardHeader>
              <CardContent className="relative z-10 mt-1 space-y-4">
                <a href="tel:+200000000000" className="group flex items-center gap-3 rounded-2xl border border-[#d6e7e6] bg-white/88 p-4 text-base text-foreground/75 transition hover:border-primary/45 hover:shadow-sm">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary"><FiPhone /></span>
                  +20 XXX XXX XXXX
                </a>
                <a href="mailto:contact@yourcompany.com" className="group flex items-center gap-3 rounded-2xl border border-[#d6e7e6] bg-white/88 p-4 text-base text-foreground/75 transition hover:border-primary/45 hover:shadow-sm">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary"><FiMail /></span>
                  contact@yourcompany.com
                </a>
                <div className="flex items-center gap-3 rounded-2xl border border-[#d6e7e6] bg-white/88 p-4 text-base text-foreground/75">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary"><FiMapPin /></span>
                  {t.location}
                </div>
              </CardContent>
            </Card>

            <Card data-reveal className="relative overflow-hidden border-[#d4e7e6] bg-white/95 shadow-[0_24px_48px_-36px_rgba(15,108,115,0.6)]">
              <div className="pointer-events-none absolute right-5 top-4 h-20 w-20 rounded-full border border-primary/25 bg-primary/10 float-vector-two" />
              <CardHeader className="pb-3">
                <Badge className="w-fit border-primary/25 bg-primary/10 text-primary">{t.quickBadge}</Badge>
                <CardTitle className="text-3xl">{t.quickTitle}</CardTitle>
                <CardDescription className="text-base">{t.quickDesc}</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleWhatsAppSubmit} className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <Input placeholder={t.formName} value={contactForm.name} onChange={handleContactFieldChange("name")} required />
                    <Input type="email" placeholder={t.formEmail} value={contactForm.email} onChange={handleContactFieldChange("email")} required />
                  </div>
                  <Input placeholder={t.formCompany} value={contactForm.company} onChange={handleContactFieldChange("company")} />
                  <Textarea placeholder={t.formMessage} value={contactForm.message} onChange={handleContactFieldChange("message")} required />
                  <Button className="w-full bg-[linear-gradient(135deg,#0F6C73,#2FA3B0)] text-base font-bold hover:brightness-110" size="lg" type="submit">
                    {t.formSubmit}
                    <FiSend />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="py-20">
          <div className="container grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <div data-reveal>
              <Badge className="w-fit">{t.faqBadge}</Badge>
              <h2 className="mt-5 font-display text-4xl font-bold tracking-tight md:text-5xl">{t.faqTitle}</h2>
            </div>
            <div data-reveal>
              <Accordion type="single" collapsible className="space-y-3">
                {activeFaqs.map((item) => (
                  <AccordionItem key={item.q} value={item.q}>
                    <AccordionTrigger>{item.q}</AccordionTrigger>
                    <AccordionContent>{item.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-background py-8">
        <div className="container flex flex-col gap-4 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>{t.copyPrefix} {new Date().getFullYear()} {t.copySuffix}</p>
          <div className="flex items-center gap-5">
            <a href="#services" className="transition hover:text-foreground">{t.footerServices}</a>
            <a href="#products" className="transition hover:text-foreground">{t.footerProducts}</a>
            <a href="#contact" className="transition hover:text-foreground">{t.footerContact}</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
