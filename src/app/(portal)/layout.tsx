"use client";

import {
  IconBriefcase,
  IconBuildingSkyscraper,
  IconCalendarEvent,
  IconChartBar,
  IconChecklist,
  IconCreditCard,
  IconFileText,
  IconHelpCircle,
  IconLayoutDashboard,
  IconLayoutKanban,
  IconMessages,
  IconPresentation,
  IconSettings,
  IconTrophy,
} from "@tabler/icons-react";
import { Shell, type NavSection } from "@/components/Shell";
import { client, pendingJobs, threads } from "@/lib/mock";

const sections: NavSection[] = [
  {
    title: "Overview",
    items: [
      { label: "Dashboard", href: "/dashboard", icon: IconLayoutDashboard },
      { label: "Onboarding", href: "/onboarding", icon: IconChecklist, badge: "Done" },
    ],
  },
  {
    title: "Job search",
    items: [
      { label: "Job approvals", href: "/jobs", icon: IconBriefcase, badge: pendingJobs.length },
      { label: "Applications", href: "/applications", icon: IconLayoutKanban },
      { label: "Companies & outreach", href: "/companies", icon: IconBuildingSkyscraper },
    ],
  },
  {
    title: "Preparation",
    items: [
      { label: "Documents & branding", href: "/documents", icon: IconFileText, badge: 1 },
      { label: "Coaching", href: "/coaching", icon: IconPresentation },
      { label: "Interviews", href: "/interviews", icon: IconCalendarEvent },
      { label: "Offers", href: "/offers", icon: IconTrophy, badge: 1 },
    ],
  },
  {
    title: "Team",
    items: [
      { label: "Messages", href: "/messages", icon: IconMessages, badge: threads.reduce((s, t) => s + t.unread, 0) },
    ],
  },
  {
    title: "Account",
    items: [
      { label: "Reports", href: "/reports", icon: IconChartBar },
      { label: "Plan & billing", href: "/billing", icon: IconCreditCard },
      { label: "Settings & privacy", href: "/settings", icon: IconSettings },
      { label: "Help center", href: "/help", icon: IconHelpCircle },
    ],
  },
];

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  return (
    <Shell
      mode="client"
      sections={sections}
      user={{ name: client.name, subtitle: `${client.plan} plan`, initials: "DR" }}
    >
      {children}
    </Shell>
  );
}
