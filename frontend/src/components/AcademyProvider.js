'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';
const Context = createContext(null);
export function AcademyProvider({
  initialData,
  children
}) {
  const [data, setData] = useState(initialData);
  const refresh = useCallback(async () => {
    try {
      const response = await fetch('/api/academy', {
        cache: 'no-store'
      });
      if (!response.ok) throw new Error('Could not refresh academy data.');
      setData(await response.json());
    } catch {/* Retain the last server snapshot during a temporary network failure. */}
  }, []);
  useEffect(() => {
    const update = () => {
      if (document.visibilityState === 'visible') void refresh();
    };
    window.addEventListener('focus', update);
    window.addEventListener('academy-updated', update);
    document.addEventListener('visibilitychange', update);
    return () => {
      window.removeEventListener('focus', update);
      window.removeEventListener('academy-updated', update);
      document.removeEventListener('visibilitychange', update);
    };
  }, [refresh]);
  return <Context.Provider value={{
    data,
    refresh
  }}>{children}</Context.Provider>;
}
export function useAcademy() {
  return useContext(Context);
}
