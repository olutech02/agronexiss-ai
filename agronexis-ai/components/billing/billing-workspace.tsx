"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import {
  AlertTriangle,
  ArrowDownCircle,
  ArrowUpCircle,
  CalendarDays,
  CheckCircle2,
  CreditCard,
  Download,
  FileText,
  ReceiptText,
  Sparkles,
  Trash2,
} from "lucide-react";
import { AnalyticsBarChart, AnalyticsLineChart } from "@/components/analytics/analytics-charts";
import { ActionButton, PageHeader, PanelCard, ProgressBar, StatusPill } from "@/components/dashboard/dashboard-ui";
import { cn } from "@/lib/utils";

type Toast = {
  tone: "success" | "error";
  message: string;
} | null;

const billingSummary = [
  {
    label: "Current Plan",
    value: "Enterprise Growth",
    helper: "Advanced AI operations, automation, and priority support",
    icon: Sparkles,
    accent: "emerald",
  },
  {
    label: "Monthly Cost",
    value: "$499",
    helper: "Billed annually with 42 active seats included",
    icon: ReceiptText,
    accent: "sky",
  },
  {
    label: "Renewal Date",
    value: "18 Aug 2026",
    helper: "Next billing cycle renews automatically",
    icon: CalendarDays,
    accent: "violet",
  },
  {
    label: "Payment Method",
    value: "Visa ending 4242",
    helper: "Expires 09/2028, primary payment method",
    icon: CreditCard,
    accent: "amber",
  },
];

const invoices = [
  { id: "INV-2026-007", date: "18 Jul 2026", period: "Jul 2026", amount: "$499.00", status: "Paid" },
  { id: "INV-2026-006", date: "18 Jun 2026", period: "Jun 2026", amount: "$499.00", status: "Paid" },
  { id: "INV-2026-005", date: "18 May 2026", period: "May 2026", amount: "$499.00", status: "Paid" },
  { id: "INV-2026-004", date: "18 Apr 2026", period: "Apr 2026", amount: "$449.00", status: "Paid" },
  { id: "INV-2026-003", date: "18 Mar 2026", period: "Mar 2026", amount: "$449.00", status: "Paid" },
];

const billingHistory = [
  { title: "Plan renewed", date: "18 Jul 2026", detail: "Enterprise Growth subscription renewed successfully." },
  { title: "Seat allocation updated", date: "02 Jul 2026", detail: "Six team seats added for livestock operations." },
  { title: "Payment method verified", date: "19 Jun 2026", detail: "Primary card completed issuer verification." },
  { title: "Plan upgraded", date: "18 Apr 2026", detail: "Moved from Professional to Enterprise Growth." },
];

const monthlyUsage = [
  { label: "Jan", value: 38 },
  { label: "Feb", value: 44 },
  { label: "Mar", value: 51 },
  { label: "Apr", value: 58 },
  { label: "May", value: 64 },
  { label: "Jun", value: 71 },
  { label: "Jul", value: 76 },
];

const apiUsage = [
  { label: "Jan", value: 820 },
  { label: "Feb", value: 960 },
  { label: "Mar", value: 1080 },
  { label: "Apr", value: 1260 },
  { label: "May", value: 1420 },
  { label: "Jun", value: 1680 },
  { label: "Jul", value: 1840 },
];

const usageSummary = [
  { label: "Storage", value: "684 GB / 1 TB", percent: 68, color: "bg-emerald-400" },
  { label: "API Calls", value: "1.84M / 3M", percent: 61, color: "bg-sky-400" },
  { label: "Team Seats", value: "42 / 60", percent: 70, color: "bg-violet-400" },
  { label: "Automation Runs", value: "18.2K / 25K", percent: 73, color: "bg-amber-400" },
];

const availablePlans = [
  {
    name: "Starter",
    price: "$99",
    status: "Downgrade option",
    detail: "Core dashboard, five seats, and basic reporting for smaller teams.",
    action: "Downgrade",
  },
  {
    name: "Professional",
    price: "$249",
    status: "Downgrade option",
    detail: "Expanded analytics, weather intelligence, and twenty team seats.",
    action: "Downgrade",
  },
  {
    name: "Enterprise Growth",
    price: "$499",
    status: "Current plan",
    detail: "Advanced automation, priority support, and organization controls.",
    action: "Current",
  },
  {
    name: "Enterprise Scale",
    price: "$899",
    status: "Upgrade option",
    detail: "Higher API limits, dedicated onboarding, and custom model capacity.",
    action: "Upgrade",
  },
];

export function BillingWorkspace() {
  const [toast, setToast] = useState<Toast>(null);
  const [confirmCancel, setConfirmCancel] = useState(false);

  useEffect(() => {
    if (!toast) return;
    const timeoutId = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timeoutId);
  }, [toast]);

  const showSuccess = (message: string) => setToast({ tone: "success", message });

  const cancelSubscription = () => {
    setConfirmCancel(false);
    setToast({ tone: "error", message: "Subscription cancellation request confirmed." });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="SaaS Billing"
        title="Billing"
        accent="emerald"
        description="Manage subscription details, invoices, payment method, usage, plan options, and billing lifecycle controls."
        actions={
          <>
            <ActionButton type="button" icon={ArrowUpCircle} variant="primary" accent="emerald" onClick={() => showSuccess("Upgrade plan flow opened.")}>
              Upgrade
            </ActionButton>
            <ActionButton type="button" icon={CreditCard} onClick={() => showSuccess("Payment method update opened.")}>
              Update Payment Method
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

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {billingSummary.map((item, index) => (
          <SummaryCard key={item.label} {...item} index={index} />
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <PanelCard title="Monthly Usage" subtitle="Billing cycle consumption over time.">
          <AnalyticsLineChart data={apiUsage} color="#38BDF8" />
        </PanelCard>

        <PanelCard title="Usage Summary" subtitle="Current cycle limits and consumption.">
          <div className="space-y-4">
            {usageSummary.map((item) => (
              <div key={item.label} className="rounded-lg border border-white/10 bg-white/6 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase text-slate-500">{item.label}</p>
                    <p className="mt-1 text-sm font-semibold text-slate-100">{item.value}</p>
                  </div>
                  <span className="text-sm font-semibold text-emerald-200">{item.percent}%</span>
                </div>
                <div className="mt-3">
                  <ProgressBar value={item.percent} className={item.color} />
                </div>
              </div>
            ))}
          </div>
        </PanelCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <PanelCard title="Usage by Month" subtitle="Storage and service utilization trend.">
          <AnalyticsBarChart data={monthlyUsage} color="bg-emerald-400" />
        </PanelCard>

        <PanelCard title="Invoices" subtitle="Sample invoice table for recent billing periods.">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 text-xs uppercase text-slate-500">
                  <th className="px-3 py-3 font-semibold">Invoice</th>
                  <th className="px-3 py-3 font-semibold">Date</th>
                  <th className="px-3 py-3 font-semibold">Period</th>
                  <th className="px-3 py-3 font-semibold">Amount</th>
                  <th className="px-3 py-3 font-semibold">Status</th>
                  <th className="px-3 py-3 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {invoices.map((invoice) => (
                  <tr key={invoice.id} className="text-slate-300">
                    <td className="px-3 py-4 font-semibold text-white">{invoice.id}</td>
                    <td className="px-3 py-4">{invoice.date}</td>
                    <td className="px-3 py-4">{invoice.period}</td>
                    <td className="px-3 py-4">{invoice.amount}</td>
                    <td className="px-3 py-4">
                      <StatusPill className="bg-emerald-400/12 text-emerald-100">{invoice.status}</StatusPill>
                    </td>
                    <td className="px-3 py-4">
                      <button
                        type="button"
                        onClick={() => showSuccess(`${invoice.id} download started.`)}
                        className="inline-flex h-9 items-center gap-2 rounded-lg border border-white/10 bg-white/8 px-3 text-xs font-semibold text-slate-100 transition hover:bg-white/12 focus:outline-none focus:ring-2 focus:ring-emerald-300"
                      >
                        <Download className="h-3.5 w-3.5 text-emerald-300" />
                        Download Invoice
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </PanelCard>
      </div>

      <PanelCard title="Billing History" subtitle="Recent subscription and payment events.">
        <div className="grid gap-3 lg:grid-cols-4">
          {billingHistory.map((event) => (
            <article key={event.title} className="rounded-lg border border-white/10 bg-white/6 p-4">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-sky-400/12 text-sky-200">
                <FileText className="h-5 w-5" />
              </span>
              <p className="mt-4 text-xs font-semibold uppercase text-slate-500">{event.date}</p>
              <h3 className="mt-1 text-sm font-semibold text-white">{event.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">{event.detail}</p>
            </article>
          ))}
        </div>
      </PanelCard>

      <PanelCard title="Available Plans" subtitle="Compare current, upgrade, and downgrade options.">
        <div className="grid gap-4 lg:grid-cols-2 2xl:grid-cols-4">
          {availablePlans.map((plan) => (
            <article
              key={plan.name}
              className={cn(
                "flex min-h-72 flex-col rounded-lg border p-4",
                plan.action === "Current" ? "border-emerald-300/30 bg-emerald-400/10" : "border-white/10 bg-white/6",
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
                  <p className="mt-1 text-sm text-slate-400">{plan.status}</p>
                </div>
                {plan.action === "Current" && <CheckCircle2 className="h-5 w-5 text-emerald-300" />}
              </div>
              <p className="mt-5 text-3xl font-semibold text-white">{plan.price}</p>
              <p className="mt-1 text-sm text-slate-500">per month</p>
              <p className="mt-4 flex-1 text-sm leading-6 text-slate-400">{plan.detail}</p>
              <PlanButton plan={plan} onAction={showSuccess} />
            </article>
          ))}
        </div>
      </PanelCard>

      <PanelCard title="Billing Actions" subtitle="Manage your plan, invoices, payment method, and subscription state.">
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          <ActionButton type="button" icon={ArrowUpCircle} variant="primary" accent="emerald" onClick={() => showSuccess("Upgrade plan flow opened.")}>
            Upgrade
          </ActionButton>
          <ActionButton type="button" icon={ArrowDownCircle} onClick={() => showSuccess("Downgrade plan options opened.")}>
            Downgrade
          </ActionButton>
          <ActionButton type="button" icon={Download} onClick={() => showSuccess("Latest invoice download started.")}>
            Download Invoice
          </ActionButton>
          <ActionButton type="button" icon={CreditCard} onClick={() => showSuccess("Payment method update opened.")}>
            Update Payment Method
          </ActionButton>
          <ActionButton
            type="button"
            icon={Trash2}
            accent="rose"
            className="border-rose-300/25 text-rose-100 hover:bg-rose-400/10"
            onClick={() => setConfirmCancel(true)}
          >
            Cancel Subscription
          </ActionButton>
        </div>
      </PanelCard>

      <AnimatePresence>
        {confirmCancel && (
          <motion.div
            className="fixed inset-0 z-[100] grid place-items-center bg-black/60 px-4 py-6 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cancel-subscription-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className="w-full max-w-lg rounded-lg border border-white/10 bg-slate-950 p-5 shadow-2xl shadow-black/40"
            >
              <span className="grid h-12 w-12 place-items-center rounded-lg bg-rose-400/12 text-rose-200 ring-1 ring-rose-300/20">
                <AlertTriangle className="h-6 w-6" />
              </span>
              <h2 id="cancel-subscription-title" className="mt-4 text-xl font-semibold text-white">
                Cancel subscription?
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                This will schedule the subscription to end at the close of the current billing cycle. Your team keeps access until 18 Aug 2026.
              </p>
              <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <ActionButton type="button" onClick={() => setConfirmCancel(false)}>
                  Keep Subscription
                </ActionButton>
                <ActionButton type="button" icon={Trash2} variant="primary" accent="rose" onClick={cancelSubscription}>
                  Cancel Subscription
                </ActionButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SummaryCard({
  label,
  value,
  helper,
  icon: Icon,
  accent,
  index,
}: {
  label: string;
  value: string;
  helper: string;
  icon: LucideIcon;
  accent: string;
  index: number;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, delay: index * 0.04 }}
      className="rounded-lg border border-white/10 bg-slate-950/55 p-5 shadow-xl shadow-black/20 backdrop-blur-xl"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase text-slate-400">{label}</p>
          <h2 className="mt-3 truncate text-2xl font-semibold text-white">{value}</h2>
          <p className="mt-1 text-sm leading-6 text-slate-400">{helper}</p>
        </div>
        <span
          className={cn(
            "grid h-11 w-11 shrink-0 place-items-center rounded-lg ring-1",
            accent === "emerald" && "bg-emerald-400/12 text-emerald-200 ring-emerald-300/20",
            accent === "sky" && "bg-sky-400/12 text-sky-200 ring-sky-300/20",
            accent === "violet" && "bg-violet-400/12 text-violet-200 ring-violet-300/20",
            accent === "amber" && "bg-amber-400/12 text-amber-200 ring-amber-300/20",
          )}
        >
          <Icon className="h-5 w-5" />
        </span>
      </div>
    </motion.section>
  );
}

function PlanButton({
  plan,
  onAction,
}: {
  plan: (typeof availablePlans)[number];
  onAction: (message: string) => void;
}) {
  if (plan.action === "Current") {
    return (
      <button
        type="button"
        disabled
        className="mt-5 inline-flex h-11 items-center justify-center rounded-lg border border-emerald-300/25 bg-emerald-400/12 px-4 text-sm font-semibold text-emerald-100"
      >
        Current Plan
      </button>
    );
  }

  const isUpgrade = plan.action === "Upgrade";
  return (
    <ActionButton
      type="button"
      icon={isUpgrade ? ArrowUpCircle : ArrowDownCircle}
      variant={isUpgrade ? "primary" : "secondary"}
      accent={isUpgrade ? "emerald" : "sky"}
      className="mt-5 w-full"
      onClick={() => onAction(`${plan.action} to ${plan.name} opened.`)}
    >
      {plan.action}
    </ActionButton>
  );
}
