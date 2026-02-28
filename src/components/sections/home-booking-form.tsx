"use client";

import React, { useState, useEffect } from "react";
import { format } from "date-fns";
import { useTrackedRouter } from "@/hooks/use-tracked-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Calendar, CalendarIcon, CheckCircle, ChevronDown } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarPicker } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { API_BASE_URL } from "@/lib/config";
import { trackEvent } from "@/lib/gtm";


interface BookingDetails {
  fullName: string;
  email: string;
  phone: string;
  date: Date;
  time: string;
  notes: string;
}

export function HomeBookingForm() {
  const router = useTrackedRouter();
  const [timeSlots, setTimeSlots] = useState<string[]>([]);
  const [allSlots, setAllSlots] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  const [bookingDetails, setBookingDetails] = useState<BookingDetails>({
    fullName: "",
    email: "",
    phone: "",
    date: new Date(),
    time: "",
    notes: "",
  });



  const fetchTimeSlots = async (date: string) => {
    try {
      const response = await fetch(`https://apis.99clinix.com/api/appointment-booking/get-available-timeslot?date=${date}`);
      const data = await response.json();
      if (data.success) {
        setTimeSlots(data.data.availableSlots);
        setAllSlots(data.data.allSlots);
      }
    } catch (err) {
      setTimeSlots([]);
      setAllSlots([]);
    }
  };

  const handleInputChange = (name: string, value: string) => {
    if (name === "date") {
      const newDate = new Date(value);
      setBookingDetails(prev => ({
        ...prev,
        date: newDate,
        time: ""
      }));
      fetchTimeSlots(format(newDate, "yyyy-MM-dd"));
    } else {
      setBookingDetails(prev => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  useEffect(() => {
    fetchTimeSlots(format(bookingDetails.date, "yyyy-MM-dd"));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const nameParts = bookingDetails.fullName.trim().split(/\s+/);
      const firstName = nameParts[0] || "";
      const lastName = nameParts.slice(1).join(" ") || "";

      const appointmentData = {
        patientFirstName: firstName,
        patientLastName: lastName,
        patientContact: bookingDetails.phone,
        patientEmail: bookingDetails.email,
        date: format(bookingDetails.date, 'yyyy-MM-dd'),
        time: bookingDetails.time,
        notes: bookingDetails.notes,
      };

      const response = await fetch('https://apis.99clinix.com/api/appointment-booking/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(appointmentData),
      });

      if (response.ok) {
        // Track successful appointment booking
        trackEvent.appointmentRequest('home_form');
        if (typeof window !== 'undefined') {
          window.dataLayer = window.dataLayer || [];
          window.dataLayer.push({
            event: 'appointment_booked',
            appointment_date: format(bookingDetails.date, 'yyyy-MM-dd'),
            appointment_time: bookingDetails.time,
          });
          window.gtag?.('event', 'appointment_booked', {
            event_category: 'engagement',
            event_label: `${format(bookingDetails.date, 'yyyy-MM-dd')} ${bookingDetails.time}`,
          });
          window.fbq?.('track', 'Schedule');
          console.log('✅ Appointment booked event tracked:', {
            date: format(bookingDetails.date, 'yyyy-MM-dd'),
            time: bookingDetails.time
          });
        }
        router.push(`/thank-you?date=${format(bookingDetails.date, "MMM dd, yyyy")}&time=${bookingDetails.time}&email=${bookingDetails.email}`);
      } else {
        const errorData = await response.json();
        if (errorData.message === 'This time slot is already booked') {
          const bookedTime = bookingDetails.time;
          setBookingDetails(prev => ({ ...prev, time: "" }));
          fetchTimeSlots(format(bookingDetails.date, 'yyyy-MM-dd'));
          throw new Error(`The ${bookedTime} slot has been booked by someone else. Please select a different time slot.`);
        }
        throw new Error(errorData.message || 'Failed to schedule meeting');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to schedule meeting. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setBookingDetails({
      fullName: "",
      email: "",
      phone: "",
      date: new Date(),
      time: "",
      notes: "",
    });
    setBookingSuccess(false);
    setError(null);
  };



  if (bookingSuccess) {
    return null;
  }

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>Ready to Schedule a Meeting?</CardTitle>
        <p className="text-muted-foreground">
          Book a consultation with our team. We're here to discuss your needs and help you get started.
        </p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          )}

          <div>
            <Label htmlFor="fullName">Full Name *</Label>
            <Input
              id="fullName"
              value={bookingDetails.fullName}
              onChange={(e) => handleInputChange("fullName", e.target.value)}
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                value={bookingDetails.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                placeholder="Enter your email"
                required
              />
            </div>
            <div>
              <Label htmlFor="phone">Phone *</Label>
              <Input
                id="phone"
                type="tel"
                value={bookingDetails.phone}
                onChange={(e) => {
                  const value = e.target.value.replace(/[^0-9+\-\s()]/g, '');
                  handleInputChange("phone", value);
                }}
                placeholder="Enter your phone number"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="date">Date *</Label>
              <Popover open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
                <PopoverTrigger asChild>
                  <Button
                    variant={"outline"}
                    className={cn(
                      "w-full justify-between text-left font-normal",
                      !bookingDetails.date && "text-muted-foreground"
                    )}
                  >
                    {bookingDetails.date ? (
                      format(bookingDetails.date, "MMM dd, yy")
                    ) : (
                      <span>Pick a date</span>
                    )}
                    <CalendarIcon className="h-4 w-4 opacity-50" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <CalendarPicker
                    mode="single"
                    selected={bookingDetails.date}
                    onSelect={(date) => {
                      if (date) {
                        handleInputChange("date", date.toISOString());
                        setIsCalendarOpen(false);
                      }
                    }}
                    disabled={(date) =>
                      date < new Date(new Date().setHours(0, 0, 0, 0))
                    }
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
            <div>
              <Label htmlFor="time">Time *</Label>
              <Select value={bookingDetails.time} onValueChange={(value) => handleInputChange("time", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select Time" />
                </SelectTrigger>
                <SelectContent>
                  {allSlots.length > 0 ? (
                    allSlots.map((slot) => {
                      const isAvailable = timeSlots.includes(slot);
                      return (
                        <SelectItem key={slot} value={slot} disabled={!isAvailable}>
                          {slot} {!isAvailable ? '(Booked)' : ''}
                        </SelectItem>
                      );
                    })
                  ) : (
                    <SelectItem value="no-slots" disabled>
                      No slots available for selected date
                    </SelectItem>
                  )}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label htmlFor="notes">Additional Notes (Optional)</Label>
            <Textarea
              id="notes"
              value={bookingDetails.notes}
              onChange={(e) => handleInputChange("notes", e.target.value)}
              placeholder="Tell us about your project or what you'd like to discuss..."
              rows={3}
            />
          </div>

          <Button type="submit" disabled={isSubmitting} className="w-full" size="lg">
            {isSubmitting ? "Scheduling..." : "Schedule Meeting"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}