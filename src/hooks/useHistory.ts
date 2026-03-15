import { useState, useEffect } from 'react';

export interface HistorySession {
  id: string;
  timestamp: number;
  mode: string;
  transcript: string;
}

export function useHistory() {
  const [history, setHistory] = useState<HistorySession[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('accessable_history');
    if (stored) {
      try {
        const parsed: HistorySession[] = JSON.parse(stored);
        // Filter out items older than 7 days
        const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
        const validHistory = parsed.filter(item => item.timestamp > sevenDaysAgo);
        setHistory(validHistory);
        if (validHistory.length !== parsed.length) {
          localStorage.setItem('accessable_history', JSON.stringify(validHistory));
        }
      } catch (e) {
        console.error('Failed to parse history', e);
      }
    }
  }, []);

  const addSession = (session: Omit<HistorySession, 'id' | 'timestamp'>) => {
    const newSession: HistorySession = {
      ...session,
      id: crypto.randomUUID(),
      timestamp: Date.now(),
    };
    setHistory(prev => {
      const updated = [newSession, ...prev];
      localStorage.setItem('accessable_history', JSON.stringify(updated));
      return updated;
    });
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('accessable_history');
  };

  return { history, addSession, clearHistory };
}
