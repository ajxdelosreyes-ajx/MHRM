import { useMemo, useState } from "react";
import { daysBetween, toDate } from "@/utils/budgetUtils";

export function useCalendarRange() {
  const [startDate, setStartDate] = useState<string | null>(null);
  const [endDate, setEndDate] = useState<string | null>(null);

  const markedDates = useMemo(() => {
    const marks: Record<string, any> = {};

    if (startDate && endDate) {
      const dates = daysBetween(startDate, endDate);

      dates.forEach((d, i) => {
        if (i === 0) {
          marks[d] = {
            startingDay: true,
            endingDay: false,
            color: "#4F46E5",
            textColor: "#fff",
          };
        } else if (i === dates.length - 1) {
          marks[d] = {
            endingDay: true,
            color: "#4F46E5",
            textColor: "#fff",
          };
        } else {
          marks[d] = {
            color: "#A5B4FC",
            textColor: "#111827",
          };
        }
      });
    } else if (startDate) {
      marks[startDate] = {
        startingDay: true,
        endingDay: true,
        color: "#4F46E5",
        textColor: "#fff",
      };
    }

    return marks;
  }, [startDate, endDate]);

  const onDayPress = (day: { dateString: string }) => {
    const selected = day.dateString;

    if (!startDate || endDate) {
      setStartDate(selected);
      setEndDate(null);
      return;
    }

    if (toDate(selected) < toDate(startDate)) {
      setStartDate(selected);
      return;
    }

    setEndDate(selected);
  };

  const clearRange = () => {
    setStartDate(null);
    setEndDate(null);
  };

  return {
    startDate,
    endDate,
    setStartDate,
    setEndDate,
    markedDates,
    onDayPress,
    clearRange,
  };
}