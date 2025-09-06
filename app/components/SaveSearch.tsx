'use client';

import { useEffect, useMemo, useState } from 'react';

type SavedSearch = {
  id: string;
  query: string;
  createdAt: number;
};

export default function SaveSearch() {
  const [saved, setSaved] = useState<SavedSearch[]>([]);
  const [alertsEnabled, setAlertsEnabled] = useState<boolean>(false);
  const [message, setMessage] = useState<string>("");

  const storageKey = 'buyer:savedSearches';
  const alertsKey = 'buyer:alertsEnabled';

  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) setSaved(JSON.parse(raw));
      const a = localStorage.getItem(alertsKey);
      if (a) setAlertsEnabled(a === 'true');
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(saved));
    } catch {}
  }, [saved]);

  useEffect(() => {
    try {
      localStorage.setItem(alertsKey, alertsEnabled ? 'true' : 'false');
    } catch {}
  }, [alertsEnabled]);

  const currentQuery = useMemo(() => {
    if (typeof window === 'undefined') return '';
    return window.location.search || '?all=true';
  }, []);

  function saveCurrent() {
    const id = String(Date.now());
    const next = [{ id, query: currentQuery, createdAt: Date.now() }, ...saved].slice(0, 10);
    setSaved(next);
    flash('Search saved');
  }

  function toggleAlerts() {
    setAlertsEnabled((v) => !v);
    flash(!alertsEnabled ? 'Alerts enabled' : 'Alerts disabled');
  }

  function flash(text: string) {
    setMessage(text);
    setTimeout(() => setMessage(""), 1800);
  }

  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-3">
      <button
        onClick={saveCurrent}
        className="inline-flex items-center justify-center rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
      >
        Save search
      </button>
      <button
        onClick={toggleAlerts}
        className={`inline-flex items-center justify-center rounded-md px-3 py-2 text-sm font-medium ${
          alertsEnabled
            ? 'bg-green-600 text-white hover:bg-green-700'
            : 'border border-green-300 text-green-700 bg-white hover:bg-green-50'
        }`}
      >
        {alertsEnabled ? 'Alerts enabled' : 'Enable alerts'}
      </button>
      <span className="text-xs text-gray-500">Saved: {saved.length}</span>
      {message && (
        <span className="text-xs text-green-700">{message}</span>
      )}
    </div>
  );
}


