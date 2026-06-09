"use client";

import Link from "next/link";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarHeader,
} from "@/components/ui/sidebar";

import {
  Inbox,
  FileText,
  AlertTriangle,
  Calculator,
  Building2,
  ScrollText,
  Settings,
} from "lucide-react";

const items = [
  { href: "/inbox", label: "Inbox", icon: Inbox },
  { href: "/invoices", label: "Invoices", icon: FileText },
  { href: "/invoices/exceptions", label: "Exceptions", icon: AlertTriangle },
  { href: "/accruals", label: "Accruals", icon: Calculator },
  { href: "/vendors", label: "Vendors", icon: Building2 },
  { href: "/approvals", label: "Approvals", icon: ScrollText },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function AppSidebar() {
  return (
    <Sidebar collapsible="icon">
        <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link href="/">

                {/* LOGO */}
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-black text-white font-bold">
                  FP
                </div>

                {/* TITLE */}
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-semibold">
                    Finance Pilot
                  </span>
                  <span className="truncate text-xs text-muted-foreground">
                    AP & Accruals Hub
                  </span>
                </div>

              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => {
                const Icon = item.icon;

                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton asChild>
                      <Link href={item.href}>
                        <Icon className="h-4 w-4" />
                        <span>{item.label}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
