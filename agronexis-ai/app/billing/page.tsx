import type { Metadata } from "next";
import { BillingWorkspace } from "@/components/billing/billing-workspace";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";

export const metadata: Metadata = {
  title: "Billing | AgroNexis AI",
  description:
    "SaaS billing page for AgroNexis AI current plan, monthly cost, renewal date, payment method, invoices, billing history, usage summary, and available plans.",
};

export default function BillingPage() {
  return (
    <DashboardShell activeLabel="Billing">
      <BillingWorkspace />
    </DashboardShell>
  );
}
