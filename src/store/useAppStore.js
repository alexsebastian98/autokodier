import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { codeNote, fetchStats } from '../services/api';
import { mockHistory } from '../data/mockHistory';
import { truncate } from '../utils/formatters';

const initialStats = {
  coded_today: 0,
  avg_confidence: 0,
  top_categories: [],
  time_saved_minutes: 0,
};

const useAppStore = create(
  persist(
    (set, get) => ({
      note: '',
      suggestions: [],
      acceptedCodes: [],
      isCoding: false,
      lastProcessing: {
        processingTimeMs: 0,
        tokenCount: 0,
      },
      stats: initialStats,
      history: mockHistory,
      language: 'en',

      setNote: (note) => set({ note }),

      loadExample: (noteText) =>
        set({
          note: noteText,
          suggestions: [],
          acceptedCodes: [],
          lastProcessing: { processingTimeMs: 0, tokenCount: 0 },
        }),

      codeCurrentNote: async () => {
        const { note, history } = get();
        if (!note.trim()) {
          return { ok: false, reason: 'empty' };
        }

        set({ isCoding: true, acceptedCodes: [] });

        try {
          const response = await codeNote(note, 'de');
          const topSuggestion = response.suggestions[0];

          const newHistoryEntry = {
            id: `live-${Date.now()}`,
            timestamp: new Date().toISOString(),
            notePreview: truncate(note, 60),
            topCode: topSuggestion?.code ?? 'N/A',
            topDescription: topSuggestion?.description ?? 'No suggestion',
            confidence: topSuggestion?.confidence ?? 0,
            category: topSuggestion?.category ?? 'Uncategorized',
            status: 'Pending',
          };

          set({
            suggestions: response.suggestions,
            lastProcessing: {
              processingTimeMs: response.processing_time_ms,
              tokenCount: response.token_count,
            },
            history: [newHistoryEntry, ...history].slice(0, 100),
          });

          return { ok: true };
        } catch (error) {
          return {
            ok: false,
            reason: error?.message ?? 'request_failed',
          };
        } finally {
          set({ isCoding: false });
        }
      },

      acceptCode: (candidate) => {
        const { acceptedCodes, history } = get();
        const exists = acceptedCodes.some((item) => item.code === candidate.code);

        if (exists) {
          return false;
        }

        const updatedHistory = history.map((entry) => {
          if (entry.status === 'Pending' && entry.topCode === candidate.code) {
            return { ...entry, status: 'Accepted' };
          }
          return entry;
        });

        set({
          acceptedCodes: [...acceptedCodes, candidate],
          history: updatedHistory,
        });

        return true;
      },

      removeAcceptedCode: (code) => {
        set((state) => ({
          acceptedCodes: state.acceptedCodes.filter((item) => item.code !== code),
        }));
      },

      clearAcceptedCodes: () => set({ acceptedCodes: [] }),

      setLanguage: (lang) => set({ language: lang }),

      refreshStats: async () => {
        try {
          const stats = await fetchStats();
          set({ stats });
          return true;
        } catch (_error) {
          return false;
        }
      },
    }),
    {
      name: 'autokodier-session',
      storage: createJSONStorage(() => sessionStorage),
      partialize: (state) => ({
        note: state.note,
        history: state.history,
        acceptedCodes: state.acceptedCodes,
        stats: state.stats,
        language: state.language,
      }),
    },
  ),
);

export default useAppStore;
