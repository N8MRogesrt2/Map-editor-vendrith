export interface CombinedStateRevisionOwner {
  readonly mapId: string;
  readonly sessionId: string;
  readonly localGeneration: number;
  readonly authoritative: Readonly<{ epoch: string; revision: number }>;
}
export function createCombinedStateRevisionOwner(input: { mapId: string; sessionId: string; epoch: string; revision?: number }): CombinedStateRevisionOwner;
