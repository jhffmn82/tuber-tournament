const memoryStore = new Map<string, unknown>();

export interface TournamentRecords {
  wins: number;
  matchesPlayed: number;
  finishersLanded: number;
  bestCombo: number;
}

const DEFAULT_RECORDS: TournamentRecords = {
  wins: 0,
  matchesPlayed: 0,
  finishersLanded: 0,
  bestCombo: 0,
};

export async function loadRecords(): Promise<TournamentRecords> {
  const storage = window.pillowfort?.storage;
  try {
    if (storage) {
      const raw = await Promise.race([
        storage.get<Partial<TournamentRecords>>('tuber_records'),
        new Promise<null>((resolve) => setTimeout(() => resolve(null), 400)),
      ]);
      if (raw && typeof raw === 'object') {
        return {
          wins: Number.isFinite(raw.wins) ? Number(raw.wins) : 0,
          matchesPlayed: Number.isFinite(raw.matchesPlayed) ? Number(raw.matchesPlayed) : 0,
          finishersLanded: Number.isFinite(raw.finishersLanded) ? Number(raw.finishersLanded) : 0,
          bestCombo: Number.isFinite(raw.bestCombo) ? Number(raw.bestCombo) : 0,
        };
      }
      return { ...DEFAULT_RECORDS };
    }
  } catch {
    // Fall back safely
  }

  try {
    const rawStr = window.localStorage.getItem('tuber_records');
    if (rawStr) {
      const parsed = JSON.parse(rawStr) as Partial<TournamentRecords>;
      return {
        wins: Number.isFinite(parsed.wins) ? Number(parsed.wins) : 0,
        matchesPlayed: Number.isFinite(parsed.matchesPlayed) ? Number(parsed.matchesPlayed) : 0,
        finishersLanded: Number.isFinite(parsed.finishersLanded) ? Number(parsed.finishersLanded) : 0,
        bestCombo: Number.isFinite(parsed.bestCombo) ? Number(parsed.bestCombo) : 0,
      };
    }
  } catch {
    const mem = memoryStore.get('tuber_records') as TournamentRecords | undefined;
    if (mem) return { ...mem };
  }
  return { ...DEFAULT_RECORDS };
}

export async function saveRecords(records: TournamentRecords): Promise<void> {
  memoryStore.set('tuber_records', { ...records });
  const storage = window.pillowfort?.storage;
  try {
    if (storage) {
      await storage.set('tuber_records', records);
      return;
    }
  } catch {
    // Ignore storage bridge errors
  }
  try {
    window.localStorage.setItem('tuber_records', JSON.stringify(records));
  } catch {
    // Sandbox iframe localStorage blocked; in-memory fallback already updated
  }
}

export function setTouchGamepad(controls: unknown | null): void {
  try {
    window.pillowfort?.gamepad?.setControls(controls);
  } catch {
    // No-op when running outside touch-gamepad runtime
  }
}
