import { useEffect, useRef } from 'react';

export function useEvidenceMcp(queryClips) {
  const queryRef = useRef(queryClips);
  queryRef.current = queryClips;

  useEffect(() => {
    if (!('modelContext' in navigator)) {
      return;
    }

    navigator.modelContext.registerTool({
      name: 'searchEvidenceClips',
      description: 'Query FPS telemetry and handcam clips by player',
      parameters: {
        type: 'object',
        properties: { player: { type: 'string' } },
      },
      readOnlyHint: true,
      execute: async ({ player }) => queryRef.current(player),
    });

    return () => navigator.modelContext.unregisterTool('searchEvidenceClips');
  }, []);
}
