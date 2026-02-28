"use client";

import React, { useState, useEffect } from "react";
import { format, isToday } from "date-fns";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useVariant } from "@/components/variant-provider";
import {
  Calendar,
  Clock,
  User,
  Phone,
  MapPin,
  FileText,
  CheckCircle,
  X,
  CalendarIcon,
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { API_BASE_URL } from "@/lib/config";
import { cn } from "@/lib/utils";

interface BookingDetails {
  firstName: string;
  lastName: string;
  contact: string;
  address: string;
  age: string;
  gender: string;
  serviceId: string;
  doctorId: string;
  date: Date;
  time: string;
  notes: string;
}

interface Service {
  id: string;
  name: string;
}

interface Doctor {
  _id: string;
  name: string;
}

interface BookAppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function BookAppointmentModal({
  isOpen,
  onClose,
}: BookAppointmentModalProps) {
  const { variant } = useVariant();
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [availableSlots, setAvailableSlots] = useState<{
    success: boolean;
    data: string[];
    meta?: {
      doctorId: string;
      date: string;
      totalSlots: number;
      bookedSlots: number;
      availableSlots: number;
    };
    slotsWithCapacity?: Array<{
      time: string;
      capacity: number;
      booked: number;
      available: number;
      isFull: boolean;
    }>;
  }>({ success: false, data: [] });
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [bookingDetails, setBookingDetails] = useState<BookingDetails>({
    firstName: "",
    lastName: "",
    contact: "",
    address: "",
    age: "",
    gender: "",
    serviceId: "",
    doctorId: "",
    date: new Date(),
    time: "",
    notes: "",
  });

  useEffect(() => {
    if (isOpen) {
      fetchInitialData();
    }
  }, [isOpen]);

  const fetchInitialData = async () => {
    setIsLoading(true);
    try {
      const servicesResponse = await fetch(
        `${API_BASE_URL.replace('/cms', '')}/services`
      );
      if (servicesResponse.ok) {
        const servicesData = await servicesResponse.json();
        setServices(servicesData);
      }
    } catch (err) {
      setError("Failed to load booking information");
    } finally {
      setIsLoading(false);
    }
  };

  const fetchAvailableSlots = React.useCallback(async () => {
    if (!bookingDetails.doctorId || !bookingDetails.date) {
      setAvailableSlots({ success: false, data: [] });
      return;
    }

    try {
      const dateStr = format(bookingDetails.date, "yyyy-MM-dd");
      const response = await fetch(
        `${API_BASE_URL.replace('/cms', '')}/timeslots/availability/${bookingDetails.doctorId}/${dateStr}`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch available slots");
      }

      const data = await response.json();

      if (data.success && data.data) {
        setAvailableSlots({
          success: true,
          data: data.data.availableSlots,
          meta: {
            doctorId: data.data.doctorId,
            date: data.data.date,
            totalSlots: data.data.totalSlots,
            bookedSlots: data.data.summary.booked,
            availableSlots: data.data.summary.available,
          },
          slotsWithCapacity: data.data.slotsWithCapacity,
        });
      } else {
        setAvailableSlots({ success: false, data: [] });
      }
    } catch (err) {
      setAvailableSlots({ success: false, data: [] });
    }
  }, [bookingDetails.doctorId, bookingDetails.date]);

  useEffect(() => {
    fetchAvailableSlots();
  }, [fetchAvailableSlots]);

  const fetchDoctorsByService = React.useCallback(async (serviceId: string) => {
    if (!serviceId) {
      setDoctors([]);
      return;
    }
    try {
      const response = await fetch(
        `${API_BASE_URL.replace('/cms', '')}/services/${serviceId}/doctors`
      );
      if (response.ok) {
        const doctorsData = await response.json();
        setDoctors(doctorsData);
      }
    } catch (err) {
      setDoctors([]);
    }
  }, []);

  const handleInputChange = React.useCallback(
    (name: string, value: string) => {
      if (name === "date") {
        const newDate = new Date(value);
        setBookingDetails((prev) => ({
          ...prev,
          date: newDate,
          time: "",
        }));
      } else if (name === "serviceId") {
        setBookingDetails((prev) => ({
          ...prev,
          serviceId: value,
          doctorId: "",
          time: "",
        }));
        fetchDoctorsByService(value);
      } else {
        setBookingDetails((prev) => ({
          ...prev,
          [name]: value,
          ...(name === "doctorId" ? { time: "" } : {}),
        }));
      }
    },
    [fetchDoctorsByService]
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const selectedService = services.find(
        (s) => s.id === bookingDetails.serviceId
      );
      const appointmentData = {
        patientFirstName: bookingDetails.firstName,
        patientLastName: bookingDetails.lastName,
        patientContact: bookingDetails.contact,
        patientAge: parseInt(bookingDetails.age, 10) || undefined,
        patientGender: bookingDetails.gender,
        patientAddress: bookingDetails.address,
        doctorId: bookingDetails.doctorId,
        service: selectedService?.name || "",
        serviceId: bookingDetails.serviceId,
        date: format(bookingDetails.date, "yyyy-MM-dd"),
        time: bookingDetails.time,
        notes: bookingDetails.notes,
        fileUrl: "",
      };

      const response = await fetch(
        `${API_BASE_URL.replace('/cms', '')}/patient-visits/book-patient`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(appointmentData),
        }
      );

      if (response.ok) {
        setBookingSuccess(true);
      } else {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to book appointment");
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to book appointment"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setBookingDetails({
      firstName: "",
      lastName: "",
      contact: "",
      address: "",
      age: "",
      gender: "",
      serviceId: "",
      doctorId: "",
      date: new Date(),
      time: "",
      notes: "",
    });
    setBookingSuccess(false);
    setError(null);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Calendar className="h-6 w-6" />
            Book Appointment
          </DialogTitle>
        </DialogHeader>
        {isLoading ? (
          <div className="space-y-4">
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-8 w-full" />
          </div>
        ) : bookingSuccess ? (
          <div className="text-center py-8">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-green-600 mb-2">
              Appointment Booked!
            </h3>
            <p className="text-muted-foreground mb-6">
              You will receive a confirmation shortly.
            </p>
            <div className="flex gap-4 justify-center">
              <Button onClick={resetForm}>Book Another</Button>
              <Button variant="outline" onClick={handleClose}>
                Close
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName">First Name *</Label>
                <Input
                  id="firstName"
                  value={bookingDetails.firstName}
                  onChange={(e) =>
                    handleInputChange("firstName", e.target.value)
                  }
                  required
                />
              </div>
              <div>
                <Label htmlFor="lastName">Last Name *</Label>
                <Input
                  id="lastName"
                  value={bookingDetails.lastName}
                  onChange={(e) =>
                    handleInputChange("lastName", e.target.value)
                  }
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="contact">Phone *</Label>
                <Input
                  id="contact"
                  type="tel"
                  value={bookingDetails.contact}
                  onChange={(e) => handleInputChange("contact", e.target.value)}
                  required
                />
              </div>
              <div>
                <Label htmlFor="age">Age *</Label>
                <Input
                  id="age"
                  type="number"
                  value={bookingDetails.age}
                  onChange={(e) => handleInputChange("age", e.target.value)}
                  required
                />
              </div>
              <div>
                <Label htmlFor="gender">Gender *</Label>
                <Select
                  value={bookingDetails.gender}
                  onValueChange={(value) => handleInputChange("gender", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Male">Male</SelectItem>
                    <SelectItem value="Female">Female</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="service">Service *</Label>
                <Select
                  value={bookingDetails.serviceId}
                  onValueChange={(value) =>
                    handleInputChange("serviceId", value)
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select Service" />
                  </SelectTrigger>
                  <SelectContent>
                    {services.map((service) => (
                      <SelectItem key={service.id} value={service.id}>
                        {service.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="doctor">Doctor *</Label>
                <Select
                  value={bookingDetails.doctorId}
                  onValueChange={(value) =>
                    handleInputChange("doctorId", value)
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select Doctor" />
                  </SelectTrigger>
                  <SelectContent>
                    {doctors.length > 0 ? (
                      doctors.map((doctor) => (
                        <SelectItem key={doctor._id} value={doctor._id}>
                          {doctor.name}
                        </SelectItem>
                      ))
                    ) : bookingDetails.serviceId ? (
                      <SelectItem key="no-doctors" value="no-doctors" disabled>
                        No doctors available for selected service
                      </SelectItem>
                    ) : (
                      <SelectItem
                        key="select-service"
                        value="select-service"
                        disabled
                      >
                        Please select a service first
                      </SelectItem>
                    )}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="date">Date *</Label>
                <div className="relative">
                  <Input
                    id="date"
                    type="date"
                    value={format(bookingDetails.date, "yyyy-MM-dd")}
                    onChange={(e) => handleInputChange("date", e.target.value)}
                    min={format(new Date(), "yyyy-MM-dd")}
                    required
                    className="pr-10 [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:right-0 [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:h-full [&::-webkit-calendar-picker-indicator]:cursor-pointer"
                  />
                  <CalendarIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                </div>
              </div>
              <div>
                <Label htmlFor="time">Time *</Label>
                <Select
                  value={bookingDetails.time}
                  onValueChange={(value) => handleInputChange("time", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select Time" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableSlots.success &&
                    availableSlots.slotsWithCapacity &&
                    availableSlots.slotsWithCapacity.length > 0 ? (
                      availableSlots.slotsWithCapacity.map((slot) => {
                        const isToday = format(bookingDetails.date, "yyyy-MM-dd") === format(new Date(), "yyyy-MM-dd");
                        const currentTime = new Date().toTimeString().slice(0, 5);
                        const isPastTime = isToday && slot.time <= currentTime;
                        const isDisabled = slot.isFull || isPastTime;
                        
                        return (
                          <SelectItem
                            key={slot.time}
                            value={slot.time}
                            disabled={isDisabled}
                          >
                            {slot.time}{" "}
                            {slot.isFull
                              ? "(Booked)"
                              : isPastTime
                              ? ""
                              : `(${slot.available} available)`}
                          </SelectItem>
                        );
                      })
                    ) : bookingDetails.doctorId && bookingDetails.date ? (
                      <SelectItem key="no-slots" value="no-slots" disabled>
                        No slots available for selected date
                      </SelectItem>
                    ) : (
                      <SelectItem
                        key="select-doctor-date"
                        value="select-doctor-date"
                        disabled
                      >
                        Please select doctor and date first
                      </SelectItem>
                    )}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="notes">Additional Notes</Label>
              <Textarea
                id="notes"
                value={bookingDetails.notes}
                onChange={(e) => handleInputChange("notes", e.target.value)}
                placeholder="Any additional information..."
              />
            </div>

            <div className="flex gap-4 justify-end">
              <Button type="button" variant="outline" onClick={handleClose}>
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Booking..." : "Book Appointment"}
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
