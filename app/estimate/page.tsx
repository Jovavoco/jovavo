"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft, ArrowRight, ArrowUpRight, Check, CheckCircle2, RotateCcw,
  Globe2, LayoutTemplate, MonitorSmartphone, ShoppingBag, CalendarDays,
  MessageSquare, FileText, Layers, HelpCircle, TrendingUp, PenLine,
  LockKeyhole, CircleCheck, MousePointer2, Images, Copy,
  type LucideIcon,
} from "lucide-react";

type Option = { value: string; label: string; detail?: string };
type Question = { title: string; description?: string; options: Option[] };
type Answers = string[];

const questions: Question[] = [
  {
    title: "Do you already have a website?",
    options: [
      { value: "new", label: "No, I'm starting from scratch" },
      { value: "existing", label: "Yes, but I want to improve or replace it" },
      { value: "unsure", label: "I have a domain or an unfinished website" },
    ],
  },
  {
    title: "What is your main goal?",
    description: "Choose what matters most to your business.",
    options: [
      { value: "presence", label: "Help people find and learn about my business" },
      { value: "leads", label: "Get more customers and inquiries" },
      { value: "booking", label: "Get more appointments or bookings" },
      { value: "store", label: "Sell products online" },
      { value: "portfolio", label: "Showcase my work or portfolio" },
      { value: "unsure", label: "I'm not sure yet" },
    ],
  },
  {
    title: "How much do you want to share about your business?",
    options: [
      { value: "small", label: "Just the basics", detail: "Who I am, what I do, and how to contact me." },
      { value: "medium", label: "A few different services or offerings", detail: "I want room to explain each offering and show examples." },
      { value: "large", label: "A lot of information", detail: "Many services, locations, or a substantial amount of content." },
      { value: "unsure", label: "I'm not sure — recommend something for me" },
    ],
  },
  {
    title: "What should customers be able to do on your website?",
    options: [
      { value: "contact", label: "Contact me by phone, email, or a simple form" },
      { value: "appointments", label: "Let customers book online using a scheduling service" },
      { value: "advanced", label: "Fill out a detailed application or inquiry form" },
      { value: "custom", label: "Log in, manage an account, or use a custom tool" },
      { value: "unsure", label: "I'm not sure yet" },
    ],
  },
  {
    title: "Do you already have your website content?",
    description: "This includes written descriptions, images, and business information.",
    options: [
      { value: "ready", label: "Yes, I have my content ready" },
      { value: "partial", label: "I have some content, but need guidance" },
      { value: "writing", label: "I'd like help writing the website content" },
      { value: "unsure", label: "I'm not sure what I need yet" },
    ],
  },
];

const catalogQuestion: Question = {
  title: "Approximately how many products will you sell?",
  options: [
    { value: "small", label: "1–20 products" },
    { value: "medium", label: "21–50 products" },
    { value: "large", label: "51–100 products" },
    { value: "custom", label: "More than 100 products" },
    { value: "unsure", label: "I'm not sure yet" },
  ],
};

// Review these example rates before publishing. Keep them aligned with your homepage.
const PRICE = { starter: 499, business: 999, extended: 1499, store: 1499, advancedForm: 125, additionalPagesMedium: 250, additionalPagesLarge: 500, catalogMedium: 250, catalogLarge: 500 };

const currency = (value: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);

function getRecommendation(answers: Answers) {
  const [existing, goal, content, feature, writing] = answers;
  const isStore = goal === "store";
  const size = content === "unsure" ? (["leads", "booking", "portfolio"].includes(goal) ? "medium" : "small") : content;
  const packageName = isStore ? "E-commerce Website" : size === "large" ? "Extended Business Website" : size === "medium" ? "Business Website" : "Starter Website";
  const scope = size === "large" ? "8–12 standard pages" : size === "medium" ? "4–7 standard pages" : "1–3 standard pages";
  const base = isStore ? PRICE.store : size === "large" ? PRICE.extended : size === "medium" ? PRICE.business : PRICE.starter;
  const items = [{ label: packageName, amount: base }];
  const review: string[] = [];
  const features = ["Custom website design", "Mobile-responsive layout", scope, "Basic SEO setup", "Basic content writing and editing", "Social links and map embed if needed", "Development and launch", isStore || size !== "small" ? "2 consolidated revision rounds" : "1 consolidated revision round"];
  if (existing !== "new") review.push("Existing website or domain setup");
  if (content === "unsure" || content === "large") review.push("Exact number of pages");
  if (goal === "unsure") review.push("Your main website goal");

  if (isStore) {
    features.push("Product catalog, shopping cart and checkout", "Basic payment and shipping configuration");
    if (feature === "small" || feature === "unsure") features.push("Up to 20 products");
    if (size === "medium") items.push({ label: "Additional standard pages", amount: PRICE.additionalPagesMedium });
    if (size === "large") items.push({ label: "Additional standard pages", amount: PRICE.additionalPagesLarge });
    if (feature === "medium") items.push({ label: "Catalog setup (21–50 products)", amount: PRICE.catalogMedium });
    if (feature === "large" || feature === "custom") items.push({ label: feature === "custom" ? "Large catalog starting allowance" : "Catalog setup (51–100 products)", amount: PRICE.catalogLarge });
    if (feature === "unsure" || feature === "custom") review.push("Product catalog size");
  } else {
    features.push("Standard contact form and clear calls to action");
    if (feature === "appointments") {
      features.push("Basic scheduling service link or embed — included");
    }
    if (feature === "advanced") {
      items.push({ label: "Advanced inquiry form (starting allowance)", amount: PRICE.advancedForm });
      review.push("Exact advanced form requirements");
      features.push("Advanced inquiry form");
    }
    if (feature === "custom") review.push("Custom functionality — separately quoted");
    if (feature === "unsure") review.push("Additional functionality");
    if (goal === "booking" && feature !== "appointments") review.push("How customers will schedule appointments");
  }
  if (writing !== "ready") review.push("Business information and content requirements");

  return {
    packageName,
    scope,
    features,
    review,
    items,
    total: items.reduce((sum, item) => sum + item.amount, 0),
    project: isStore ? "website" : existing === "existing" ? "redesign" : "website",
  };
}

const primary = "group inline-flex min-h-[48px] items-center justify-center gap-3 rounded-full bg-[#225d52] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#194b42] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17191d] disabled:cursor-not-allowed disabled:opacity-35";
const secondary = "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#dedfdf] bg-white px-5 py-3 text-sm font-semibold text-[#17191d] transition hover:bg-[#f4f4f2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17191d] disabled:cursor-not-allowed disabled:opacity-35";

// Same soft sky, mint and lavender palette used on the pricing page.
const tones = [
  {
    text: "text-[#315772]",
    icon: "border-[#c5dce9] bg-[#e2f0fa] text-[#315772]",
    solid: "border-[#315772] bg-[#315772] text-white",
    selected: "border-[#315772] bg-[#f0f7fc] ring-1 ring-[#315772]/10",
    hover: "hover:border-[#a7c8df] hover:bg-[#f5faff]",
    panel: "bg-gradient-to-br from-[#e2f0fa] via-[#f2f8fc] to-white",
    border: "border-[#c9dce9]",
    progress: "bg-[#527e9c]",
  },
  {
    text: "text-[#225d52]",
    icon: "border-[#b4d8cc] bg-[#cfece3] text-[#225d52]",
    solid: "border-[#225d52] bg-[#225d52] text-white",
    selected: "border-[#225d52] bg-[#eff9f5] ring-1 ring-[#225d52]/10",
    hover: "hover:border-[#9fcdbf] hover:bg-[#f3fbf7]",
    panel: "bg-gradient-to-br from-[#cfece3] via-[#ebf7f1] to-white",
    border: "border-[#a8d0c4]",
    progress: "bg-[#428d7a]",
  },
  {
    text: "text-[#65517b]",
    icon: "border-[#d9cce9] bg-[#ece2f6] text-[#65517b]",
    solid: "border-[#65517b] bg-[#65517b] text-white",
    selected: "border-[#65517b] bg-[#f7f2fc] ring-1 ring-[#65517b]/10",
    hover: "hover:border-[#c8b6e0] hover:bg-[#faf7fd]",
    panel: "bg-gradient-to-br from-[#ece2f6] via-[#f7f3fb] to-white",
    border: "border-[#d9cfe8]",
    progress: "bg-[#8971a4]",
  },
];

const stages = ["Your business", "Your goals", "Website content", "Website features", "Content readiness"];
const optionIcons: Record<string, LucideIcon> = {
  new: Globe2, existing: MonitorSmartphone, unsure: HelpCircle,
  presence: Globe2, leads: TrendingUp, booking: CalendarDays, store: ShoppingBag,
  portfolio: Images, small: LayoutTemplate, medium: Layers, large: Layers,
  contact: MessageSquare, appointments: CalendarDays, advanced: FileText,
  custom: LockKeyhole, ready: CircleCheck, partial: FileText, writing: PenLine,
};

export default function WebsiteQuiz() {
  const [answers, setAnswers] = useState<Answers>(Array(questions.length).fill(""));
  const [step, setStep] = useState(0);
  const [copyStatus, setCopyStatus] = useState("");
  const questionRef = useRef<HTMLDivElement>(null);
  const previousStep = useRef(step);

  useEffect(() => {
    if (previousStep.current === step) return;
    previousStep.current = step;
    questionRef.current?.focus({ preventScroll: true });
    if (questionRef.current) {
      const top = questionRef.current.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: Math.max(0, top), behavior: "auto" });
    }
  }, [step]);
  const isFinished = step === questions.length;
  const activeQuestion = step === 3 && answers[1] === "store" ? catalogQuestion : questions[step];
  const recommendation = getRecommendation(answers);
  const resultTone = tones[recommendation.packageName === "E-commerce Website" ? 2 : recommendation.packageName === "Starter Website" ? 0 : 1];

  function choose(value: string) {
    setAnswers((previous) => {
      const next = [...previous];
      // Reset the conditional answer if the user's goal changes.
      if (step === 1 && previous[1] !== value) next[3] = "";
      next[step] = value;
      return next;
    });
  }

  function advance() {
    if (answers[step]) { setCopyStatus(""); setStep((current) => Math.min(current + 1, questions.length)); }
  }

  function restart() {
    setAnswers(Array(questions.length).fill(""));
    setStep(0);
    setCopyStatus("");
  }

  const summary = [
    "JOVAVO — preliminary website recommendation",
    ...questions.map((question, index) => {
      const actual = index === 3 && answers[1] === "store" ? catalogQuestion : question;
      return actual.title + " " + (actual.options.find((o) => o.value === answers[index])?.label ?? "");
    }),
    "Recommended package: " + recommendation.packageName,
    ...recommendation.items.map((item) => item.label + ": " + currency(item.amount)),
    "Starting build estimate: " + currency(recommendation.total),
    ...(recommendation.review.length ? ["To confirm: " + recommendation.review.join(", ")] : []),
    "Basic content writing and editing based on provided business information is included. Extensive writing or specialized research may require a separate quote. Preliminary estimate; hosting, domains, paid services, applicable taxes and ongoing support are separate.",
  ].join("\n");

  async function copySummary() {
    try {
      await navigator.clipboard.writeText(summary);
      setCopyStatus("Copied. You can paste this into your quote request.");
    } catch {
      setCopyStatus("Copy is unavailable here. Select the summary below to copy it manually.");
    }
  }

  return (
    <main className="relative isolate min-h-screen overflow-clip bg-[#fcfdfd] px-4 pb-20 pt-28 font-sans text-[#17191d] sm:px-8 lg:px-12 lg:pt-36">
      {/* Soft multi-tone technology background, using CSS only. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[720px] [background:radial-gradient(ellipse_at_8%_0%,#e1effa_0%,transparent_53%),radial-gradient(ellipse_at_98%_12%,#e9e0f6_0%,transparent_47%),linear-gradient(180deg,#eff9f5,transparent_95%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[640px] opacity-70 [background-image:linear-gradient(to_right,#17191d08_1px,transparent_1px),linear-gradient(to_bottom,#17191d08_1px,transparent_1px)] [background-size:42px_42px] [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-48 top-48 -z-10 size-[420px] rounded-full bg-[#cfece3]/40 blur-[110px]" />
      <div className="mx-auto max-w-[1220px]">
        <Link href="/pricing" className="group mb-8 inline-flex items-center gap-2 text-sm font-medium text-[#62666d] transition hover:text-[#17191d] lg:mb-11">
          <ArrowLeft size={15} className="transition group-hover:-translate-x-0.5" /> Back to pricing
        </Link>

        {!isFinished && activeQuestion ? (
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.55fr)] lg:gap-12 xl:gap-20">
            {/* Intro and step navigation */}
            <aside className="lg:sticky lg:top-[112px]">
              <div className="mb-5 flex w-fit items-center gap-2 rounded-full border border-[#c9dce9] bg-white/75 px-3 py-1.5 text-xs font-medium text-[#315772]">
                <MousePointer2 size={13} /> Website estimate
              </div>
              <h1 className="max-w-[440px] text-[2.5rem] font-semibold leading-[1.04] tracking-[-0.065em] sm:text-[3.5rem] lg:text-[3.6rem] xl:text-[4rem]">
                Let’s find the right website for <span className="bg-gradient-to-r from-[#315772] via-[#225d52] to-[#65517b] bg-clip-text text-transparent">you.</span>
              </h1>
              <p className="mt-5 max-w-[370px] text-base leading-relaxed text-[#62666d] sm:text-lg">
                Answer a few simple questions and we’ll recommend what your business needs, along with your personalized price estimate.
              </p>

              <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium text-[#53575d]">
                <span className="inline-flex items-center gap-1.5"><CheckCircle2 size={15} className="text-[#225d52]" /> Free estimate</span>
                <span className="inline-flex items-center gap-1.5"><CheckCircle2 size={15} className="text-[#315772]" /> No email required</span>
                <span className="inline-flex items-center gap-1.5"><CheckCircle2 size={15} className="text-[#65517b]" /> No commitment</span>
              </div>

              <nav aria-label="Questionnaire steps" className="mt-10 hidden border-t border-[#e0e1df] pt-6 lg:block">
                {stages.map((stage, index) => (
                  <div key={stage} className="relative flex items-center gap-3 pb-5 last:pb-0">
                    {index < stages.length - 1 && <div aria-hidden="true" className="absolute left-[15px] top-8 h-5 w-px bg-[#dfe1df]" />}
                    <span className={`relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full border text-xs font-semibold ${index <= step ? tones[index % tones.length].solid : "border-[#dae3e9] bg-white/70 text-[#757e88]"}`}>
                      {index < step ? <Check size={14} /> : String(index + 1).padStart(2, "0")}
                    </span>
                    {index < step ? (
                      <button type="button" onClick={() => setStep(index)} className="text-sm text-[#53575d] underline-offset-4 hover:underline">{stage}</button>
                    ) : (
                      <span aria-current={index === step ? "step" : undefined} className={`text-sm ${index === step ? "font-semibold text-[#17191d]" : "text-[#82868b]"}`}>{stage}</span>
                    )}
                  </div>
                ))}
              </nav>
            </aside>

            {/* Questionnaire card */}
            <div ref={questionRef} tabIndex={-1} role="region" className="min-w-0 rounded-[28px] border border-[#e3e4e4] bg-white shadow-[0_18px_60px_rgba(17,24,39,0.065)] outline-none sm:rounded-[32px]" aria-label="Website questionnaire">
              <div className="rounded-t-[28px] border-b border-[#e2e9ed] bg-gradient-to-r from-[#edf6fc] via-[#eef9f5] to-[#f5effb] px-5 py-5 sm:rounded-t-[32px] sm:px-8 sm:py-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold text-[#62666d]">Question {step + 1} of {questions.length}</span>
                  <span className="rounded-md border border-white bg-white/70 px-2 py-1 text-xs font-semibold tabular-nums text-[#225d52]">{Math.round((step + 1) / questions.length * 100)}%</span>
                </div>
                <div className="mt-4 grid grid-cols-5 gap-1.5" role="progressbar" aria-label="Questionnaire progress" aria-valuemin={0} aria-valuemax={questions.length} aria-valuenow={step + 1}>
                  {stages.map((stage, index) => <div key={stage} className={`h-1.5 rounded-full transition-colors duration-300 ${index <= step ? tones[index % tones.length].progress : "bg-white/80"}`} />)}
                </div>
              </div>

              <div className="p-5 sm:p-8 xl:p-10">
                <form onSubmit={(event) => { event.preventDefault(); advance(); }}>
                  <fieldset key={step}>
                    <legend className="text-[1.65rem] font-semibold leading-[1.14] tracking-[-0.04em] sm:text-[2rem]">{activeQuestion.title}</legend>
                    {activeQuestion.description && <p className="mt-2 text-sm leading-relaxed text-[#62666d]">{activeQuestion.description}</p>}
                    <div className={`mt-6 grid gap-3 ${activeQuestion.options.length >= 4 ? "sm:grid-cols-2" : ""}`}>
                      {activeQuestion.options.map((option, index) => {
                        const Icon = optionIcons[option.value] ?? HelpCircle;
                        const selected = answers[step] === option.value;
                        const tone = tones[index % tones.length];
                        return (
                          <label key={option.value} className={`group relative flex cursor-pointer items-start gap-3 rounded-[18px] border p-4 transition-all duration-200 focus-within:ring-2 focus-within:ring-[#17191d]/35 focus-within:ring-offset-2 sm:p-4 ${selected ? tone.selected : "border-[#e1e7eb] bg-white " + tone.hover}`}>
                            <input type="radio" name={"question-" + step} value={option.value} checked={selected} onChange={() => choose(option.value)} className="sr-only" />
                            <span className={`flex size-10 shrink-0 items-center justify-center rounded-[12px] border transition-colors ${selected ? tone.solid : tone.icon}`}>
                              <Icon size={19} strokeWidth={1.6} aria-hidden="true" />
                            </span>
                            <span className="min-w-0 flex-1 pt-1">
                              <span className="block text-sm font-semibold leading-snug text-[#17191d]">{option.label}</span>
                              {option.detail && <span className="mt-1.5 block text-xs leading-relaxed text-[#62666d]">{option.detail}</span>}
                            </span>
                            <span aria-hidden="true" className={`mt-0.5 flex size-[17px] shrink-0 items-center justify-center rounded-full border ${selected ? tone.solid : "border-[#cbd6dd] bg-white"}`}>
                              {selected && <Check size={11} strokeWidth={2.5} />}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#eeefee] pt-6">
                    <button type="button" onClick={() => setStep((current) => Math.max(0, current - 1))} disabled={step === 0} className={secondary}><ArrowLeft size={15} /> Back</button>
                    <button type="submit" disabled={!answers[step]} className={primary}>{step === questions.length - 1 ? "See my recommendation" : "Continue"} <ArrowRight size={16} className="transition group-hover:translate-x-0.5" /></button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        ) : (
          <div ref={questionRef} tabIndex={-1} className="outline-none">
            <header className="mb-8 max-w-[720px] lg:mb-12">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#b4d8cc] bg-[#eef8f4] px-3 py-1.5 text-xs font-semibold text-[#225d52]"><CheckCircle2 size={15} /> Your personalized recommendation</div>
              <h1 className="text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.06em] sm:text-[3.7rem]">Your website, <span className="bg-gradient-to-r from-[#315772] via-[#225d52] to-[#65517b] bg-clip-text text-transparent">made simple.</span></h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#62666d] sm:text-lg">Based on your answers, here’s what we recommend for your business.</p>
            </header>

            <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.85fr)] lg:gap-8">
              {/* Package details */}
              <section className="order-2 min-w-0 rounded-[28px] border border-[#e3e4e4] bg-white p-5 shadow-[0_10px_40px_rgba(17,24,39,0.04)] sm:p-8 lg:order-1 lg:p-9">
                <div className="flex items-start gap-4">
                  <span className={`flex size-14 shrink-0 items-center justify-center rounded-2xl border ${resultTone.icon}`}><LayoutTemplate size={26} strokeWidth={1.4} /></span>
                  <div>
                    <p className="mb-1 text-xs font-semibold text-[#62666d]">Recommended package</p>
                    <h2 className="text-2xl font-semibold tracking-[-0.04em] sm:text-3xl">{recommendation.packageName}</h2>
                  </div>
                </div>
                <h3 className="mt-8 text-lg font-semibold tracking-tight">What’s included</h3>
                <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                  {recommendation.features.map((feature) => <li key={feature} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#53575d]"><span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#e1f2ea] text-[#225d52]"><Check size={13} strokeWidth={2} /></span>{feature}</li>)}
                </ul>

                {recommendation.review.length > 0 && (
                  <div className="mt-7 rounded-2xl border border-[#d9cfe8] bg-[#f7f3fb] p-4 sm:p-5">
                    <p className="text-sm font-semibold">Things we’ll confirm together</p>
                    <ul className="mt-2 list-inside list-disc space-y-1.5 text-sm leading-relaxed text-[#62666d]">{recommendation.review.map((item) => <li key={item}>{item}</li>)}</ul>
                  </div>
                )}
                <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-[#eeefee] pt-6">
                  <button type="button" className={secondary} onClick={() => setStep(questions.length - 1)}><ArrowLeft size={15} /> Edit answers</button>
                  <button type="button" className="inline-flex min-h-[48px] items-center gap-2 px-2 text-sm font-semibold text-[#62666d] hover:text-[#17191d]" onClick={restart}><RotateCcw size={15} /> Start over</button>
                </div>
              </section>

              {/* Transparent price breakdown and quote actions */}
              <aside className="order-1 min-w-0 overflow-hidden rounded-[28px] border border-[#e3e4e4] bg-white shadow-[0_12px_40px_rgba(17,24,39,0.07)] lg:order-2 lg:sticky lg:top-[112px]">
                <div className={`relative isolate overflow-hidden border-b p-6 text-[#17191d] sm:p-8 ${resultTone.panel} ${resultTone.border}`}>
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-30 [background-image:linear-gradient(to_right,#31577216_1px,transparent_1px),linear-gradient(to_bottom,#31577216_1px,transparent_1px)] [background-size:32px_32px] [mask-image:linear-gradient(135deg,transparent,black)]" />
                  <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-20 -z-10 size-56 rounded-full bg-white/55 blur-[55px]" />
                  <p className="text-sm font-medium text-[#515a65]">Estimated starting price</p>
                  <p className={`mt-3 break-words text-[3.4rem] font-semibold leading-none tracking-[-0.06em] sm:text-[4rem] ${resultTone.text}`}>{currency(recommendation.total)}{recommendation.review.length ? "+" : ""}</p>
                  <p className="mt-3 text-sm text-[#515a65]">One-time website build fee</p>
                  <p className="mt-3 text-xs leading-relaxed text-[#596271]">Basic integrations included. Third-party subscriptions are separate.</p>
                </div>
                <div className="p-5 sm:p-8">
                  <h3 className="text-base font-semibold">Price breakdown</h3>
                  <dl className="mt-3 divide-y divide-[#eeefee] border-y border-[#eeefee]">
                    {recommendation.items.map((item) => <div key={item.label} className="flex justify-between gap-3 py-3.5 text-sm"><dt className="text-[#62666d]">{item.label}</dt><dd className="shrink-0 font-semibold tabular-nums">{currency(item.amount)}</dd></div>)}
                  </dl>
                  <div className="mt-4 flex items-center justify-between gap-3 text-sm font-semibold"><span>Estimated total</span><span className="text-lg tabular-nums">{currency(recommendation.total)}{recommendation.review.length ? "+" : ""}</span></div>
                  <Link href={"/contact?project=" + recommendation.project} className={primary + " mt-6 w-full"}>Request a final quote <ArrowUpRight size={16} /></Link>
                  <button type="button" onClick={copySummary} className={secondary + " mt-3 w-full"}><Copy size={15} /> Copy my results</button>
                  <p role="status" className="mt-2 text-xs text-[#62666d]">{copyStatus}</p>
                  <details className="mt-4 text-sm">
                    <summary className="cursor-pointer font-medium text-[#62666d]">View full project summary</summary>
                    <textarea readOnly value={summary} aria-label="Full project summary" rows={9} className="mt-3 w-full rounded-xl border border-[#e3e4e4] bg-[#fafafa] p-3 text-xs leading-relaxed" onFocus={(e) => e.currentTarget.select()} />
                  </details>
                  <p className="mt-5 border-t border-[#eeefee] pt-4 text-xs leading-relaxed text-[#62666d]">Preliminary estimate, not a binding quote. Hosting, domains, paid integrations, applicable taxes and ongoing services are separate. Basic content assistance based on your business information is included. Extensive content creation or specialized research is quoted separately. Basic integrations use supported third-party tools; custom systems are quoted separately. The final price depends on the confirmed scope.</p>
                </div>
              </aside>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
