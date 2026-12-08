"use client";

import {
  IconBriefcase,
  IconChecklist,
  IconLayoutDashboard,
  IconTemplate,
  IconUsers,
  IconReportAnalytics,
  IconShieldLock,
} from "@tabler/icons-react";
import { Shell, type NavSection } from "@/components/Shell";

const sections: NavSection[] = [
  {
    title: "Workspace",
    items: [
      { label: "Overview", href: "/staff", icon: IconLayoutDashboard },
      { label: "Clients", href: "/staff/clients", icon: IconUsers },
      { label: "Job sourcing", href: "/staff/sourcing", icon: IconBriefcase },
    ],
  },
  {
    title: "Coming next",
    items: [
      { label: "Tasks & SLAs", href: "/staff#tasks", icon: IconChecklist, badge: "5" },
      { label: "Templates", href: "/staff#templates", icon: IconTemplate },
      { label: "Reports", href: "/staff#reports", icon: IconReportAnalytics },
      { label: "Admin", href: "/staff#admin", icon: IconShieldLock },
    ],
  },
];

export default function StaffLayout({ children }: { children: React.ReactNode }) {
  return (
    <Shell mode="staff" sections={sections} user={{ name: "Sarah Mitchell", subtitle: "Reverse Recruiter", initials: "SM" }}>
      {children}
    </Shell>
  );
}
