'use client';

import { useState } from 'react';
import type { CalendarEventInput } from '@/lib/native/calendar-ics';
import { addVaccineDueToCalendar } from '@/lib/native/calendar-native';
import { RESULTS_CALENDAR_ACTION_CLASS } from '@/lib/reminders/reminder-ui-layout';

type ResultsCalendarActionsProps = {
  event: CalendarEventInput;
  addLabel: string;
  addedLabel: string;
  language: 'en' | 'ar';
};

export function ResultsCalendarActions({
  event,
  addLabel,
  addedLabel,
  language,
}: ResultsCalendarActionsProps) {
  const [status, setStatus] = useState<string | null>(null);

  const handleAdd = async () => {
    setStatus(null);
    const result = await addVaccineDueToCalendar(event);
    if (result === 'cancelled') return;
    if (result === 'failed') {
      setStatus(language === 'ar' ? 'تعذّر إضافة الحدث.' : 'Could not add event.');
      return;
    }
    setStatus(addedLabel);
  };

  return (
    <div className={RESULTS_CALENDAR_ACTION_CLASS}>
      <button
        type="button"
        className="vaccine-checker-results-action vaccine-checker-reminder-secondary"
        onClick={() => void handleAdd()}
      >
        <span className="vaccine-checker-reminder-icon" aria-hidden="true">
          📅
        </span>
        {addLabel}
      </button>
      {status && (
        <p className="vaccine-checker-share-feedback vaccine-checker-reminder-feedback" role="status" aria-live="polite">
          {status}
        </p>
      )}
    </div>
  );
}
