"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  CircleHelp,
  Clock3,
  FileText,
  Headphones,
  LifeBuoy,
  Mail,
  MessageCircle,
  PlayCircle,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  UserRound,
  Wrench,
} from "lucide-react";
import { ActionButton, PageHeader, PanelCard, SearchControl, StatusPill } from "@/components/dashboard/dashboard-ui";
import { cn } from "@/lib/utils";

type SupportForm = {
  name: string;
  email: string;
  subject: string;
  category: string;
  message: string;
};

type Toast = {
  tone: "success" | "error";
  message: string;
} | null;

const defaultForm: SupportForm = {
  name: "",
  email: "",
  subject: "",
  category: "Account",
  message: "",
};

const categories = [
  { label: "Account", count: "18 articles", icon: UserRound, accent: "emerald" },
  { label: "Billing", count: "14 articles", icon: FileText, accent: "sky" },
  { label: "API & Integrations", count: "21 articles", icon: Wrench, accent: "violet" },
  { label: "Farm Operations", count: "26 articles", icon: Sparkles, accent: "amber" },
  { label: "Security", count: "11 articles", icon: ShieldCheck, accent: "emerald" },
  { label: "Troubleshooting", count: "19 articles", icon: LifeBuoy, accent: "rose" },
];

const knowledgeBase = [
  { title: "Configure your organization workspace", category: "Account", detail: "Set identity, workspace, users, roles, and regional defaults." },
  { title: "Understand invoices and billing cycles", category: "Billing", detail: "Review plan charges, invoice timing, renewals, and payment status." },
  { title: "Connect external weather and satellite APIs", category: "API & Integrations", detail: "Create API keys, manage labels, and sync external services." },
  { title: "Create livestock health monitoring workflows", category: "Farm Operations", detail: "Use alerts, dashboards, and predictive signals across herds." },
  { title: "Manage two-factor authentication", category: "Security", detail: "Strengthen login access with secure device and session policies." },
  { title: "Resolve dashboard sync delays", category: "Troubleshooting", detail: "Check service health, browser state, and data connector freshness." },
];

const faqs = [
  {
    question: "How do I invite new users to my workspace?",
    answer: "Open Settings, review profile and account controls, then add team members from the user management area when your plan includes available seats.",
  },
  {
    question: "Where can I download invoices?",
    answer: "Invoices are available from the Billing page. Each invoice row includes a download action for the selected billing period.",
  },
  {
    question: "Can I change plans without losing data?",
    answer: "Plan changes preserve workspace records, user history, farm data, alerts, and saved analytics configurations.",
  },
  {
    question: "How fast does support respond?",
    answer: "Priority plans receive the fastest routing. Standard tickets are triaged by category, impact, and account status.",
  },
];

const videoTutorials = [
  { title: "Dashboard command center tour", duration: "06:24", level: "Beginner" },
  { title: "Build an alert workflow", duration: "08:12", level: "Intermediate" },
  { title: "Analyze field and livestock trends", duration: "10:05", level: "Advanced" },
];

const recentArticles = [
  { title: "New billing exports for annual plans", date: "18 Jul 2026", category: "Billing" },
  { title: "Satellite layer troubleshooting checklist", date: "16 Jul 2026", category: "Troubleshooting" },
  { title: "API key label recommendations", date: "14 Jul 2026", category: "API & Integrations" },
  { title: "Workspace audit log overview", date: "10 Jul 2026", category: "Security" },
];

const popularGuides = [
  "Set up your first farm workspace",
  "Create automated disease alerts",
  "Manage subscription and invoices",
  "Connect weather intelligence feeds",
  "Prepare account security controls",
];

const documentation = [
  { title: "Platform Overview", detail: "Core dashboard, farms, livestock, alerts, analytics, and billing." },
  { title: "REST API Reference", detail: "Authentication, request limits, API keys, and response formats." },
  { title: "Admin Guide", detail: "Users, roles, workspace policy, account lifecycle, and audit history." },
];

const supportCategories = ["Account", "Billing", "API & Integrations", "Farm Operations", "Security", "Troubleshooting"];

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function HelpCenterWorkspace() {
  const [searchTerm, setSearchTerm] = useState("");
  const [openFaq, setOpenFaq] = useState(faqs[0].question);
  const [form, setForm] = useState<SupportForm>(defaultForm);
  const [errors, setErrors] = useState<Partial<Record<keyof SupportForm, string>>>({});
  const [toast, setToast] = useState<Toast>(null);

  useEffect(() => {
    if (!toast) return;
    const timeoutId = window.setTimeout(() => setToast(null), 3400);
    return () => window.clearTimeout(timeoutId);
  }, [toast]);

  const searchResults = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    if (!query) return knowledgeBase;

    return knowledgeBase.filter((item) =>
      [item.title, item.category, item.detail].some((value) => value.toLowerCase().includes(query)),
    );
  }, [searchTerm]);

  const updateForm = (field: keyof SupportForm, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const validateForm = () => {
    const nextErrors: Partial<Record<keyof SupportForm, string>> = {};
    if (!form.name.trim()) nextErrors.name = "Name is required.";
    if (!isValidEmail(form.email)) nextErrors.email = "Enter a valid email address.";
    if (!form.subject.trim()) nextErrors.subject = "Subject is required.";
    if (!form.category.trim()) nextErrors.category = "Category is required.";
    if (form.message.trim().length < 20) nextErrors.message = "Message must be at least 20 characters.";
    return nextErrors;
  };

  const submitTicket = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateForm();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setToast({ tone: "error", message: "Fix the highlighted support form fields." });
      return;
    }

    setForm(defaultForm);
    setToast({ tone: "success", message: "Support ticket submitted successfully." });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Support Command Center"
        title="Help Center"
        accent="emerald"
        description="Search knowledge base content, browse documentation, watch tutorials, review system status, and contact AgroNexis AI support."
        actions={
          <>
            <ActionButton type="button" icon={MessageCircle} onClick={() => setToast({ tone: "success", message: "Live chat placeholder opened." })}>
              Live Chat
            </ActionButton>
            <ActionButton form="support-form" type="submit" icon={Send} variant="primary" accent="emerald">
              Submit Ticket
            </ActionButton>
          </>
        }
      />

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={cn(
              "fixed right-4 top-20 z-[90] rounded-lg border px-4 py-3 text-sm font-semibold shadow-2xl backdrop-blur-xl",
              toast.tone === "success"
                ? "border-emerald-300/25 bg-emerald-400/15 text-emerald-50"
                : "border-rose-300/25 bg-rose-400/15 text-rose-50",
            )}
          >
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>

      <PanelCard className="overflow-hidden" bodyClassName="p-0">
        <div className="border-b border-white/10 bg-white/6 p-5">
          <SearchControl
            icon={Search}
            placeholder="Search knowledge base, documentation, billing, API, alerts..."
            value={searchTerm}
            onChange={setSearchTerm}
            className="h-14 border-emerald-300/20 bg-slate-950/70 text-slate-300"
          />
        </div>
        <div className="grid gap-3 p-5 md:grid-cols-2 xl:grid-cols-3">
          {searchResults.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: index * 0.03 }}
              className="rounded-lg border border-white/10 bg-white/6 p-4 transition hover:border-emerald-300/25 hover:bg-white/10"
            >
              <StatusPill className="bg-emerald-400/12 text-emerald-100">{item.category}</StatusPill>
              <h2 className="mt-4 text-base font-semibold text-white">{item.title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-400">{item.detail}</p>
            </motion.article>
          ))}
          {searchResults.length === 0 && (
            <div className="rounded-lg border border-white/10 bg-white/6 p-4 text-sm text-slate-400 md:col-span-2 xl:col-span-3">
              No matching help articles found.
            </div>
          )}
        </div>
      </PanelCard>

      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <PanelCard title="Categories" subtitle="Browse help content by support area.">
          <div className="grid gap-3 sm:grid-cols-2">
            {categories.map((category) => (
              <CategoryCard key={category.label} {...category} />
            ))}
          </div>
        </PanelCard>

        <PanelCard title="System Status" subtitle="Service availability and response posture.">
          <div className="space-y-3">
            <StatusRow icon={CheckCircle2} label="Platform API" value="Operational" tone="emerald" />
            <StatusRow icon={CheckCircle2} label="Dashboard" value="Operational" tone="emerald" />
            <StatusRow icon={Clock3} label="Satellite Sync" value="Monitoring" tone="amber" />
            <StatusRow icon={CheckCircle2} label="Support Desk" value="Online" tone="sky" />
          </div>
          <div className="mt-4 rounded-lg border border-white/10 bg-white/6 p-4">
            <p className="text-xs font-semibold uppercase text-slate-500">Current response target</p>
            <p className="mt-1 text-lg font-semibold text-white">Under 2 hours</p>
            <p className="mt-1 text-sm text-slate-400">Priority routing active for Enterprise Growth accounts.</p>
          </div>
        </PanelCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <PanelCard title="FAQs" subtitle="Answers to common account and platform questions." className="xl:col-span-2">
          <div className="space-y-3">
            {faqs.map((faq) => {
              const isOpen = openFaq === faq.question;
              return (
                <button
                  key={faq.question}
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? "" : faq.question)}
                  className="w-full rounded-lg border border-white/10 bg-white/6 p-4 text-left transition hover:bg-white/10"
                >
                  <span className="flex items-center justify-between gap-4">
                    <span className="text-sm font-semibold text-white">{faq.question}</span>
                    <ChevronDown className={cn("h-4 w-4 shrink-0 text-emerald-300 transition", isOpen && "rotate-180")} />
                  </span>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.span
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="block overflow-hidden"
                      >
                        <span className="mt-3 block text-sm leading-6 text-slate-400">{faq.answer}</span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              );
            })}
          </div>
        </PanelCard>

        <PanelCard title="Live Chat" subtitle="Support availability placeholder.">
          <div className="rounded-lg border border-emerald-300/20 bg-emerald-400/10 p-4">
            <span className="grid h-12 w-12 place-items-center rounded-lg bg-emerald-400/14 text-emerald-200">
              <MessageCircle className="h-6 w-6" />
            </span>
            <h2 className="mt-4 text-lg font-semibold text-white">Chat queue ready</h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">Connect with a support specialist from the in-app chat channel.</p>
            <ActionButton type="button" icon={MessageCircle} variant="primary" accent="emerald" className="mt-5 w-full" onClick={() => setToast({ tone: "success", message: "Live chat placeholder opened." })}>
              Start Live Chat
            </ActionButton>
          </div>
          <div className="mt-4 rounded-lg border border-white/10 bg-white/6 p-4">
            <p className="text-xs font-semibold uppercase text-slate-500">Contact Support</p>
            <p className="mt-2 text-sm font-semibold text-white">support@agronexis.ai</p>
            <p className="mt-1 text-sm text-slate-400">Ticket desk, product questions, and billing assistance.</p>
          </div>
        </PanelCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <PanelCard title="Video Tutorials" subtitle="Guided product walkthroughs.">
          <div className="space-y-3">
            {videoTutorials.map((video) => (
              <article key={video.title} className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/6 p-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-sky-400/12 text-sky-200">
                  <PlayCircle className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-semibold text-white">{video.title}</h3>
                  <p className="mt-1 text-xs text-slate-500">{video.duration} · {video.level}</p>
                </div>
              </article>
            ))}
          </div>
        </PanelCard>

        <PanelCard title="Documentation" subtitle="Product and developer reference.">
          <div className="grid gap-3 md:grid-cols-3">
            {documentation.map((doc) => (
              <article key={doc.title} className="rounded-lg border border-white/10 bg-white/6 p-4">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-violet-400/12 text-violet-200">
                  <BookOpen className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-sm font-semibold text-white">{doc.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{doc.detail}</p>
              </article>
            ))}
          </div>
        </PanelCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <PanelCard title="Recent Articles" subtitle="Newest help center updates.">
          <div className="space-y-3">
            {recentArticles.map((article) => (
              <ArticleRow key={article.title} {...article} />
            ))}
          </div>
        </PanelCard>

        <PanelCard title="Popular Guides" subtitle="Frequently used operational guides.">
          <div className="grid gap-3 sm:grid-cols-2">
            {popularGuides.map((guide, index) => (
              <div key={guide} className="rounded-lg border border-white/10 bg-white/6 p-4">
                <p className="text-xs font-semibold uppercase text-emerald-300">Guide {index + 1}</p>
                <h3 className="mt-2 text-sm font-semibold text-white">{guide}</h3>
              </div>
            ))}
          </div>
        </PanelCard>
      </div>

      <PanelCard title="Support Form" subtitle="Submit a support ticket with validation.">
        <form id="support-form" onSubmit={submitTicket} className="space-y-5" noValidate>
          <div className="grid gap-4 md:grid-cols-2">
            <FormField icon={UserRound} label="Name" value={form.name} error={errors.name} onChange={(value) => updateForm("name", value)} />
            <FormField icon={Mail} label="Email" type="email" value={form.email} error={errors.email} onChange={(value) => updateForm("email", value)} />
            <FormField icon={CircleHelp} label="Subject" value={form.subject} error={errors.subject} onChange={(value) => updateForm("subject", value)} />
            <SelectField value={form.category} error={errors.category} onChange={(value) => updateForm("category", value)} />
          </div>
          <MessageField value={form.message} error={errors.message} onChange={(value) => updateForm("message", value)} />
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
            <ActionButton type="button" icon={Headphones} onClick={() => setToast({ tone: "success", message: "Contact support channel selected." })}>
              Contact Support
            </ActionButton>
            <ActionButton type="submit" icon={Send} variant="primary" accent="emerald">
              Submit Ticket
            </ActionButton>
          </div>
        </form>
      </PanelCard>
    </div>
  );
}

function CategoryCard({
  label,
  count,
  icon: Icon,
  accent,
}: {
  label: string;
  count: string;
  icon: LucideIcon;
  accent: string;
}) {
  return (
    <article className="rounded-lg border border-white/10 bg-white/6 p-4 transition hover:border-emerald-300/25 hover:bg-white/10">
      <span
        className={cn(
          "grid h-11 w-11 place-items-center rounded-lg",
          accent === "emerald" && "bg-emerald-400/12 text-emerald-200",
          accent === "sky" && "bg-sky-400/12 text-sky-200",
          accent === "violet" && "bg-violet-400/12 text-violet-200",
          accent === "amber" && "bg-amber-400/12 text-amber-200",
          accent === "rose" && "bg-rose-400/12 text-rose-200",
        )}
      >
        <Icon className="h-5 w-5" />
      </span>
      <h3 className="mt-4 text-base font-semibold text-white">{label}</h3>
      <p className="mt-1 text-sm text-slate-400">{count}</p>
    </article>
  );
}

function StatusRow({ icon: Icon, label, value, tone }: { icon: LucideIcon; label: string; value: string; tone: string }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-white/6 p-3">
      <div className="flex min-w-0 items-center gap-3">
        <span
          className={cn(
            "grid h-10 w-10 shrink-0 place-items-center rounded-lg",
            tone === "emerald" && "bg-emerald-400/12 text-emerald-200",
            tone === "sky" && "bg-sky-400/12 text-sky-200",
            tone === "amber" && "bg-amber-400/12 text-amber-200",
          )}
        >
          <Icon className="h-5 w-5" />
        </span>
        <span className="truncate text-sm font-semibold text-white">{label}</span>
      </div>
      <span className="shrink-0 text-sm text-slate-400">{value}</span>
    </div>
  );
}

function ArticleRow({ title, date, category }: { title: string; date: string; category: string }) {
  return (
    <article className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/6 p-3">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-emerald-400/12 text-emerald-200">
        <FileText className="h-5 w-5" />
      </span>
      <div className="min-w-0 flex-1">
        <h3 className="truncate text-sm font-semibold text-white">{title}</h3>
        <p className="mt-1 text-xs text-slate-500">{date} · {category}</p>
      </div>
    </article>
  );
}

function FormField({
  icon: Icon,
  label,
  value,
  error,
  onChange,
  type = "text",
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  type?: string;
}) {
  const inputId = label.toLowerCase().replaceAll(" ", "-");

  return (
    <label htmlFor={inputId} className="block">
      <span className="text-sm font-medium text-slate-200">{label}</span>
      <div
        className={cn(
          "mt-2 flex h-11 items-center gap-3 rounded-lg border bg-white/8 px-3 text-slate-400 transition focus-within:border-emerald-300/60 focus-within:bg-white/10",
          error ? "border-rose-400/70" : "border-white/10",
        )}
      >
        <Icon className="h-4 w-4 text-emerald-300" />
        <input
          id={inputId}
          type={type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
        />
      </div>
      {error && <p className="mt-1.5 text-xs font-medium text-rose-200">{error}</p>}
    </label>
  );
}

function SelectField({ value, error, onChange }: { value: string; error?: string; onChange: (value: string) => void }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-slate-200">Category</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={cn(
          "mt-2 h-11 w-full rounded-lg border bg-white/8 px-3 text-sm font-medium text-white outline-none transition focus:border-emerald-300/60 focus:bg-white/10 [&_option]:bg-slate-950",
          error ? "border-rose-400/70" : "border-white/10",
        )}
      >
        {supportCategories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
      {error && <p className="mt-1.5 text-xs font-medium text-rose-200">{error}</p>}
    </label>
  );
}

function MessageField({ value, error, onChange }: { value: string; error?: string; onChange: (value: string) => void }) {
  return (
    <label htmlFor="support-message" className="block">
      <span className="text-sm font-medium text-slate-200">Message</span>
      <textarea
        id="support-message"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={cn(
          "mt-2 min-h-36 w-full resize-none rounded-lg border bg-white/8 px-3 py-3 text-sm leading-6 text-white outline-none transition placeholder:text-slate-500 focus:border-emerald-300/60 focus:bg-white/10",
          error ? "border-rose-400/70" : "border-white/10",
        )}
      />
      {error && <p className="mt-1.5 text-xs font-medium text-rose-200">{error}</p>}
    </label>
  );
}
