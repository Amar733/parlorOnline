
"use client";

import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";
import { useBookAppointment } from "@/hooks/use-book-appointment";
import { BookAppointmentModal } from "@/components/book-appointment-modal";

export function AppointmentForm() {
  const { isOpen, openModal, closeModal } = useBookAppointment();

  return (
    <>
      <div className="text-center py-12">
        <h2 className="text-3xl font-bold mb-4">Ready to Schedule a Meeting?</h2>
        <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
          Book a consultation with our team. We're here to discuss your needs and help you get started.
        </p>
        <Button size="lg" onClick={openModal} className="px-8 py-3">
          <Calendar className="mr-2 h-5 w-5" />
          Schedule Meeting
        </Button>
      </div>
      
      <BookAppointmentModal isOpen={isOpen} onClose={closeModal} />
    </>
  );
}
