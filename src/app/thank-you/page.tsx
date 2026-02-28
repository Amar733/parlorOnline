"use client";

import { useSearchParams } from "next/navigation";
import { useTrackedRouter } from "@/hooks/use-tracked-router";
import { CheckCircle, Calendar, Clock, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function ThankYouPage() {
  const router = useTrackedRouter();
  const searchParams = useSearchParams();
  
  const date = searchParams.get("date");
  const time = searchParams.get("time");
  const email = searchParams.get("email");

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-b from-background to-muted/20">
      <Card className="max-w-2xl w-full p-8 text-center">
        <CheckCircle className="h-20 w-20 text-green-500 mx-auto mb-6" />
        
        <h1 className="text-4xl font-bold text-green-600 mb-4">
          Appointment Scheduled!
        </h1>
        
        <p className="text-lg text-muted-foreground mb-8">
          Your appointment has been successfully booked. We look forward to meeting with you!
        </p>

        {(date || time || email) && (
          <div className="bg-muted/50 rounded-lg p-6 mb-8 space-y-3">
            {date && (
              <div className="flex items-center justify-center gap-2 text-foreground">
                <Calendar className="h-5 w-5" />
                <span className="font-medium">{date}</span>
              </div>
            )}
            {time && (
              <div className="flex items-center justify-center gap-2 text-foreground">
                <Clock className="h-5 w-5" />
                <span className="font-medium">{time}</span>
              </div>
            )}
            {/* {email && (
              <div className="flex items-center justify-center gap-2 text-muted-foreground text-sm">
                <Mail className="h-4 w-4" />
                <span>Confirmation sent to {email}</span>
              </div>
            )} */}
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button onClick={() => router.push("/")} size="lg">
            Back to Home
          </Button>
          <Button onClick={() => router.push("/#book-appointment")} variant="outline" size="lg">
            Book Another
          </Button>
        </div>
      </Card>
    </div>
  );
}
