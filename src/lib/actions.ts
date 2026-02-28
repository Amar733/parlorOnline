"use server";

import { bookAppointment } from "@/lib/api";

export async function bookAppointmentAction(data: {
  patientName: string;
  patientEmail: string;
  doctorId: string;
  date: Date;
  timeSlotId: string;
  symptoms?: string;
}) {
    // Note: In a real app, you would perform server-side validation here.
    // We are trusting the client form validation for this mock app.
    
    try {
        const result = await bookAppointment({
            ...data,
            patientName: data.patientName,
            doctorId: data.doctorId,
            date: data.date,
            timeSlotId: data.timeSlotId,
        });

        if (!result.success) {
            return {
                type: 'error' as const,
                message: result.message
            };
        }
        return {
            type: 'success' as const,
            message: result.message
        };
    } catch (error) {
        console.error("Booking failed:", error);
        return {
            type: 'error' as const,
            message: "Failed to book appointment due to a server error."
        };
    }
}
