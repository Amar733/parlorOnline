"use client";

import { usePathname } from "next/navigation";
import { Header } from "./header";
import { Footer } from "./footer";
import { MainContent } from "./main-content";
import { ConfigSync } from "@/components/config-sync";

export function LayoutContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  
  return (
    <div className="relative flex min-h-dvh flex-col w-full">
      <ConfigSync />
      {pathname !== '/login' && pathname !== '/signup' && <Header />}
      <MainContent>{children}</MainContent>
      {pathname !== '/login' && pathname !== '/signup' && <Footer />}
    </div>
  );
}