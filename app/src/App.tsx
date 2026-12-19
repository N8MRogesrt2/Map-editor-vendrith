import { useEffect, useMemo, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import { MapCanvas } from './MapCanvas';
import { MapEditorRuntime } from '../../editor/core/map-editor-runtime.mjs';
import { createCombinedStateRevisionOwner } from '../../editor/core/combined-state-revision.mjs';
import { validateMapObjectCollections } from '../../editor/core/map-object-contract.mjs';
import { createLocalAdapters } from './local-adapters';

type Tile = 'grass' | 'water' | 'dirt' | 'stone' | 'mud';
type EditorState = { document: { id: string; version: 1; width: number; height: number; layers: { id: string; cells: { x: number; y: number; tileId: Tile }[]; objects: unknown[] }[] }; terrainSemantics: null; hierarchyProvenance: null };
const MAP_ID = 'vendrith-local-world';
const makeState = (): EditorState => ({ document: { id: MAP_ID, version: 1, width: 24, height: 16, layers: [{ id: 'ground', cells: Array.from({ length: 24 * 16 }, (_, i) => ({ x: i % 24, y: Math.floor(i / 24), tileId: 'grass' as Tile })), objects: [] }] }, terrainSemantics: null, hierarchyProvenance: null });
const tileNames: Record<Tile, string> = { grass: 'Grass', water: 'Water', dirt: 'Dirt', stone: 'Stone', mud: 'Mud' };

export default function App() {
  const [runtime, setRuntime] = useState<MapEditorRuntime | null>(null);
  const [mapState, setMapState] = useState<EditorState>(makeState);
  const [tool, setTool] = useState<Tile>('grass');
  const [notice, setNotice] = useState('Local workspace ready');
  const [busy, setBusy] = useState(false);
  const [showInspector, setShowInspector] = useState(true);
  const [zoom, setZoom] = useState(1);
  const [selectedLayerId, setSelectedLayerId] = useState('ground');
  const [hiddenLayerIds, setHiddenLayerIds] = useState<Set<string>>(() => new Set());
  const [lockedLayerIds, setLockedLayerIds] = useState<Set<string>>(() => new Set());
  const adapters = useMemo(() => createLocalAdapters(), []);
  const gestureId = useRef<string | null>(null);
  const gestureState = useRef<EditorState | null>(null);
  const paintedCells = useRef(new Set<number>());
  const gestureQueue = useRef<Promise<void>>(Promise.resolve());

  useEffect(() => {
    let active = true;
    MapEditorRuntime.create({
      initialState: makeState(),
      revisionOwner: createCombinedStateRevisionOwner({ mapId: MAP_ID, sessionId: `browser-${Date.now()}`, epoch: 'local-browser-v1', revision: 0 }),
      ...adapters,
      validateState: async (candidate: EditorState) => {
        if (!candidate?.document?.id || !Array.isArray(candidate.document.layers)) throw new Error('EDITOR_STATE_INVALID');
        validateMapObjectCollections(candidate.document);
      },
      applyState: async (next: EditorState) => { if (active) setMapState(next); },
      sessionIdFactory: () => `browser-${Date.now()}-${Math.random().toString(36).slice(2)}`,
    }).then(async (created) => {
      if (!active) return;
      try {
        const loaded = await created.load({ mode: 'latest' });
        if (active && loaded.loaded) setNotice('Recovered latest local map');
        else if (active && loaded.code !== 'LOCAL_SNAPSHOT_NOT_FOUND') setNotice(`Local load: ${loaded.code}`);
      } catch (error) {
        if (active) setNotice(error instanceof Error ? error.message : 'Local load failed');
      }
      if (active) setRuntime(created);
    });
    return () => { active = false; };
  }, [adapters]);

  const selectedLayer = mapState.document.layers.find((layer) => layer.id === selectedLayerId) ?? mapState.document.layers[0];
  const cells = mapState.document.layers.flatMap((layer) => layer.cells);
  const selectedCount = cells.filter((cell) => cell.tileId !== 'grass').length;
  function stageCell(index: number) {
    if (!runtime || !gestureId.current || !gestureState.current || paintedCells.current.has(index) || lockedLayerIds.has(selectedLayer.id)) return;
    paintedCells.current.add(index);
    const next = structuredClone(gestureState.current) as EditorState;
    const layer = next.document.layers.find((item) => item.id === selectedLayer.id);
    if (!layer) return;
    const x = index % next.document.width;
    const y = Math.floor(index / next.document.width);
    const cell = layer.cells.find((item) => item.x === x && item.y === y);
    if (cell) cell.tileId = tool;
    else layer.cells.push({ x, y, tileId: tool });
    gestureState.current = next;
    const id = gestureId.current;
    gestureQueue.current = gestureQueue.current.then(async () => { await runtime.updateGesture(id, next); });
  }
  async function startPaint(index: number, event: ReactPointerEvent<HTMLCanvasElement>) {
    if (!runtime || busy || gestureId.current || lockedLayerIds.has(selectedLayer.id) || hiddenLayerIds.has(selectedLayer.id)) return;
    event.preventDefault();
    const gridElement = event.currentTarget;
    const pointerId = event.pointerId;
    const id = `paint-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    try {
      await runtime.beginGesture(id);
      gestureId.current = id;
      gestureState.current = structuredClone(runtime.currentState) as EditorState;
      paintedCells.current.clear();
      gridElement.setPointerCapture(pointerId);
      stageCell(index);
      setNotice('Painting terrain…');
    } catch (error) { setNotice(error instanceof Error ? error.message : 'Could not start paint gesture'); }
  }
  function movePaint(index: number | null, event: ReactPointerEvent<HTMLCanvasElement>) {
    if (!gestureId.current || (event.pointerType === 'mouse' && event.buttons !== 1)) return;
    if (index !== null) stageCell(index);
  }
  async function finishPaint(cancel = false) {
    const id = gestureId.current;
    if (!runtime || !id) return;
    gestureId.current = null;
    try {
      await gestureQueue.current;
      if (cancel) { await runtime.cancelGesture(id); setNotice('Paint cancelled'); }
      else { await runtime.commitGesture(id); setNotice(`Painted ${paintedCells.current.size} cells`); }
    } catch (error) { setNotice(error instanceof Error ? error.message : 'Paint gesture failed'); }
    finally { gestureState.current = null; paintedCells.current.clear(); gestureQueue.current = Promise.resolve(); }
  }
  async function action(fn: () => Promise<unknown>, message: string) {
    if (!runtime || busy) return;
    setBusy(true);
    try { await fn(); setNotice(message); } catch (error) { setNotice(error instanceof Error ? error.message : 'Action failed'); }
    finally { setBusy(false); }
  }

  function addLayer() {
    const id = 'layer-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7);
    void action(async () => {
      const next = structuredClone(runtime!.currentState) as EditorState;
      next.document.layers.push({ id, cells: [], objects: [] });
      await runtime!.commit(next);
      setSelectedLayerId(id);
    }, 'Layer added');
  }
  function moveLayer(layerId: string, direction: -1 | 1) {
    const index = mapState.document.layers.findIndex((layer) => layer.id === layerId);
    const target = index + direction;
    if (index < 0 || target < 0 || target >= mapState.document.layers.length) return;
    void action(async () => {
      const next = structuredClone(runtime!.currentState) as EditorState;
      const [layer] = next.document.layers.splice(index, 1);
      next.document.layers.splice(target, 0, layer);
      await runtime!.commit(next);
    }, direction < 0 ? 'Layer moved up' : 'Layer moved down');
  }

  function deleteSelectedLayer() {
    if (mapState.document.layers.length <= 1) return;
    const index = mapState.document.layers.findIndex((layer) => layer.id === selectedLayer.id);
    const replacement = mapState.document.layers[Math.max(0, index - 1)] ?? mapState.document.layers[0];
    void action(async () => {
      const next = structuredClone(runtime!.currentState) as EditorState;
      next.document.layers = next.document.layers.filter((layer) => layer.id !== selectedLayer.id);
      await runtime!.commit(next);
      setSelectedLayerId(replacement.id);
      setHiddenLayerIds((current) => new Set([...current].filter((id) => id !== selectedLayer.id)));
      setLockedLayerIds((current) => new Set([...current].filter((id) => id !== selectedLayer.id)));
    }, 'Layer deleted');
  }
  function toggleLayerFlag(setter: (update: (current: Set<string>) => Set<string>) => void, id: string) {
    setter((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  }

  return <main className="app-shell">
    <header className="topbar">
      <a className="brand" href="#home" aria-label="Vendrith Map Editor home"><span className="brand-mark">V</span><span><strong>VENDRITH</strong><small>MAP EDITOR</small></span></a>
      <div className="map-title"><span className="live-dot" /> <span>Untitled World</span><small>LOCAL DRAFT</small></div>
      <div className="top-actions"><button className="icon-button" title="Undo" disabled={!runtime?.canUndo || busy} onClick={() => action(() => runtime!.undo(), 'Undo complete')}>↶</button><button className="icon-button" title="Redo" disabled={!runtime?.canRedo || busy} onClick={() => action(() => runtime!.redo(), 'Redo complete')}>↷</button><button className="save-button" disabled={!runtime || busy} onClick={() => action(async () => { const result = await runtime!.save(); if (!(result as { verified?: boolean }).verified) throw new Error('Local save was not verified'); }, 'Saved in this browser')}>Save map</button></div>
    </header>
    <div className="workspace">
      <aside className="tool-rail"><button className="rail-item active" title="Terrain">▦<span>Terrain</span></button><button className="rail-item" title="Objects" onClick={() => setNotice('Object placement is coming next')}>◇<span>Objects</span></button><button className="rail-item" title="Layers" onClick={() => document.getElementById('layer-manager')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })}>▤<span>Layers</span></button><div className="rail-spacer"/><button className="rail-item" title="Settings" onClick={() => setNotice('Editor settings are coming next')}>⚙<span>Settings</span></button></aside>
      <section className="editor-area">
        <div className="editor-heading"><div><p className="eyebrow">WORLD BUILDER / CANVAS</p><h1>Shape your world<span>.</span></h1><p className="subheading">Paint terrain across your map grid.</p></div><button className="panel-toggle" onClick={() => setShowInspector((v) => !v)}>{showInspector ? 'Hide panel' : 'Show panel'} <span>☷</span></button></div>
        <div className="canvas-toolbar"><div className="tool-label"><span className="tool-cursor">＋</span> TERRAIN BRUSH</div><div className="canvas-controls"><button className="zoom-button" onClick={() => setZoom((v) => Math.max(.5, +(v - .25).toFixed(2)))}>−</button><span>{Math.round(zoom * 100)}%</span><button className="zoom-button" onClick={() => setZoom((v) => Math.min(1.5, +(v + .25).toFixed(2)))}>＋</button></div></div>
        <div className="canvas-wrap"><MapCanvas layers={mapState.document.layers.filter((layer) => !hiddenLayerIds.has(layer.id))} columns={mapState.document.width} rows={mapState.document.height} zoom={zoom} onPaintStart={(index, event) => void startPaint(index, event)} onPaintMove={movePaint} onPaintEnd={(cancel) => { if (gestureId.current) void finishPaint(Boolean(cancel)); }} /></div>
        <footer className="canvas-footer"><span><i className="status-dot"/> {runtime ? 'EDITOR READY' : 'STARTING EDITOR'}</span><span>{mapState.document.width} × {mapState.document.height} CELLS</span><span>LOCAL GENERATION {runtime?.revisionOwner.localGeneration ?? 0}</span></footer>
      </section>
      {showInspector && <aside className="inspector"><div className="inspector-head"><div><p className="eyebrow">WORKSPACE</p><h2>Terrain tools</h2></div><span className="panel-symbol">▦</span></div><section className="inspector-section"><h3>PAINT BRUSH</h3><p className="helper">Choose a surface, then tap or drag across map cells.</p><div className="terrain-list">{(['grass', 'water', 'dirt', 'stone', 'mud'] as Tile[]).map((tile) => <button key={tile} className={`terrain-option ${tool === tile ? 'selected' : ''}`} onClick={() => setTool(tile)}><span className={`terrain-swatch ${tile}`} /><span>{tileNames[tile]}</span><kbd>{tile[0].toUpperCase()}</kbd>{tool === tile && <b>✓</b>}</button>)}</div></section><section className="inspector-section" id="layer-manager"><div className="layer-heading"><h3>LAYERS</h3><div><button className="layer-action" disabled={!runtime || busy} onClick={addLayer}>＋ Add</button><button className="layer-action danger" disabled={!runtime || busy || mapState.document.layers.length <= 1} onClick={deleteSelectedLayer}>Delete</button></div></div><p className="helper">Top layers render over layers below. Select a layer before painting.</p><div className="layer-list">{mapState.document.layers.map((layer, index) => <div className={'layer-row ' + (selectedLayer.id === layer.id ? 'selected' : '')} key={layer.id}><button className="layer-select" onClick={() => setSelectedLayerId(layer.id)}><span className="layer-order">{index + 1}</span><span className="layer-name">{layer.id === 'ground' ? 'Ground' : 'Layer ' + (index + 1)}</span>{selectedLayer.id === layer.id && <b>✓</b>}</button><button className="layer-order-action" title="Move layer up" aria-label={'Move ' + (layer.id === 'ground' ? 'Ground' : 'layer ' + (index + 1)) + ' up'} disabled={busy || index === 0} onClick={() => { setSelectedLayerId(layer.id); moveLayer(layer.id, -1); }}>↑</button><button className="layer-order-action" title="Move layer down" aria-label={'Move ' + (layer.id === 'ground' ? 'Ground' : 'layer ' + (index + 1)) + ' down'} disabled={busy || index === mapState.document.layers.length - 1} onClick={() => { setSelectedLayerId(layer.id); moveLayer(layer.id, 1); }}>↓</button><button className={'layer-flag ' + (hiddenLayerIds.has(layer.id) ? 'off' : '')} title={hiddenLayerIds.has(layer.id) ? 'Show layer' : 'Hide layer'} aria-label={hiddenLayerIds.has(layer.id) ? 'Show layer' : 'Hide layer'} onClick={() => toggleLayerFlag(setHiddenLayerIds, layer.id)}>{hiddenLayerIds.has(layer.id) ? '◌' : '◉'}</button><button className={'layer-flag ' + (lockedLayerIds.has(layer.id) ? 'on' : '')} title={lockedLayerIds.has(layer.id) ? 'Unlock layer' : 'Lock layer'} aria-label={lockedLayerIds.has(layer.id) ? 'Unlock layer' : 'Lock layer'} onClick={() => toggleLayerFlag(setLockedLayerIds, layer.id)}>{lockedLayerIds.has(layer.id) ? '▣' : '▢'}</button></div>)}</div><p className="layer-hint">{hiddenLayerIds.has(selectedLayer.id) ? 'Selected layer is hidden.' : lockedLayerIds.has(selectedLayer.id) ? 'Selected layer is locked.' : 'Selected layer is editable.'}</p></section><section className="inspector-section map-info"><h3>MAP OVERVIEW</h3><div className="stat-row"><span>Dimensions</span><strong>{mapState.document.width} × {mapState.document.height}</strong></div><div className="stat-row"><span>Non-grass cells</span><strong>{selectedCount}</strong></div><div className="stat-row"><span>History</span><strong>{runtime?.canUndo ? 'Unsaved edits' : 'No edits yet'}</strong></div></section><section className="inspector-note"><span>✦</span><div><strong>Built for creation</strong><p>Your map edits are held locally in this browser. Cloud sync is not connected.</p></div></section></aside>}
    </div>
    <div className="statusbar"><span>◈ {notice}</span><span>VENDRITH EDITOR <b>·</b> FOUNDATION 0.1</span></div>
  </main>;
}
