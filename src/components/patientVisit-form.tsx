
"use client";

import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";
import { usePatientVisit } from "@/hooks/use-patient-visit";
import { BookAppointmentModal } from "@/components/patient-visit-modal";

export function AppointmentForm() {
  const { isOpen, openModal, closeModal } = usePatientVisit();

  return (
    <>
      <div className="text-center py-12">
        <h2 className="text-3xl font-bold mb-4">Ready to Book Your Appointment ?</h2>
        <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
          Schedule your consultation with our expert team. We're here to help you achieve your health and wellness goals.
        </p>
        <Button size="lg" onClick={openModal} className="px-8 py-3">
          <Calendar className="mr-2 h-5 w-5" />
          Book Appointment 
        </Button>
      </div>
      
      <BookAppointmentModal isOpen={isOpen} onClose={closeModal} />
    </>
  );
}



