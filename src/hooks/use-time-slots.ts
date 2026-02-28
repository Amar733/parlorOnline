import { useState, useEffect } from 'react';
import { format } from 'date-fns';

const globalRefreshCallbacks: Set<() => void> = new Set();

export function useTimeSlots(date: Date) {
  const [timeSlots, setTimeSlots] = useState<string[]>([]);
  const [allSlots, setAllSlots] = useState<string[]>([]);

  const fetchTimeSlots = async (dateStr: string) => {
    try {
      const response = await fetch(`https://apis.99clinix.com/api/appointment-booking/get-available-timeslot?date=${dateStr}`);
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

  const refreshTimeSlots = () => {
    fetchTimeSlots(format(date, 'yyyy-MM-dd'));
  };

  useEffect(() => {
    refreshTimeSlots();
    globalRefreshCallbacks.add(refreshTimeSlots);
    
    return () => {
      globalRefreshCallbacks.delete(refreshTimeSlots);
    };
  }, [date]);

  return { timeSlots, allSlots, refreshTimeSlots };
}

export const refreshAllTimeSlots = () => {
  globalRefreshCallbacks.forEach(callback => callback());
};