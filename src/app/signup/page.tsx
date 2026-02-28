"use client";

import { useEffect } from "react";
import { useTrackedRouter } from "@/hooks/use-tracked-router";
import { useVariant } from "@/components/variant-provider";
import { createSignupVersions } from "@/components/signup/signup-versions";

export default function SignupPage() {
  const { variant } = useVariant();
  const router = useTrackedRouter();
  
  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      router.push('/');
    }
  }, [router]);
  
  const signupVersions = createSignupVersions();
  const SignupComponent = signupVersions[variant] || signupVersions.v1;
  
  return <SignupComponent />;
}