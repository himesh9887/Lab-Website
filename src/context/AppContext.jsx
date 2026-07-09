import { useMemo, useState } from 'react';
import labData from '@/data/labData.json';
import { AppContext } from '@/context/AppContextBase.js';

export function AppProvider({ children }) {
  const [preferredBranch, setPreferredBranch] = useState(labData.branches[0].name);
  const [appointmentDraft, setAppointmentDraft] = useState({
    service: labData.services[0].title,
    package: labData.packages[0].name
  });

  const value = useMemo(
    () => ({
      labData,
      preferredBranch,
      setPreferredBranch,
      appointmentDraft,
      setAppointmentDraft
    }),
    [appointmentDraft, preferredBranch]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
