/* eslint-disable react-hooks/set-state-in-effect -- Hydrates browser-only persisted state after the server render. */
'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { courses, initialOffer, site } from '@/lib/preview-data';
const Context = createContext(null);
const defaults = {
  courses,
  offer: initialOffer,
  enquiries: [],
  settings: {
    phone: site.phone,
    email: site.email,
    address: site.address
  }
};
export function PreviewProvider({
  children
}) {
  const [data, setData] = useState(defaults);
  const [ready, setReady] = useState(false);
  const [storageError, setStorageError] = useState('');
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('techjaguar-design-v1'));
      if (saved && Array.isArray(saved.courses) && Array.isArray(saved.enquiries) && saved.offer && saved.settings) setData(saved);
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) {
      try {
        localStorage.setItem('techjaguar-design-v1', JSON.stringify(data));
      } catch {
        setStorageError('Browser storage is unavailable. Changes last only for this session.');
      }
    }
  }, [data, ready]);
  return <Context.Provider value={{
    data,
    setData,
    ready,
    storageError
  }}>{children}</Context.Provider>;
}
export const usePreview = () => useContext(Context);
