"use client";

import { useState, useEffect } from "react";
import { useTrackedRouter } from "@/hooks/use-tracked-router";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, CreditCard, Package, CheckCircle } from "lucide-react";
import { BASE_URL } from "@/lib/config";
import { useToast } from "@/hooks/use-toast";
import { sanitizeHtml } from "@/lib/sanitize";

interface Subscription {
  _id: string;
  userId: {
    _id: string;
    name: string;
    email: string;
    phone: string;
  };
  pricingId: {
    _id: string;
    name: string;
    description: string;
    features: {
      featureId: string;
      value: string;
    }[];
  };
  packageName: string;
  price: number;
  startDate: string;
  endDate: string;
  status: string;
  paymentStatus: string;
  paymentId: string;
  planType: string;
  created_at: string;
  updated_at: string;
}

interface AddonSubscription {
  _id: string;
  userId: string;
  pricingId: {
    _id: string;
    name: string;
    description: string;
  };
  packageName: string;
  price: number;
  planType: string;
  paymentStatus: string;
  paymentId: string;
  startDate: string;
  endDate: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export default function SubscriptionPage() {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [addonSubscriptions, setAddonSubscriptions] = useState<AddonSubscription[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useTrackedRouter();
  const { toast } = useToast();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      router.push('/login');
      return;
    }
    
    fetchSubscription();
  }, [router]);

  const fetchSubscription = async () => {
    try {
      const userData = JSON.parse(localStorage.getItem('user') || '{}');
      const userId = userData.user._id || userData.user.id;
      
      const [subscriptionsResponse, addonResponse] = await Promise.all([
        fetch(`${BASE_URL}/api/subscriptions/user/${userId}`, {
          headers: { 'Authorization': `Bearer ${userData.token}` }
        }),
        fetch(`${BASE_URL}/api/addon-subscriptions/user/${userId}`)
      ]);
      
      if (subscriptionsResponse.ok) {
        const data = await subscriptionsResponse.json();
        setSubscriptions(data);
      }
      
      if (addonResponse.ok) {
        const addonData = await addonResponse.json();
        setAddonSubscriptions(addonData);
      }
    } catch (error) {
      toast({ title: "Error", description: "Failed to load subscription details", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  if (subscriptions.length === 0 && addonSubscriptions.length === 0) {
    return (
      <div className="min-h-screen bg-muted/20 py-8">
        <div className="container mx-auto px-4 max-w-2xl text-center">
          <h1 className="text-2xl font-bold mb-4">No Active Subscription</h1>
          <p className="text-muted-foreground mb-6">You don't have any active subscription.</p>
          <Button onClick={() => router.push('/pricing')}>
            View Plans
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/20 py-8">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <CheckCircle className="w-8 h-8 text-green-600" />
            <h1 className="text-3xl font-bold">Subscription Active</h1>
          </div>
          <p className="text-muted-foreground">Your plan is successfully activated</p>
        </div>

        <div className="space-y-6">
          {subscriptions.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold mb-4">My Plans</h2>
              <div className="grid gap-4">
                {subscriptions.map((subscription) => {
                  const isExpired = new Date(subscription.endDate) < new Date();
                  const isActive = subscription.status === 'Active' && !isExpired;
                  
                  return (
                    <Card key={subscription._id} className={`${
                      isActive ? 'border-green-200 bg-green-50/50' : 
                      isExpired ? 'border-red-200 bg-red-50/50' : 'border-gray-200'
                    }`}>
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <Package className="w-4 h-4 text-primary" />
                              <h3 className="font-semibold text-lg">{subscription.packageName}</h3>
                            </div>
                            <p className="text-sm text-muted-foreground capitalize">{subscription.planType} • ₹{subscription.price}</p>
                          </div>
                          <Badge className={`${
                            isActive ? 'bg-green-600' : 
                            isExpired ? 'bg-red-600' : 'bg-gray-600'
                          }`}>
                            {isExpired ? 'Expired' : subscription.status}
                          </Badge>
                        </div>
                      
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">Start:</span> {new Date(subscription.startDate).toLocaleDateString()}
                          </div>
                          <div>
                            <span className="text-muted-foreground">End:</span> {new Date(subscription.endDate).toLocaleDateString()}
                          </div>
                        </div>
                        
                        <div className="mt-2 text-xs text-muted-foreground">
                          Payment ID: {subscription.paymentId}
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          )}
          
          {addonSubscriptions.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold mb-4">My Add-ons</h2>
              <div className="grid gap-4">
                {addonSubscriptions.map((addon) => {
                  const isExpired = new Date(addon.endDate) < new Date();
                  const isActive = addon.status === 'Active' && !isExpired;
                  
                  return (
                    <Card key={addon._id} className={`${
                      isActive ? 'border-blue-200 bg-blue-50/50' : 
                      isExpired ? 'border-red-200 bg-red-50/50' : 'border-gray-200'
                    }`}>
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <CreditCard className="w-4 h-4 text-blue-600" />
                              <h3 className="font-semibold text-lg">{addon.packageName}</h3>
                            </div>
                            <p className="text-sm text-muted-foreground capitalize">{addon.planType} • ₹{addon.price}</p>
                          </div>
                          <Badge className={`${
                            isActive ? 'bg-blue-600' : 
                            isExpired ? 'bg-red-600' : 'bg-gray-600'
                          }`}>
                            {isExpired ? 'Expired' : addon.status}
                          </Badge>
                        </div>
                        
                        {addon.pricingId?.description && (
                          <div className="mb-3 p-3 bg-muted/30 rounded-lg">
                            <div 
                              className="text-sm text-muted-foreground leading-relaxed"
                              dangerouslySetInnerHTML={{ __html: sanitizeHtml(addon.pricingId.description) }}
                            />
                          </div>
                        )}
                        
                        <div className="grid grid-cols-2 gap-4 text-sm mb-2">
                          <div>
                            <span className="text-muted-foreground">Start:</span> {new Date(addon.startDate).toLocaleDateString()}
                          </div>
                          <div>
                            <span className="text-muted-foreground">End:</span> {new Date(addon.endDate).toLocaleDateString()}
                          </div>
                        </div>
                        
                        <div className="text-xs text-muted-foreground">
                          Payment ID: {addon.paymentId}
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          )}
        </div>
        
        <div className="flex gap-3 mt-6">
          {/* <Button onClick={() => router.push('/dashboard')} className="flex-1">
            Dashboard
          </Button> */}
          <Button className="flex-1"  variant="outline" onClick={() => router.push('/pricing')}>
            View Plans
          </Button>
        </div>
      </div>
    </div>
  );
}