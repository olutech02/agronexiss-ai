import type { Metadata } from "next";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { HelpCenterWorkspace } from "@/components/help/help-center-workspace";

export const metadata: Metadata = {
  title: "Help Center | AgroNexis AI",
  description:
    "Premium Help Center for AgroNexis AI knowledge base, FAQs, video tutorials, documentation, support tickets, live chat, and system status.",
};

export default function HelpCenterPage() {
  return (
    <DashboardShell activeLabel="Support">
      <HelpCenterWorkspace />
    </DashboardShell>
  );
}
