"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useTrackedRouter } from "@/hooks/use-tracked-router";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Check, CreditCard, User } from "lucide-react";
import { BASE_URL } from "@/lib/config";
import { useToast } from "@/hooks/use-toast";
import DOMPurify from "isomorphic-dompurify";

interface PricingPlan {
  _id: string;
  name: string;
  description: string;
  yearlyPrice: number;
  monthlyPrice: number;
  yearlyPriceDiscount: number;
  monthlyPriceDiscount: number;
  igst: number;
  cgst: number;
  sgst: number;
  finalYearlyPrice: number;
  finalMonthlyPrice: number;
  popular: boolean;
  features: {
    featureId: { name: string };
    value: string;
  }[];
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
}

interface UserDetails {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  gstNumber: string;
}

export default function CheckoutPage() {
  const searchParams = useSearchParams();
  const router = useTrackedRouter();
  const { toast } = useToast();
  
  const planId = searchParams.get('planId');
  const addonId = searchParams.get('addonId');
  const billingType = searchParams.get('billing') as 'yearly' | 'monthly';
  
  const [plan, setPlan] = useState<PricingPlan | null>(null);
  const [addon, setAddon] = useState<AddonPlan | null>(null);
  const isAddon = !!addonId;
  const [userDetails, setUserDetails] = useState<UserDetails>({
    id: '',
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    gstNumber: ''
  });
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      router.push('/login');
      return;
    }
    
    if (planId || addonId) {
      if (planId) {
        fetchPlan();
      } else if (addonId) {
        fetchAddon();
      }
      loadUserData();
    }
  }, [planId, router]);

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

  const loadUserData = () => {
    const userData = localStorage.getItem('user');
    if (userData) {
      const user = JSON.parse(userData).user;
      setUserDetails({
        id: user._id || user.id || '',
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        address: user.address || '',
        city: user.city || '',
        state: user.state || '',
        pincode: user.pincode || '',
        gstNumber: user.gstNumber || ''
      });
    }
  };

  const calculateTax = () => {
    const item = isAddon ? addon : plan;
    if (!item) return { igst: 0, cgst: 0, sgst: 0, total: 0 };
    
    const basePrice = billingType === 'yearly' ? item.finalYearlyPrice : item.finalMonthlyPrice;
    const isIntraState = userDetails.state === 'West Bengal';
    
    if (isIntraState) {
      const cgst = (basePrice * item.cgst) / 100;
      const sgst = (basePrice * item.sgst) / 100;
      return { igst: 0, cgst, sgst, total: basePrice + cgst + sgst };
    } else {
      const igst = (basePrice * item.igst) / 100;
      return { igst, cgst: 0, sgst: 0, total: basePrice + igst };
    }
  };

  const handlePayment = async () => {
    const item = isAddon ? addon : plan;
    if (!item) return;
    
    setProcessing(true);
    try {
      const taxCalc = calculateTax();
      const userData = JSON.parse(localStorage.getItem('user') || '{}');
      
      const endpoint = isAddon ? '/api/package-users/razorpay-create-order/addon-pricing' : '/api/package-users/razorpay-create-order';
      const body = {
        amount: Math.round(taxCalc.total * 100),
        planId: item._id,
        planName: item.name,
        billingType,
        userDetails,
        taxDetails: taxCalc
      };
      
      const response = await fetch(`${BASE_URL}${endpoint}`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${userData.token}`
        },
        body: JSON.stringify(body)
      });

      if (!response.ok) {
        throw new Error('Failed to create order');
      }
      
      const order = await response.json();
      
      const options = {
        key: 'rzp_live_Rg1ow1qUXRlpt9',
        amount: order.amount,
        currency: order.currency,
        name: '99clinix',
        description: `${item.name} - ${billingType} ${isAddon ? 'addon' : 'plan'}`,
        order_id: order.id,
        handler: async function (razorpayResponse: any) {
          try {
            const subscriptionData = isAddon ? {
              userId: userDetails.id,
              addonId: item._id,
              addonName: item.name,
              price: razorpayResponse.razorpay_amount ? razorpayResponse.razorpay_amount / 100 : order.amount / 100,
              paymentStatus: 'Paid',
              paymentId: razorpayResponse.razorpay_payment_id,
              planType: billingType
            } : {
              userId: userDetails.id,
              pricingId: item._id,
              packageName: item.name,
              price: razorpayResponse.razorpay_amount ? razorpayResponse.razorpay_amount / 100 : order.amount / 100,
              paymentStatus: 'Paid',
              paymentId: razorpayResponse.razorpay_payment_id,
              planType: billingType
            };
            
            const subscriptionEndpoint = isAddon ? '/api/addon-subscriptions' : '/api/subscriptions';
            await fetch(`${BASE_URL}${subscriptionEndpoint}`, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${userData.token}`
              },
              body: JSON.stringify(subscriptionData)
            });
            
            toast({ title: "Success", description: "Payment successful!" });
            router.push('/subscription');
          } catch (error) {
            toast({ title: "Warning", description: "Payment successful but subscription creation failed" });
            router.push('/subscription');
          }
        },
        prefill: {
          name: userDetails.name,
          email: userDetails.email,
          contact: userDetails.phone,
        },
        theme: { color: '#3399cc' },
      };
      
      const rzp = new (window as any).Razorpay(options);
      rzp.open();
    } catch (error) {
      toast({ title: "Error", description: "Payment failed", variant: "destructive" });
    } finally {
      setProcessing(false);
    }
  };

  if (loading || (!plan && !addon)) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  const item = isAddon ? addon : plan;
  if (!item) {
    return <div className="flex items-center justify-center min-h-screen">Item not found</div>;
  }

  const taxCalc = calculateTax();
  const basePrice = billingType === 'yearly' ? item.finalYearlyPrice : item.finalMonthlyPrice;

  return (
    <div className="min-h-screen bg-muted/20 py-4">
      <div className="container mx-auto px-4 max-w-3xl">
        <Button 
          variant="ghost" 
          onClick={() => router.back()}
          className="mb-4"
          size="sm"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Plans
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5" />
                Billing Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 p-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="name" className="text-sm">Full Name</Label>
                  <Input
                    id="name"
                    value={userDetails.name}
                    disabled
                    className="bg-muted/50 h-8 text-sm"
                  />
                </div>
                <div>
                  <Label htmlFor="phone" className="text-sm">Phone</Label>
                  <Input
                    id="phone"
                    value={userDetails.phone}
                    disabled
                    className="bg-muted/50 h-8 text-sm"
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="email" className="text-sm">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={userDetails.email}
                  disabled
                  className="bg-muted/50 h-8 text-sm"
                />
              </div>
              
              <div>
                <Label htmlFor="address" className="text-sm">Address</Label>
                <Input
                  id="address"
                  value={userDetails.address}
                  onChange={(e) => setUserDetails(prev => ({ ...prev, address: e.target.value }))}
                  required
                  className="h-8 text-sm"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="city" className="text-sm">City</Label>
                  <Input
                    id="city"
                    value={userDetails.city}
                    onChange={(e) => setUserDetails(prev => ({ ...prev, city: e.target.value }))}
                    required
                    className="h-8 text-sm"
                  />
                </div>
                <div>
                  <Label htmlFor="pincode" className="text-sm">Pincode</Label>
                  <Input
                    id="pincode"
                    value={userDetails.pincode}
                    onChange={(e) => setUserDetails(prev => ({ ...prev, pincode: e.target.value }))}
                    required
                    className="h-8 text-sm"
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="state" className="text-sm">State</Label>
                <Select value={userDetails.state} onValueChange={(value) => setUserDetails(prev => ({ ...prev, state: value }))}>
                  <SelectTrigger className="h-8 text-sm">
                    <SelectValue placeholder="Select State" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Andhra Pradesh">Andhra Pradesh</SelectItem>
                    <SelectItem value="Arunachal Pradesh">Arunachal Pradesh</SelectItem>
                    <SelectItem value="Assam">Assam</SelectItem>
                    <SelectItem value="Bihar">Bihar</SelectItem>
                    <SelectItem value="Chhattisgarh">Chhattisgarh</SelectItem>
                    <SelectItem value="Delhi">Delhi</SelectItem>
                    <SelectItem value="Goa">Goa</SelectItem>
                    <SelectItem value="Gujarat">Gujarat</SelectItem>
                    <SelectItem value="Haryana">Haryana</SelectItem>
                    <SelectItem value="Himachal Pradesh">Himachal Pradesh</SelectItem>
                    <SelectItem value="Jharkhand">Jharkhand</SelectItem>
                    <SelectItem value="Karnataka">Karnataka</SelectItem>
                    <SelectItem value="Kerala">Kerala</SelectItem>
                    <SelectItem value="Madhya Pradesh">Madhya Pradesh</SelectItem>
                    <SelectItem value="Maharashtra">Maharashtra</SelectItem>
                    <SelectItem value="Manipur">Manipur</SelectItem>
                    <SelectItem value="Meghalaya">Meghalaya</SelectItem>
                    <SelectItem value="Mizoram">Mizoram</SelectItem>
                    <SelectItem value="Nagaland">Nagaland</SelectItem>
                    <SelectItem value="Odisha">Odisha</SelectItem>
                    <SelectItem value="Punjab">Punjab</SelectItem>
                    <SelectItem value="Rajasthan">Rajasthan</SelectItem>
                    <SelectItem value="Sikkim">Sikkim</SelectItem>
                    <SelectItem value="Tamil Nadu">Tamil Nadu</SelectItem>
                    <SelectItem value="Telangana">Telangana</SelectItem>
                    <SelectItem value="Tripura">Tripura</SelectItem>
                    <SelectItem value="Uttar Pradesh">Uttar Pradesh</SelectItem>
                    <SelectItem value="Uttarakhand">Uttarakhand</SelectItem>
                    <SelectItem value="West Bengal">West Bengal</SelectItem>
                    <SelectItem value="Andaman and Nicobar Islands">Andaman and Nicobar Islands</SelectItem>
                    <SelectItem value="Chandigarh">Chandigarh</SelectItem>
                    <SelectItem value="Dadra and Nagar Haveli and Daman and Diu">Dadra and Nagar Haveli and Daman and Diu</SelectItem>
                    <SelectItem value="Jammu and Kashmir">Jammu and Kashmir</SelectItem>
                    <SelectItem value="Ladakh">Ladakh</SelectItem>
                    <SelectItem value="Lakshadweep">Lakshadweep</SelectItem>
                    <SelectItem value="Puducherry">Puducherry</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="gstNumber" className="text-sm">GST Number (Optional)</Label>
                <Input
                  id="gstNumber"
                  value={userDetails.gstNumber}
                  onChange={(e) => setUserDetails(prev => ({ ...prev, gstNumber: e.target.value }))}
                  placeholder="Enter GST number if applicable"
                  className="h-8 text-sm"
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="w-5 h-5" />
                Order Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 p-4">
              <div className="p-3 bg-muted/50 rounded-lg">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-semibold text-sm">{item.name}</h3>
                  {item.popular && <Badge className="text-xs">Popular</Badge>}
                </div>
                <div 
                  className="text-xs text-muted-foreground mb-2"
                  dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(item.description) }}
                />
                <div className="text-xs font-medium capitalize">{billingType} {isAddon ? 'Add-on' : 'Plan'}</div>
              </div>

              {!isAddon && plan?.features && (
                <div>
                  <h4 className="font-medium mb-1 text-sm">Included Features:</h4>
                  <div className="space-y-1">
                    {plan.features.slice(0, 2).map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs">
                        <Check className="w-3 h-3 text-green-600" />
                        <span>{feature.featureId.name}: {feature.value}</span>
                      </div>
                    ))}
                    {plan.features.length > 2 && (
                      <div className="text-xs text-muted-foreground">
                        +{plan.features.length - 2} more features
                      </div>
                    )}
                  </div>
                </div>
              )}

              <Separator />

              <div className="space-y-2">
                <div className="bg-muted/30 p-2 rounded-lg space-y-1">
                  <div className="flex justify-between text-xs">
                    <span>Original Price</span>
                    <span className="line-through text-muted-foreground">
                      ₹{(billingType === 'yearly' ? item.yearlyPrice : item.monthlyPrice).toLocaleString()}
                    </span>
                  </div>
                  
                  <div className="flex justify-between text-xs text-green-600">
                    <span>Discount</span>
                    <span>-₹{(billingType === 'yearly' ? item.yearlyPriceDiscount : item.monthlyPriceDiscount).toLocaleString()}</span>
                  </div>
                  
                  <Separator className="my-1" />
                  
                  <div className="flex justify-between font-medium text-sm">
                    <span>Discounted Price</span>
                    <span>₹{basePrice.toLocaleString()}</span>
                  </div>
                </div>
                
                {userDetails.state && (
                  <div className="bg-blue-50 p-2 rounded-lg space-y-1">
                    <div className="text-xs font-medium text-blue-800 mb-1">
                      Tax Calculation ({userDetails.state === 'West Bengal' ? 'Intra-state' : 'Inter-state'})
                    </div>
                    
                    {taxCalc.igst > 0 ? (
                      <div className="flex justify-between text-xs">
                        <span>IGST ({item.igst}%)</span>
                        <span>₹{taxCalc.igst.toFixed(2)}</span>
                      </div>
                    ) : (
                      <>
                        <div className="flex justify-between text-xs">
                          <span>CGST ({item.cgst}%)</span>
                          <span>₹{taxCalc.cgst.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span>SGST ({item.sgst}%)</span>
                          <span>₹{taxCalc.sgst.toFixed(2)}</span>
                        </div>
                      </>
                    )}
                    
                    <div className="flex justify-between text-xs font-medium pt-1 border-t border-blue-200">
                      <span>Total Tax</span>
                      <span>₹{(taxCalc.total - basePrice).toFixed(2)}</span>
                    </div>
                  </div>
                )}
                
                <Separator />
                
                <div className="bg-primary/10 p-2 rounded-lg">
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="font-bold text-sm">Final Amount</div>
                      <div className="text-xs text-muted-foreground">
                        You save ₹{(billingType === 'yearly' ? item.yearlyPriceDiscount : item.monthlyPriceDiscount).toLocaleString()}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-lg text-primary">
                        ₹{taxCalc.total.toFixed(2)}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        (incl. all taxes)
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <Button 
                onClick={handlePayment}
                disabled={processing || !userDetails.name || !userDetails.state}
                className="w-full"
                size="sm"
              >
                {processing ? "Processing..." : `Pay ₹${taxCalc.total.toFixed(2)}`}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}


