"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  Archive,
  Building2,
  CalendarDays,
  CheckCircle2,
  CreditCard,
  Database,
  Gauge,
  KeyRound,
  Layers3,
  RefreshCcw,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Trash2,
  UsersRound,
} from "lucide-react";
import { ActionButton, PageHeader, PanelCard, ProgressBar, StatusPill } from "@/components/dashboard/dashboard-ui";
import { getAuthSession } from "@/lib/auth";
import { cn } from "@/lib/utils";

type ConfirmationAction = "deactivate" | "delete";

type Toast = {
  tone: "success" | "error";
  message: string;
} | null;

const profileStorageKey = "agronexis_profile_settings";

const accountDetails = {
  accountId: "AGX-ENT-48291",
  subscriptionPlan: "Enterprise Growth",
  accountStatus: "Active",
  organizationName: "Delta Valley Estate",
  workspace: "Precision Operations Hub",
  dateJoined: "18 Jan 2026",
  billingCycle: "Annual, renews 18 Jan 2027",
  storageUsed: "684 GB of 1 TB",
  storagePercent: 68,
  users: "42 active users",
  apiUsage: "1.84M of 3M calls",
  apiPercent: 61,
};

const overviewMetrics = [
  {
    label: "Subscription Plan",
    value: accountDetails.subscriptionPlan,
    helper: "Priority support and advanced AI workflows",
    icon: Sparkles,
    tone: "emerald",
  },
  {
    label: "Account Status",
    value: accountDetails.accountStatus,
    helper: "All services operational",
    icon: ShieldCheck,
    tone: "sky",
  },
  {
    label: "Users",
    value: accountDetails.users,
    helper: "36 member seats and 6 admins",
    icon: UsersRound,
    tone: "violet",
  },
];

const confirmationCopy: Record<ConfirmationAction, { title: string; body: string; button: string }> = {
  deactivate: {
    title: "Deactivate account?",
    body: "This will pause workspace access for all users and stop new automation runs until an administrator reactivates the account.",
    button: "Deactivate Account",
  },
  delete: {
    title: "Delete account?",
    body: "This permanently removes the account, workspace records, billing profile, API keys, and stored usage history. This action cannot be undone.",
    button: "Delete Account",
  },
};

function readOrganizationName() {
  if (typeof window === "undefined") return accountDetails.organizationName;

  const saved = window.localStorage.getItem(profileStorageKey);
  if (!saved) return accountDetails.organizationName;

  try {
    const parsed = JSON.parse(saved) as { company?: string };
    return parsed.company?.trim() || accountDetails.organizationName;
  } catch {
    return accountDetails.organizationName;
  }
}

export function AccountWorkspace() {
  const [organizationName] = useState(() => readOrganizationName());
  const [confirmation, setConfirmation] = useState<ConfirmationAction | null>(null);
  const [toast, setToast] = useState<Toast>(null);
  const session = useMemo(() => getAuthSession(), []);

  useEffect(() => {
    if (!toast) return;
    const timeoutId = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timeoutId);
  }, [toast]);

  const details = [
    { label: "Account ID", value: accountDetails.accountId, icon: KeyRound },
    { label: "Subscription Plan", value: accountDetails.subscriptionPlan, icon: Sparkles },
    { label: "Account Status", value: accountDetails.accountStatus, icon: CheckCircle2 },
    { label: "Organization Name", value: organizationName, icon: Building2 },
    { label: "Workspace", value: accountDetails.workspace, icon: Layers3 },
    { label: "Date Joined", value: accountDetails.dateJoined, icon: CalendarDays },
    { label: "Billing Cycle", value: accountDetails.billingCycle, icon: RefreshCcw },
    { label: "Storage Used", value: accountDetails.storageUsed, icon: Database },
    { label: "Users", value: accountDetails.users, icon: UsersRound },
    { label: "API Usage", value: accountDetails.apiUsage, icon: Gauge },
  ];

  const runAction = (message: string) => setToast({ tone: "success", message });

  const confirmDestructiveAction = () => {
    if (!confirmation) return;

    setToast({
      tone: confirmation === "delete" ? "error" : "success",
      message: confirmation === "delete" ? "Account deletion request confirmed." : "Account deactivation request confirmed.",
    });
    setConfirmation(null);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Account Administration"
        title="Account"
        accent="emerald"
        description="Review plan, billing, workspace, storage, user, and API usage details for your AgroNexis AI organization."
        actions={
          <>
            <ActionButton type="button" icon={Sparkles} variant="primary" accent="emerald" onClick={() => runAction("Upgrade workflow opened.")}>
              Upgrade Plan
            </ActionButton>
            <ActionButton type="button" icon={CreditCard} onClick={() => runAction("Subscription management opened.")}>
              Manage Subscription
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

      <div className="grid gap-4 lg:grid-cols-3">
        {overviewMetrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <motion.section
              key={metric.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: index * 0.04 }}
              className="rounded-lg border border-white/10 bg-slate-950/55 p-5 shadow-xl shadow-black/20 backdrop-blur-xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase text-slate-400">{metric.label}</p>
                  <h2 className="mt-3 truncate text-2xl font-semibold text-white">{metric.value}</h2>
                  <p className="mt-1 text-sm leading-6 text-slate-400">{metric.helper}</p>
                </div>
                <span
                  className={cn(
                    "grid h-11 w-11 shrink-0 place-items-center rounded-lg ring-1",
                    metric.tone === "emerald" && "bg-emerald-400/12 text-emerald-200 ring-emerald-300/20",
                    metric.tone === "sky" && "bg-sky-400/12 text-sky-200 ring-sky-300/20",
                    metric.tone === "violet" && "bg-violet-400/12 text-violet-200 ring-violet-300/20",
                  )}
                >
                  <Icon className="h-5 w-5" />
                </span>
              </div>
            </motion.section>
          );
        })}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.35fr_0.85fr]">
        <PanelCard title="Account Details" subtitle="Core organization and workspace information.">
          <div className="grid gap-3 md:grid-cols-2">
            {details.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex min-h-24 items-start gap-3 rounded-lg border border-white/10 bg-white/6 p-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white/8 text-emerald-200">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase text-slate-500">{item.label}</p>
                    <p className="mt-2 break-words text-sm font-semibold leading-6 text-slate-100">{item.value}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </PanelCard>

        <div className="space-y-6">
          <PanelCard title="Usage" subtitle="Current cycle consumption.">
            <div className="space-y-5">
              <UsageRow icon={Archive} label="Storage Used" value={accountDetails.storageUsed} percent={accountDetails.storagePercent} />
              <UsageRow icon={Gauge} label="API Usage" value={accountDetails.apiUsage} percent={accountDetails.apiPercent} />
              <div className="flex flex-wrap gap-2">
                <StatusPill className="bg-emerald-400/12 text-emerald-100">Healthy usage</StatusPill>
                <StatusPill className="bg-sky-400/12 text-sky-100">Annual billing</StatusPill>
              </div>
            </div>
          </PanelCard>

          <PanelCard title="Access Owner" subtitle="Primary account contact.">
            <div className="rounded-lg border border-white/10 bg-white/6 p-4">
              <p className="text-sm font-semibold text-white">{session?.fullName ?? "Maya Chen"}</p>
              <p className="mt-1 break-all text-sm text-slate-400">{session?.email ?? "maya@agronexis.ai"}</p>
              <p className="mt-3 text-xs font-semibold uppercase text-slate-500">Role</p>
              <p className="mt-1 text-sm text-slate-200">Organization Administrator</p>
            </div>
          </PanelCard>
        </div>
      </div>

      <PanelCard title="Account Actions" subtitle="Plan, subscription, and account lifecycle controls.">
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <ActionButton type="button" icon={Sparkles} variant="primary" accent="emerald" onClick={() => runAction("Upgrade workflow opened.")}>
            Upgrade Plan
          </ActionButton>
          <ActionButton type="button" icon={CreditCard} onClick={() => runAction("Subscription management opened.")}>
            Manage Subscription
          </ActionButton>
          <ActionButton
            type="button"
            icon={ShieldAlert}
            accent="amber"
            className="border-amber-300/20 text-amber-100 hover:bg-amber-400/10"
            onClick={() => setConfirmation("deactivate")}
          >
            Deactivate Account
          </ActionButton>
          <ActionButton
            type="button"
            icon={Trash2}
            accent="rose"
            className="border-rose-300/25 text-rose-100 hover:bg-rose-400/10"
            onClick={() => setConfirmation("delete")}
          >
            Delete Account
          </ActionButton>
        </div>
      </PanelCard>

      <AnimatePresence>
        {confirmation && (
          <motion.div
            className="fixed inset-0 z-[100] grid place-items-center bg-black/60 px-4 py-6 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="account-confirmation-title"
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
              <h2 id="account-confirmation-title" className="mt-4 text-xl font-semibold text-white">
                {confirmationCopy[confirmation].title}
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-400">{confirmationCopy[confirmation].body}</p>
              <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <ActionButton type="button" onClick={() => setConfirmation(null)}>
                  Cancel
                </ActionButton>
                <ActionButton type="button" icon={confirmation === "delete" ? Trash2 : ShieldAlert} variant="primary" accent="rose" onClick={confirmDestructiveAction}>
                  {confirmationCopy[confirmation].button}
                </ActionButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function UsageRow({
  icon: Icon,
  label,
  value,
  percent,
}: {
  icon: typeof Archive;
  label: string;
  value: string;
  percent: number;
}) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/6 p-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-emerald-400/12 text-emerald-200">
            <Icon className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase text-slate-500">{label}</p>
            <p className="mt-1 truncate text-sm font-semibold text-slate-100">{value}</p>
          </div>
        </div>
        <span className="text-sm font-semibold text-emerald-200">{percent}%</span>
      </div>
      <div className="mt-4">
        <ProgressBar value={percent} />
      </div>
    </div>
  );
}
