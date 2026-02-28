"use client";

import { useEffect } from "react";
import { useTrackedRouter } from "@/hooks/use-tracked-router";
import { useVariant } from "@/components/variant-provider";
import { createLoginVersions } from "@/components/login/login-versions";

export default function LoginPage() {
  const { variant } = useVariant();
  const router = useTrackedRouter();
  
  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      router.push('/');
    }
  }, [router]);
  
  const loginVersions = createLoginVersions();
  const LoginComponent = loginVersions[variant] || loginVersions.v1;
  
  return <LoginComponent />;
}