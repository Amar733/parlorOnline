"use client";

import { useVariant } from "../variant-provider";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export function MainContent({ children }: { children: React.ReactNode }) {
  const { variant } = useVariant();
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <main className="flex-1">{children}</main>;
  }

  const isHomePage = pathname === '/';
  const isLoginPage = pathname === '/login';
  const isSignupPage = pathname === '/signup';
  const shouldAddMargin = variant === 'v3' && !isHomePage && !isLoginPage && !isSignupPage;

  if (isLoginPage || isSignupPage) {
    return <>{children}</>;
  }

  return (
    <main className={`flex-1 ${shouldAddMargin ? 'mt-[88px]' : ''}`}>
      {children}
    </main>
  );
}

