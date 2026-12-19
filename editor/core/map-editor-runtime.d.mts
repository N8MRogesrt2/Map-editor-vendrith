export interface RuntimeRevisionOwner {
  readonly mapId: string;
  readonly sessionId: string;
  readonly localGeneration: number;
  readonly authoritative: Readonly<{ epoch: string; revision: number }>;
}
export interface MapEditorRuntimeOptions<TState> {
  initialState: TState;
  revisionOwner: RuntimeRevisionOwner;
  persistenceAdapter: unknown;
  recoveryAdapter: unknown;
  validateState: (state: TState) => void | Promise<void>;
  applyState?: (state: TState, metadata: Record<string, unknown>) => void | Promise<void>;
  sessionIdFactory: () => string;
}
export class MapEditorRuntime<TState = unknown> {
  static create<TState>(options: MapEditorRuntimeOptions<TState>): Promise<MapEditorRuntime<TState>>;
  readonly revisionOwner: RuntimeRevisionOwner;
  readonly currentState: TState;
  readonly canUndo: boolean;
  readonly canRedo: boolean;
  readonly isGestureActive: boolean;
  readonly lastPersistedGeneration: number;
  commit(state: TState, options?: unknown): Promise<unknown>;
  beginGesture(id: string): Promise<unknown>;
  updateGesture(id: string, state: TState): Promise<unknown>;
  commitGesture(id: string): Promise<unknown>;
  cancelGesture(id: string): Promise<unknown>;
  undo(): Promise<unknown>;
  redo(): Promise<unknown>;
  save(options?: { mode?: string; slotNumber?: number | null }): Promise<unknown>;
  load(options?: { mode?: string; slotNumber?: number | null; mapId?: string }): Promise<{ loaded: boolean; code?: string; state?: TState }>;
}
