"use client";

import { AppSidebar } from "./AppSidebar";
import {
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { TopBar } from "./Topbar";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AppSidebar />

      <SidebarInset>
        <div className="flex items-center justify-between gap-2 border-b p-2">
          <SidebarTrigger className="text-black" />
          <TopBar />
        </div>

        <main className="p-4">
          {children}
        </main>
      </SidebarInset>
    </>
  );
}