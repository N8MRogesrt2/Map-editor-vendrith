/** Browser-local adapters for the first responsive editor shell. No hosted service is contacted. */
const PREFIX = 'vendrith-map-editor:v1:';
const read = <T,>(key: string): T | null => {
  try { const raw = localStorage.getItem(PREFIX + key); return raw ? JSON.parse(raw) as T : null; }
  catch { return null; }
};
const write = (key: string, value: unknown) => localStorage.setItem(PREFIX + key, JSON.stringify(value));

export function createLocalAdapters() {
  const persistenceAdapter = {
    async commit({ mapId, snapshot, expectedEpoch, expectedRevision }: { mapId: string; snapshot: unknown; expectedEpoch: string; expectedRevision: number }) {
      const current = read<{ epoch: string; revision: number; snapshot: unknown }>(`map:${mapId}`);
      if (current && (current.epoch !== expectedEpoch || current.revision !== expectedRevision)) return { ok: false, code: 'LOCAL_REVISION_CONFLICT' };
      const next = { epoch: expectedEpoch, revision: expectedRevision + 1, snapshot };
      write(`map:${mapId}`, next);
      return { ok: true, epoch: next.epoch, revision: next.revision };
    },
    async read({ mapId }: { mapId: string }) {
      const value = read<{ epoch: string; revision: number; snapshot: unknown }>(`map:${mapId}`);
      return value ? { ok: true, ...value } : { ok: false, code: 'LOCAL_SNAPSHOT_NOT_FOUND' };
    },
  };
  const recoveryAdapter = {
    async write({ mapId, journal }: { mapId: string; journal: unknown }) { write(`recovery:${mapId}`, journal); return { ok: true }; },
    async read({ mapId }: { mapId: string }) { const journal = read(`recovery:${mapId}`); return journal ? { ok: true, journal } : { ok: false, code: 'LOCAL_RECOVERY_NOT_FOUND' }; },
    async delete({ mapId }: { mapId: string }) { localStorage.removeItem(PREFIX + `recovery:${mapId}`); return { ok: true }; },
  };
  return { persistenceAdapter, recoveryAdapter };
}
