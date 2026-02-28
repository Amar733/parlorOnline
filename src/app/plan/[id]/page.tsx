"use client";

import { useState, useEffect } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { useTrackedRouter } from "@/hooks/use-tracked-router";
import { ArrowLeft, Check, Star, Sparkles, CreditCard } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { BASE_URL } from "@/lib/config";
import { useToast } from "@/hooks/use-toast";
import { LoginPopup } from "@/components/login-popup";
import { SignupPopup } from "@/components/signup-popup";
import { sanitizeHtml } from "@/lib/sanitize";

interface PricingPlan {
  _id: string;
  name: string;
  description: string;
  yearlyPrice: number;
  monthlyPrice: number;
  monthlyPriceDiscount: number;
  finalMonthlyPrice: number;
  yearlyPriceDiscount: number;
  finalYearlyPrice: number;
  popular: boolean;
  features: {
    featureId: {
      _id: string;
      name: string;
    };
    value: string;
    _id: string;
  }[];
}

interface AddonPlan {
  _id: string;
  name: string;
  description: string;
  yearlyPrice: number;
  monthlyPrice: number;
  monthlyPriceDiscount: number;
  finalMonthlyPrice: number;
  yearlyPriceDiscount: number;
  finalYearlyPrice: number;
  popular: boolean;
}

export default function PlanDetailsPage() {
  const params = useParams();
  const router = useTrackedRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  
  const planId = params.id as string;
  const addonId = searchParams.get('addonId');
  const billing = searchParams.get('billing') as 'yearly' | 'monthly' || 'yearly';
  const isAddon = !!addonId;
  
  const [plan, setPlan] = useState<PricingPlan | null>(null);
  const [addon, setAddon] = useState<AddonPlan | null>(null);
  const [loading, setLoading] = useState(true);
  const [showLoginPopup, setShowLoginPopup] = useState(false);
  const [showSignupPopup, setShowSignupPopup] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData).user);
    }
    
    if (isAddon && addonId) {
      fetchAddon();
    } else {
      fetchPlan();
    }
  }, [planId, addonId]);

  const fetchPlan = async () => {
    try {
      const response = await fetch(`${BASE_URL}/api/pricing`);
      const plans = await response.json();
      const selectedPlan = plans.find((p: PricingPlan) => p._id === planId);
      setPlan(selectedPlan);
    } catch (error) {
      toast({ title: "Error", description: "Failed to load plan details", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const fetchAddon = async () => {
    try {
      const response = await fetch(`${BASE_URL}/api/addon-pricing`);
      const addonsData = await response.json();
      const selectedAddon = addonsData.success ? addonsData.data.find((a: AddonPlan) => a._id === addonId) : null;
      setAddon(selectedAddon);
    } catch (error) {
      toast({ title: "Error", description: "Failed to load addon details", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handlePurchase = () => {
    if (user) {
      const checkoutUrl = isAddon 
        ? `/checkout?addonId=${addonId}&billing=${billing}`
        : `/checkout?planId=${planId}&billing=${billing}`;
      router.push(checkoutUrl);
    } else {
      setShowLoginPopup(true);
    }
  };

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  const item = isAddon ? addon : plan;
  if (!item) {
    return <div className="flex items-center justify-center min-h-screen">Plan not found</div>;
  }

  const basePrice = billing === 'yearly' ? item.finalYearlyPrice : item.finalMonthlyPrice;
  const originalPrice = billing === 'yearly' ? item.yearlyPrice : item.monthlyPrice;
  const discount = billing === 'yearly' ? item.yearlyPriceDiscount : item.monthlyPriceDiscount;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <button 
          onClick={() => router.back()}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Plans
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="rounded-2xl border bg-card p-8">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h1 className="text-3xl font-bold">{item.name}</h1>
                    {item.popular && (
                      <Badge className="bg-primary text-primary-foreground">
                        <Star className="w-3 h-3 mr-1 fill-current" />
                        Popular
                      </Badge>
                    )}
                  </div>
                  <p className="text-muted-foreground text-lg">
                    {isAddon ? 'Add-on' : 'Plan'} • {billing === 'yearly' ? 'Yearly' : 'Monthly'} billing
                  </p>
                </div>
                <div className="text-right">
                  {discount > 0 && (
                    <div className="text-sm text-muted-foreground line-through mb-1">
                      ₹{originalPrice.toLocaleString()}
                    </div>
                  )}
                  <div className="text-3xl font-bold text-primary">
                    ₹{basePrice.toLocaleString()}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    per {billing === 'yearly' ? 'year' : 'month'}
                  </div>
                </div>
              </div>

              {discount > 0 && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                  <div className="flex items-center gap-2 text-green-800">
                    <Sparkles className="w-4 h-4" />
                    <span className="font-semibold">
                      Save ₹{discount.toLocaleString()} ({Math.round((discount / originalPrice) * 100)}% off)
                    </span>
                  </div>
                </div>
              )}

              <div className="prose prose-sm max-w-none">
                <h3 className="text-lg font-semibold mb-4">Description</h3>
                <div 
                  dangerouslySetInnerHTML={{ __html: sanitizeHtml(item.description) }}
                  className="text-muted-foreground leading-relaxed"
                />
              </div>
            </div>

            {!isAddon && plan?.features && (
              <div className="rounded-2xl border bg-card p-8">
                <h3 className="text-lg font-semibold mb-6">What's Included</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {plan.features.map((feature) => (
                    <div key={feature._id} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-green-600" />
                      </div>
                      <div>
                        <div className="font-medium">{feature.featureId.name}</div>
                        <div className="text-sm text-muted-foreground">{feature.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-8 rounded-2xl border bg-card p-6 shadow-lg">
              <div className="text-center mb-6">
                <div className="text-2xl font-bold text-primary mb-1">
                  ₹{basePrice.toLocaleString()}
                </div>
                <div className="text-sm text-muted-foreground">
                  per {billing === 'yearly' ? 'year' : 'month'} + GST
                </div>
              </div>

              {discount > 0 && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4 text-center">
                  <div className="text-red-800 font-semibold text-sm">
                    🎉 Limited Time Offer
                  </div>
                  <div className="text-red-600 text-xs">
                    Save ₹{discount.toLocaleString()} today!
                  </div>
                </div>
              )}

              <button
                onClick={handlePurchase}
                className="w-full bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-3 px-4 rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <CreditCard className="w-4 h-4" />
                Continue to Checkout
              </button>

              <div className="mt-4 text-xs text-muted-foreground text-center">
                <p>✓ Secure payment with Razorpay</p>
                <p>✓ 30-day money-back guarantee</p>
                <p>✓ Cancel anytime</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {!user && (
        <>
          <LoginPopup 
            isOpen={showLoginPopup} 
            onClose={() => setShowLoginPopup(false)}
            onSuccess={() => {
              window.location.reload();
            }}
            onSwitchToSignup={() => {
              setShowLoginPopup(false);
              setShowSignupPopup(true);
            }}
          />
          <SignupPopup 
            isOpen={showSignupPopup} 
            onClose={() => setShowSignupPopup(false)}
            onSwitchToLogin={() => {
              setShowSignupPopup(false);
              setShowLoginPopup(true);
            }}
            onSuccess={() => {
              window.location.reload();
            }}
          />
        </>
      )}
    </div>
  );
}