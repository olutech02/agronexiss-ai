import type { Metadata } from "next";
import { AccountWorkspace } from "@/components/account/account-workspace";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";

export const metadata: Metadata = {
  title: "Account | AgroNexis AI",
  description:
    "Professional account administration page for AgroNexis AI subscription, billing, workspace, storage, users, API usage, and account lifecycle actions.",
};

export default function AccountPage() {
  return (
    <DashboardShell activeLabel="Account">
      <AccountWorkspace />
    </DashboardShell>
  );
}
