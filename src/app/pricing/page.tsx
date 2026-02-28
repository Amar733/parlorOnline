"use client";

import React, { useState, useEffect } from "react";
import { useTrackedRouter } from "@/hooks/use-tracked-router";
import { Check, X, MessageSquare, Zap, ChartNoAxesColumnIncreasing, Star, Sparkles, Package } from "lucide-react";
import { BASE_URL } from "@/lib/config";
import { LoginPopup } from "@/components/login-popup";
import { useToast } from "@/hooks/use-toast";
import { sanitizeHtml } from "@/lib/sanitize";

interface PricingPlan {
  _id: string;
  name: string;
  description: string;
  yearlyPrice: number;
  monthlyPrice: number;
  igst: number;
  cgst: number;
  sgst: number;
  monthlyPriceDiscount: number;
  finalMonthlyPrice: number;
  yearlyPriceDiscount: number;
  finalYearlyPrice: number;
  popular: boolean;
  features: {
    featureId: {
      _id: string;
      name: string;
      status: string;
    };
    value: string;
    _id: string;
  }[];
  status: string;
}

interface PackageFeature {
  _id: string;
  name: string;
  status: string;
  created_at: string;
  updated_at: string;
}

interface AddonPlan {
  _id: string;
  name: string;
  description: string;
  yearlyPrice: number;
  monthlyPrice: number;
  igst: number;
  cgst: number;
  sgst: number;
  monthlyPriceDiscount: number;
  finalMonthlyPrice: number;
  yearlyPriceDiscount: number;
  finalYearlyPrice: number;
  popular: boolean;
  status: string;
  createdAt: string;
  updatedAt: string;
}

const pricingData = {
  header: {
    title: "Choose a base plan",
    subtitle: "All of the prices are exclusive of 18% GST"
  },
  plans: [
    {
      id: "doc-plus",
      name: "Doc Plus",
      description: "Suited for solo doctors looking to digitize their practice and boost revenue",
      yearlyPrice: 16999,
      originalPrice: 19999,
      popular: false,
      features: ["Queue management", "Integrated billing", "Digital prescription", "1 Doctor, 2 Staff"]
    },
    {
      id: "doc-pro", 
      name: "Doc Pro",
      description: "Suited for doctors looking to digitise their practice, increase staff efficiency and boost revenue",
      yearlyPrice: 18749,
      originalPrice: 24999,
      popular: true,
      features: ["All Doc Plus features", "200 min free teleconsult", "20GB free storage", "Treatment analytics"]
    },
    {
      id: "clinic-pro",
      name: "Clinic Pro", 
      description: "Suited for multi-doctor clinics looking to manage multiple doctors, enhance their efficiency and boost their revenue",
      yearlyPrice: 100000,
      originalPrice: 125000,
      popular: false,
      features: ["All Doc Pro features", "Multi-doctor management", "100GB storage", "5 Doctors, 15 Staff"]
    }
  ],
  addons: [
    { name: "In-clinic Pharmacy", description: "Set-up and manage your own in-clinic pharmacy with the integration of e-vital", price: 10999 },
    { name: "Credits", description: "Stay in touch with your patients by sending them messages using credits", price: 500 },
    { name: "Success Manager", description: "Get an virtual or In-person success manager to help you maximise your earnings", price: 4999 },
    { name: "Personalised Website", description: "Boost your online presence with a personalized website for your patients", price: 19999 },
    { name: "Own Your Communication", description: "Send messages via WhatsApp & SMS from your business account today", price: 24999 },
    { name: "Custom Form Builder", description: "Streamline your practice by creating tailored forms for patients and staff in minutes", price: 9999 }
  ],
  comparison: {
    categories: [
      {
        name: "Online Presence",
        features: [
          { name: "Seamless Transactions with Free Integrated Payment Gateway", docPlus: "addon", docPro: "addon", clinicPro: "addon" }
        ]
      },
      {
        name: "Clinic Management", 
        features: [
          { name: "Queue management (online & walk-ins)", docPlus: true, docPro: true, clinicPro: true },
          { name: "Dedicated front desk software for multi-doctor management", docPlus: false, docPro: false, clinicPro: true },
          { name: "Integrated billings and payments", docPlus: true, docPro: true, clinicPro: true }
        ]
      },
      {
        name: "Tele-consultation",
        features: [
          { name: "Tele-consultation minutes", docPlus: "50 paisa/min", docPro: "200 min free", clinicPro: "200 min free" }
        ]
      },
      {
        name: "Storage",
        features: [
          { name: "Storage space", docPlus: "₹1200 / 20GB", docPro: "20GB free", clinicPro: "100GB free" }
        ]
      },
      {
        name: "Digital Prescription",
        features: [
          { name: "Specialisation based Rx pad", docPlus: true, docPro: true, clinicPro: true }
        ]
      },
      {
        name: "Licenses",
        features: [
          { name: "Number of licenses", docPlus: "1 Doctor, 2 Staff", docPro: "1 Doctor, 2 Staff", clinicPro: "5 Doctors, 15 Staff" }
        ]
      }
    ]
  },
  whatsapp: {
    features: [
      { title: "Appointment Confirmation Message", description: "The moment Appointment get confirmed; patient gets the confirmation Message" },
      { title: "Appointment Reminder", description: "Reduce No Show & Cancellation by 40-50%" },
      { title: "Invoice On WhatsApp", description: "Print the Invoice & Share it on WhatsApp in One Click" },
      { title: "Payment Link", description: "Send payment Link Over the WhatsApp & receive the Payment" },
      { title: "Follow Up Message", description: "After Treatment Automatic Feedback Message Over WhatsApp" }
    ],
    benefits: ["No manual calling or messaging", "Reduce staff workload", "Improve patient experience", "Higher conversion & re-visits"],
    results: [
      { value: "Appointment Reminder", label: "Reduce No Show & Cancellation by 40-50%" },
      { value: "Payment Link", label: "Send payment Link Over the WhatsApp & receive the Payment" }
    ]
  }
};

export default function PricingPage() {
  const [isYearly, setIsYearly] = useState(false);
  const [plans, setPlans] = useState<PricingPlan[]>([]);
  const [allFeatures, setAllFeatures] = useState<PackageFeature[]>([]);
  const [userSubscriptions, setUserSubscriptions] = useState<any[]>([]);
  const [addons, setAddons] = useState<AddonPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [showLoginPopup, setShowLoginPopup] = useState(false);
  const [user, setUser] = useState<any>(null);
  
  const getMaxDiscountPercentage = () => {
    if (plans.length === 0) return 33;
    
    const maxDiscount = Math.max(...plans.map(plan => {
      const originalPrice = isYearly ? plan.yearlyPrice : plan.monthlyPrice;
      const discount = isYearly ? plan.yearlyPriceDiscount : plan.monthlyPriceDiscount;
      return originalPrice > 0 ? Math.round((discount / originalPrice) * 100) : 0;
    }));
    
    return maxDiscount > 0 ? maxDiscount : 33;
  };
  const { toast } = useToast();
  const router = useTrackedRouter();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData).user);
    }
    
    async function fetchData() {
      try {
        const [plansResponse, featuresResponse, addonsResponse] = await Promise.all([
          fetch(`${BASE_URL}/api/pricing`),
          fetch(`${BASE_URL}/api/package-features`),
          fetch(`${BASE_URL}/api/addon-pricing`)
        ]);
        
        const plansData = await plansResponse.json();
        const featuresData = await featuresResponse.json();
        const addonsData = await addonsResponse.json();
        
        setPlans(plansData);
        setAllFeatures(featuresData.filter((f: PackageFeature) => f.status === 'Active'));
        setAddons(addonsData.success ? addonsData.data.filter((addon: AddonPlan) => addon.status === 'Active') : []);
        
        if (userData) {
          const userId = JSON.parse(userData).user._id || JSON.parse(userData).user.id;
          const subscriptionsResponse = await fetch(`${BASE_URL}/api/subscriptions/user/${userId}`, {
            headers: { 'Authorization': `Bearer ${JSON.parse(userData).token}` }
          });
          const subscriptionsData = await subscriptionsResponse.json();
          setUserSubscriptions(subscriptionsData.filter((sub: any) => sub.status === 'Active'));
        }
      } catch (error) {
        console.error('Failed to fetch data:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const getPlanFeatureValue = (plan: PricingPlan, featureId: string) => {
    const feature = plan.features.find(f => f.featureId._id === featureId);
    return feature ? feature.value : null;
  };

  const isPlanFeatureIncluded = (plan: PricingPlan, featureId: string) => {
    const feature = plan.features.find(f => f.featureId._id === featureId);
    return feature !== undefined;
  };

  const handlePayment = async (plan: PricingPlan) => {
    try {
      const userData = JSON.parse(localStorage.getItem('user') || '{}');
      const response = await fetch(`${BASE_URL}/api/package-users/razorpay-create-order`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${userData.token}`
        },
        body: JSON.stringify({ 
          amount: Math.round((isYearly ? plan.finalYearlyPrice : plan.finalMonthlyPrice) * 100),
          planId: plan._id,
          planName: plan.name,
          billingType: isYearly ? 'yearly' : 'monthly'
        })
      });
      if (!response.ok) {
        const errorData = await response.json();
        toast({ title: "Error", description: errorData.message || 'Failed to create order', variant: "destructive" });
        return;
      }
      
      const order = await response.json();
      
      const options = {
        key: 'rzp_live_Rg1ow1qUXRlpt9',
        amount: order.amount,
        currency: order.currency,
        name: '99clinix',
        description: 'Test Transaction',
        order_id: order.id,
        handler: function (response: any) {
          toast({ title: "Success", description: "Payment successful!" });
        },
        prefill: {
          name: user.name,
          email: user.email,
          contact: user.phone,
        },
        theme: {
          color: '#3399cc',
        },
      };
      
      const rzp = new (window as any).Razorpay(options);
      rzp.open();
    } catch (error) {
      toast({ title: "Error", description: "Payment failed", variant: "destructive" });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background">
      {/* Hero Section */}
      <section className="py-20 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-slate-900/[0.04] bg-[20px_20px]"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              Pricing Plans
            </div>
            <h1 className="text-4xl md:text-6xl font-bold font-headline bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent mb-6">
              {pricingData.header.title}
            </h1>
            <p className="text-xl text-muted-foreground mb-8">{pricingData.header.subtitle}</p>
            
            {/* Billing Toggle */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md mx-auto">
              <div className="flex items-center gap-2 bg-blue-500 p-1 rounded-full">
                <span className={`px-3 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${!isYearly ? 'bg-background shadow-sm' : ''}`}>
                  Monthly
                </span>
                <button
                  onClick={() => setIsYearly(!isYearly)}
                  className={`relative inline-flex h-5 w-9 sm:h-6 sm:w-11 items-center rounded-full transition-colors ${isYearly ? 'bg-primary' : 'bg-muted'}`}
                >
                  <span className={`inline-block h-3 w-3 sm:h-4 sm:w-4 transform rounded-full bg-white transition-transform ${isYearly ? 'translate-x-5 sm:translate-x-6' : 'translate-x-1'}`} />
                </button>
                <span className={`px-3 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${isYearly ? 'bg-background shadow-sm' : ''}`}>
                  Yearly
                </span>
              </div>
              <div className="relative">
                <div className="bg-gradient-to-r from-red-500 via-red-600 to-red-700 text-white px-2 py-1 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-black shadow-xl animate-bounce border-2 border-white">
                  <div className="flex items-center gap-1">
                    <Sparkles className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span className="hidden sm:inline">Save up to {getMaxDiscountPercentage()}%</span>
                    <span className="sm:hidden">{getMaxDiscountPercentage()}% OFF</span>
                  </div>
                </div>
                {/* Glow effect */}
                <div className="absolute inset-0 bg-red-500 rounded-full blur-lg opacity-40 animate-pulse"></div>
              </div>
            </div>
          </div>

          {/* Pricing Cards */}
          <div className={`grid gap-8 max-w-7xl mx-auto mb-20 ${
            plans.length === 1 ? 'grid-cols-1 max-w-md mx-auto' :
            plans.length === 2 ? 'grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto justify-center' :
            plans.length === 3 ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' :
            'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}>
            {loading ? (
              Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="rounded-2xl border bg-card/50 backdrop-blur-sm p-8 animate-pulse">
                  <div className="h-6 bg-muted rounded mb-4"></div>
                  <div className="h-4 bg-muted rounded mb-6"></div>
                  <div className="h-12 bg-muted rounded mb-6"></div>
                  <div className="space-y-3 mb-8">
                    {Array.from({ length: 4 }).map((_, i) => (
                      <div key={i} className="h-4 bg-muted rounded"></div>
                    ))}
                  </div>
                  <div className="h-12 bg-muted rounded"></div>
                </div>
              ))
            ) : (
              plans.map((plan, index) => (
                <div
                  key={plan._id}
                  className={`group relative rounded-2xl border-2 bg-gradient-to-br from-card via-card/95 to-card/90 backdrop-blur-xl p-6 transition-all duration-700 hover:scale-[1.02] hover:shadow-2xl hover:-translate-y-2 ${
                    plan.popular 
                      ? 'border-primary/30 shadow-2xl shadow-primary/10 ring-1 ring-primary/20 bg-gradient-to-br from-primary/5 via-card to-card' 
                      : 'border-border/50 hover:border-primary/30 hover:shadow-xl'
                  }`}
                >
                  {/* Background Pattern */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-transparent via-primary/[0.02] to-primary/[0.05] opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                  
                  {plan.popular && (
                    <>
                      <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                        <div className="bg-gradient-to-r from-primary via-primary to-primary/90 text-primary-foreground px-4 py-2 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg animate-pulse">
                          <Star className="w-3 h-3 fill-current" />
                          Most Popular
                        </div>
                      </div>
                      {/* Glow effect */}
                      <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 via-primary/10 to-primary/20 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-700"></div>
                    </>
                  )}
                  
                  <div className="relative z-10">
                    <div className="text-center mb-6">
                      {/* Plan Icon */}
                      <div className={`w-12 h-12 mx-auto mb-3 rounded-xl flex items-center justify-center ${
                        plan.popular 
                          ? 'bg-gradient-to-br from-primary to-primary/80' 
                          : 'bg-gradient-to-br from-muted to-muted/80'
                      }`}>
                        <Package className={`w-6 h-6 ${
                          plan.popular ? 'text-primary-foreground' : 'text-muted-foreground'
                        }`} />
                      </div>
                      
                      <h3 className="text-xl font-bold mb-2 bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
                        {plan.name}
                      </h3>
                      <div 
                        className="text-muted-foreground text-xs leading-relaxed mb-4 px-1"
                        dangerouslySetInnerHTML={{ __html: sanitizeHtml(plan.description) }}
                      />
                      
                      <div className="mb-4">
                        <div className="text-center space-y-2">
                          {/* Discount Badge */}
                          {(isYearly ? plan.yearlyPriceDiscount : plan.monthlyPriceDiscount) > 0 && (
                            <div className="flex justify-center mb-2">
                              <div className="bg-gradient-to-r from-red-500 to-red-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-md animate-pulse">
                                <div className="flex items-center gap-1">
                                  <Sparkles className="w-3 h-3" />
                                  SAVE ₹{(isYearly ? plan.yearlyPriceDiscount : plan.monthlyPriceDiscount).toLocaleString()}
                                </div>
                              </div>
                            </div>
                          )}
                          
                          {/* Original Price (crossed out) */}
                          <div className="text-sm text-muted-foreground line-through">
                            ₹{isYearly ? plan.yearlyPrice.toLocaleString() : plan.monthlyPrice.toLocaleString()}
                          </div>
                          
                          {/* Final Price */}
                          <div className="text-3xl font-bold bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
                            ₹{isYearly ? plan.finalYearlyPrice.toLocaleString() : plan.finalMonthlyPrice.toLocaleString()}
                          </div>
                          
                          {/* Period and Tax */}
                          <div className="space-y-1">
                            <div className="text-sm text-muted-foreground font-medium">
                              per {isYearly ? 'year' : 'month'}
                            </div>
                            <div className="text-xs text-muted-foreground bg-muted/30 px-2 py-1 rounded-md inline-block">
                              + GST
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2 mb-6">
                      {plan.features.map((feature, idx) => (
                        <div key={feature._id} className="flex items-start gap-2 group/feature">
                          <div className="w-4 h-4 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 group-hover/feature:bg-green-200 transition-colors mt-0.5">
                            <Check className="w-3 h-3 text-green-600" />
                          </div>
                          <div className="flex-1">
                            <span className="text-xs leading-relaxed">
                              <span className="font-semibold text-foreground">{feature.featureId.name}</span>
                              <span className="text-muted-foreground">: {feature.value}</span>
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {(() => {
                      const isActive = userSubscriptions.some(sub => sub.pricingId._id === plan._id);
                      return (
                        <button 
                          onClick={() => {
                            if (isActive) {
                              router.push('/subscription');
                            } else {
                              router.push(`/plan/${plan._id}?billing=${isYearly ? 'yearly' : 'monthly'}`);
                            }
                          }}
                          className={`group/btn w-full py-3 px-4 rounded-xl font-semibold transition-all duration-300 relative overflow-hidden text-sm ${
                            isActive
                              ? 'bg-green-600 text-white cursor-pointer'
                              : plan.popular
                              ? 'bg-gradient-to-r from-primary via-primary to-primary/90 text-primary-foreground hover:shadow-xl hover:shadow-primary/30 hover:scale-[1.02]'
                              : 'border-2 border-border hover:border-primary/50 hover:bg-primary/5 hover:scale-[1.02] hover:shadow-lg'
                          }`}
                        >
                          <span className="relative z-10 flex items-center justify-center gap-2">
                            {isActive ? 'Active Plan' : 'Select Plan'}
                            <Sparkles className="w-3 h-3 group-hover/btn:animate-spin" />
                          </span>
                          {plan.popular && !isActive && (
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-1000"></div>
                          )}
                        </button>
                      );
                    })()}
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Simplified Feature Comparison */}
          {allFeatures.length > 0 && plans.length > 0 && (
            <div className="max-w-7xl mx-auto mb-20">
              <div className="text-center mb-8">
                <h2 className="text-2xl md:text-3xl font-bold mb-2">
                  Feature Comparison
                </h2>
                <p className="text-muted-foreground">
                  Compare what's included in each plan
                </p>
              </div>
              
              {/* Desktop Table */}
              <div className="hidden md:block overflow-x-auto rounded-xl border bg-card shadow-sm">
                <table className="w-full">
                  <thead>
                    <tr className="border-b bg-muted/30">
                      <th className="text-left p-4 font-semibold">
                        Features
                      </th>
                      {plans.map((plan) => (
                        <th key={plan._id} className="text-center p-4">
                          <div className={`p-3 rounded-lg ${
                            plan.popular 
                              ? 'bg-primary/10 border border-primary/20' 
                              : 'bg-muted/20'
                          }`}>
                            {plan.popular && (
                              <div className="text-xs text-primary font-bold mb-1 flex items-center justify-center gap-1">
                                <Star className="w-3 h-3 fill-current" />
                                Popular
                              </div>
                            )}
                            <div className="font-semibold">{plan.name}</div>
                            <div className="text-sm text-muted-foreground">
                              ₹{isYearly ? plan.finalYearlyPrice.toLocaleString() : plan.finalMonthlyPrice.toLocaleString()}
                            </div>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {allFeatures.map((feature, index) => (
                      <tr key={feature._id} className={`border-b hover:bg-muted/20 ${
                        index % 2 === 0 ? 'bg-muted/10' : ''
                      }`}>
                        <td className="p-4 font-medium">
                          {feature.name}
                        </td>
                        {plans.map((plan) => {
                          const featureValue = getPlanFeatureValue(plan, feature._id);
                          return (
                            <td key={`${plan._id}-${feature._id}`} className="p-4 text-center">
                              {featureValue !== null ? (
                                featureValue.trim() ? (
                                  <span className="text-sm font-medium">{featureValue}</span>
                                ) : (
                                  <Check className="w-5 h-5 text-green-600 mx-auto" />
                                )
                              ) : (
                                <X className="w-5 h-5 text-red-500 mx-auto" />
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              {/* Mobile Cards */}
              <div className="md:hidden space-y-6">
                {plans.map((plan) => (
                  <div key={plan._id} className={`rounded-xl border p-4 ${
                    plan.popular ? 'border-primary/30 bg-primary/5' : 'border-border'
                  }`}>
                    <div className="text-center mb-4">
                      {plan.popular && (
                        <div className="text-xs text-primary font-bold mb-2 flex items-center justify-center gap-1">
                          <Star className="w-3 h-3 fill-current" />
                          Popular
                        </div>
                      )}
                      <h3 className="font-bold text-lg">{plan.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        ₹{isYearly ? plan.finalYearlyPrice.toLocaleString() : plan.finalMonthlyPrice.toLocaleString()}
                      </p>
                    </div>
                    <div className="space-y-3">
                      {allFeatures.map((feature) => {
                        const featureValue = getPlanFeatureValue(plan, feature._id);
                        return (
                          <div key={feature._id} className="flex items-center justify-between py-2 border-b border-muted/30 last:border-0">
                            <span className="text-sm font-medium flex-1 pr-2">{feature.name}</span>
                            <div className="flex-shrink-0">
                              {featureValue !== null ? (
                                featureValue.trim() ? (
                                  <span className="text-xs bg-green-50 text-green-800 px-2 py-1 rounded">{featureValue}</span>
                                ) : (
                                  <Check className="w-4 h-4 text-green-600" />
                                )
                              ) : (
                                <X className="w-4 h-4 text-red-500" />
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Add-ons Section */}
          {addons.length > 0 && (
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">
                  Unlock the full potential with Add-ons
                </h2>
                <p className="text-muted-foreground">
                  Enhance your plan with powerful add-ons
                </p>
              </div>
              
              <div className={`grid gap-6 ${addons.length === 1 ? 'grid-cols-1 max-w-md mx-auto' : addons.length === 2 ? 'grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'}`}>
                {addons.map((addon) => (
                  <div
                    key={addon._id}
                    className={`group rounded-xl border border-border bg-card/30 backdrop-blur-sm p-6 hover:border-primary/50 transition-all duration-300 hover:scale-105 hover:shadow-lg ${addon.popular ? 'ring-2 ring-primary/20 border-primary/30' : ''}`}
                  >
                    {addon.popular && (
                      <div className="flex justify-center mb-3">
                        <div className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                          <Star className="w-3 h-3 fill-current" />
                          Popular
                        </div>
                      </div>
                    )}
                    
                    <div className="mb-4">
                      <h3 className="font-semibold text-lg mb-2">{addon.name}</h3>
                      <div 
                        className="text-sm text-muted-foreground leading-relaxed line-clamp-3"
                        dangerouslySetInnerHTML={{ __html: sanitizeHtml(addon.description) }}
                      />
                    </div>
                    
                    <div className="space-y-3">
                      <div className="space-y-2">
                        {(isYearly ? addon.yearlyPriceDiscount : addon.monthlyPriceDiscount) > 0 && (
                          <div className="flex justify-start">
                            <div className="bg-gradient-to-r from-red-500 to-red-600 text-white px-2 py-1 rounded-full text-xs font-bold animate-pulse">
                              <Sparkles className="w-3 h-3 inline mr-1" />
                              SAVE {Math.round(((isYearly ? addon.yearlyPriceDiscount : addon.monthlyPriceDiscount) / (isYearly ? addon.yearlyPrice : addon.monthlyPrice)) * 100)}%
                            </div>
                          </div>
                        )}
                        
                        {(isYearly ? addon.yearlyPriceDiscount : addon.monthlyPriceDiscount) > 0 && (
                          <div className="text-sm text-muted-foreground line-through">
                            ₹{isYearly ? addon.yearlyPrice.toLocaleString() : addon.monthlyPrice.toLocaleString()}
                          </div>
                        )}
                        
                        <div className="flex items-baseline gap-1">
                          <span className="text-2xl font-bold text-primary">
                            ₹{isYearly ? addon.finalYearlyPrice.toLocaleString() : addon.finalMonthlyPrice.toLocaleString()}
                          </span>
                          <span className="text-muted-foreground text-sm">/{isYearly ? 'year' : 'month'}</span>
                        </div>
                        
                        <div className="text-xs text-muted-foreground bg-muted/30 px-2 py-1 rounded inline-block">
                          + GST
                        </div>
                      </div>
                      
                      <button
                        onClick={() => {
                          router.push(`/plan/addon?addonId=${addon._id}&billing=${isYearly ? 'yearly' : 'monthly'}`);
                        }}
                        className={`w-full py-2 px-4 rounded-lg transition-all duration-300 text-sm font-medium flex items-center justify-center gap-2 ${
                          addon.popular 
                            ? 'bg-gradient-to-r from-primary to-primary/80 text-primary-foreground hover:shadow-lg hover:shadow-primary/25' 
                            : 'border border-primary/30 text-primary hover:bg-primary/10 group-hover:border-primary/50'
                        }`}
                      >
                        <Package className="w-4 h-4" />
                        Add to Plan
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* WhatsApp Integration Section */}
      <section className="py-20 md:py-32 relative overflow-hidden bg-gradient-to-br from-primary/5 to-secondary/10">
        <div className="absolute inset-0 bg-grid-slate-900/[0.02] bg-[30px_30px]"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 bg-green-500/10 text-green-600 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <MessageSquare className="w-4 h-4" />
              WhatsApp Integration
            </div>
            <h2 className="text-3xl md:text-5xl font-bold font-headline mb-6">
              Automate Clinic's All Communication On WhatsApp
            </h2>
            <p className="text-xl text-muted-foreground">
              Streamline your clinic's communication with automated WhatsApp messaging
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {/* Features Card */}
            <div className="lg:col-span-2 rounded-2xl border border-border bg-card/50 backdrop-blur-sm p-8">
              <div className="flex items-center gap-3 mb-6">
                <Zap className="w-8 h-8 text-primary" />
                <h3 className="text-2xl font-bold">Features</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {pricingData.whatsapp.features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                      <Check className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">{feature.title}</h4>
                      <p className="text-sm text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Benefits & Integration */}
            <div className="space-y-6">
              <div className="rounded-2xl border border-border bg-card/50 backdrop-blur-sm p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Check className="w-6 h-6 text-primary" />
                  Benefits
                </h3>
                <ul className="space-y-3">
                  {pricingData.whatsapp.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-primary"></div>
                      <span className="text-sm">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-border bg-card/50 backdrop-blur-sm p-6">
                <h3 className="text-xl font-bold mb-4">🛠️ Integration</h3>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p>Official WhatsApp Cloud API</p>
                  <p>Compatible with POS & Billing</p>
                  <p>Pay-per-message billing</p>
                </div>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="mt-12 rounded-2xl border border-border bg-gradient-to-r from-primary/10 via-card/50 to-secondary/10 backdrop-blur-sm p-8 max-w-4xl mx-auto">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold flex items-center justify-center gap-2">
                <ChartNoAxesColumnIncreasing className="w-6 h-6 text-primary" />
                ⚡ Results
              </h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-center">
              {pricingData.whatsapp.results.map((result, index) => (
                <div key={index}>
                  <p className="text-2xl font-bold text-primary mb-2">{result.value}</p>
                  <p className="text-muted-foreground">{result.label}</p>
                </div>
              ))}
            </div>
            
            <div className="text-center mt-6">
              <p className="font-semibold text-lg">
                WhatsApp automation = more revenue + better patient experience
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold font-headline mb-4">Need a custom plan?</h2>
          <p className="text-muted-foreground mb-8">Speak to our team to get a custom plan for your practice</p>
          <button 
            onClick={() => user ? toast({ title: "Info", description: "Contact support for custom plan" }) : setShowLoginPopup(true)}
            className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground px-8 py-4 rounded-xl font-medium hover:shadow-lg hover:shadow-primary/25 transition-all duration-300"
          >
            Schedule a Call
          </button>
        </div>
      </section>
      
      {!user && (
        <LoginPopup 
          isOpen={showLoginPopup} 
          onClose={() => setShowLoginPopup(false)}
          onSuccess={() => {
            window.location.reload();
          }}
        />
      )}
    </div>
  );
}