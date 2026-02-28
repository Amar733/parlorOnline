"use client";

import React, { createContext, useContext, useState } from "react";
import { BookAppointmentModal } from "@/components/book-appointment-modal";

interface BookAppointmentContextType {
  isOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
}

const BookAppointmentContext = createContext<BookAppointmentContextType | undefined>(undefined);

export function BookAppointmentProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  return (
    <BookAppointmentContext.Provider value={{ isOpen, openModal, closeModal }}>
      {children}
      <BookAppointmentModal isOpen={isOpen} onClose={closeModal} />
    </BookAppointmentContext.Provider>
  );
}

export function useBookAppointment() {
  const context = useContext(BookAppointmentContext);
  if (context === undefined) {
    throw new Error("useBookAppointment must be used within a BookAppointmentProvider");
  }
  return context;
}