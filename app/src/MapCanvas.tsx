import { useEffect, useRef, useState } from 'react';
import { resolveGrassStoneTransition } from '../../editor/core/grass-stone-transition-resolver.mjs';
import type { PointerEvent as ReactPointerEvent } from 'react';

export type CanvasTile = 'grass' | 'water' | 'dirt' | 'stone' | 'mud';
export type CanvasCell = { x: number; y: number; tileId: CanvasTile };
export type CanvasLayer = { id: string; cells: CanvasCell[] };
type Props = {
  layers: CanvasLayer[];
  columns: number;
  rows: number;
  zoom: number;
  onPaintStart: (index: number, event: ReactPointerEvent<HTMLCanvasElement>) => void;
  onPaintMove: (index: number | null, event: ReactPointerEvent<HTMLCanvasElement>) => void;
  onPaintEnd: (cancel?: boolean) => void;
};

const terrainAssets = import.meta.glob('../../assets/terrain/**/*.png', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const assetUrls = {
  grass: terrainAssets['../../assets/terrain/grass/grass_base.png'],
  stone: terrainAssets['../../assets/terrain/stone/stone_base.png'],
  mud: terrainAssets['../../assets/terrain/mud/mud_base.png'],
  north: terrainAssets['../../assets/terrain/transitions/grass-stone/TER-013-rev2-north.png'],
  east: terrainAssets['../../assets/terrain/transitions/grass-stone/TER-013-rev2-east.png'],
  south: terrainAssets['../../assets/terrain/transitions/grass-stone/TER-013-rev2-south.png'],
  west: terrainAssets['../../assets/terrain/transitions/grass-stone/TER-013-rev2-west.png'],
  northeast: terrainAssets['../../assets/terrain/transitions/grass-stone/TER-013-rev2-northeast.png'],
  southeast: terrainAssets['../../assets/terrain/transitions/grass-stone/TER-013-rev2-southeast.png'],
  southwest: terrainAssets['../../assets/terrain/transitions/grass-stone/TER-013-rev2-southwest.png'],
  northwest: terrainAssets['../../assets/terrain/transitions/grass-stone/TER-013-rev2-northwest.png'],
};

const colors: Record<CanvasTile, string> = {
  grass: '#628653',
  water: '#397e9a',
  dirt: '#a47b4f',
  stone: '#818b83',
  mud: '#78604a',
};

export function MapCanvas({ layers, columns, rows, zoom, onPaintStart, onPaintMove, onPaintEnd }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<Record<string, HTMLImageElement>>({});

  useEffect(() => {
    let active = true;
    const entries = Object.entries(assetUrls);
    Promise.all(entries.map(([key, src]) => new Promise<[string, HTMLImageElement | null]>((resolve) => {
      const image = new Image();
      image.onload = () => resolve([key, image]);
      image.onerror = () => resolve([key, null]);
      image.src = src;
    }))).then((loaded) => {
      if (active) setImages(Object.fromEntries(loaded.filter((entry): entry is [string, HTMLImageElement] => entry[1] !== null)));

    });
    return () => { active = false; };
  }, []);
  const layoutRef = useRef({ left: 0, top: 0, cell: 0, gap: 1, columns, rows });

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;
    const draw = () => {
      const rect = parent.getBoundingClientRect();
      const width = Math.max(1, Math.floor(rect.width));
      const height = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#141d17';
      ctx.fillRect(0, 0, width, height);
      const gap = 1;
      const cell = Math.max(2, Math.floor(Math.min((width - 32) / columns, (height - 32) / rows) * zoom));
      const mapWidth = columns * cell + (columns - 1) * gap;
      const mapHeight = rows * cell + (rows - 1) * gap;
      const left = Math.floor((width - mapWidth) / 2);
      const top = Math.floor((height - mapHeight) / 2);
      layoutRef.current = { left, top, cell, gap, columns, rows };
      ctx.fillStyle = '#17231a';
      ctx.fillRect(left - 7, top - 7, mapWidth + 14, mapHeight + 14);
      ctx.strokeStyle = '#536c4c';
      ctx.lineWidth = 1;
      ctx.strokeRect(left - 7.5, top - 7.5, mapWidth + 15, mapHeight + 15);

      // Layers are drawn in the caller-provided order, bottom to top.
      // This adapter consumes only the known cell shape. Object payloads remain opaque.
      ctx.imageSmoothingEnabled = false;
      for (const layer of layers) {
        const cellsByCoordinate = new Map(layer.cells.map((item) => [`${item.x},${item.y}`, item.tileId]));
        for (const item of layer.cells) {
          if (!Number.isInteger(item.x) || !Number.isInteger(item.y) ||
              item.x < 0 || item.y < 0 || item.x >= columns || item.y >= rows ||
              !Object.hasOwn(colors, item.tileId)) continue;
          const x = left + item.x * (cell + gap);
          const y = top + item.y * (cell + gap);
          const transition = item.tileId === 'grass' ? resolveGrassStoneTransition(cellsByCoordinate, item.x, item.y) : null;
          const image = images[transition ?? item.tileId];
          if (image) ctx.drawImage(image, x, y, cell, cell);
          else { ctx.fillStyle = colors[item.tileId]; ctx.fillRect(x, y, cell, cell); }
        }
      }
      ctx.strokeStyle = '#17251b';
      ctx.lineWidth = 1;
      for (let x = 0; x <= columns; x++) {
        const px = left + x * (cell + gap) - 0.5;
        ctx.beginPath(); ctx.moveTo(px, top - 0.5); ctx.lineTo(px, top + mapHeight - 0.5); ctx.stroke();
      }
      for (let y = 0; y <= rows; y++) {
        const py = top + y * (cell + gap) - 0.5;
        ctx.beginPath(); ctx.moveTo(left - 0.5, py); ctx.lineTo(left + mapWidth - 0.5, py); ctx.stroke();
      }
    };
    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(parent);
    return () => observer.disconnect();
  }, [layers, columns, rows, zoom, images]);

  function indexAt(event: ReactPointerEvent<HTMLCanvasElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const { left, top, cell, gap, columns: cols, rows: rowCount } = layoutRef.current;
    const col = Math.floor((x - left) / (cell + gap));
    const row = Math.floor((y - top) / (cell + gap));
    if (col < 0 || row < 0 || col >= cols || row >= rowCount) return null;
    const withinX = (x - left) % (cell + gap);
    const withinY = (y - top) % (cell + gap);
    if (withinX >= cell || withinY >= cell) return null;
    return row * cols + col;
  }

  return <canvas
    ref={canvasRef}
    className="map-canvas"
    role="img"
    aria-label={`Editable ${columns} by ${rows} terrain map with ${layers.length} layers. Use pointer or touch to paint cells.`}
    onPointerDown={(event) => { if (event.pointerType === 'mouse' && event.button !== 0) return; const index = indexAt(event); if (index !== null) onPaintStart(index, event); }}
    onPointerMove={(event) => onPaintMove(indexAt(event), event)}
    onPointerUp={() => onPaintEnd(false)}
    onPointerCancel={() => onPaintEnd(true)}
    onLostPointerCapture={() => onPaintEnd(true)}
    onContextMenu={(event) => event.preventDefault()}
  />;
}
