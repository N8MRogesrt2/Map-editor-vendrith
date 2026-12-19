const isRecord = (value) => typeof value === 'object' && value !== null && !Array.isArray(value);
const nonEmpty = (value) => typeof value === 'string' && value.trim().length > 0;

/**
 * Validate only the repository-approved generic object envelope.
 * Type-specific fields remain opaque JSON payload owned by their future type validators.
 * Layers without an `objects` property are treated as empty for legacy compatibility.
 */
export function validateMapObjectCollections(document) {
  if (!isRecord(document)) throw new Error('MAP_OBJECT_DOCUMENT_INVALID');
  if (document.layers === undefined) return document;
  if (!Array.isArray(document.layers)) throw new Error('MAP_OBJECT_LAYERS_INVALID');

  const seenIds = new Set();
  for (const layer of document.layers) {
    if (!isRecord(layer)) throw new Error('MAP_OBJECT_LAYER_INVALID');
    if (layer.objects === undefined) continue;
    if (!Array.isArray(layer.objects)) throw new Error('MAP_OBJECT_COLLECTION_INVALID');

    for (const object of layer.objects) {
      if (!isRecord(object)) throw new Error('MAP_OBJECT_RECORD_INVALID');
      if (!nonEmpty(object.id)) throw new Error('MAP_OBJECT_ID_INVALID');
      if (!nonEmpty(object.type)) throw new Error('MAP_OBJECT_TYPE_INVALID');
      if (seenIds.has(object.id)) throw new Error('MAP_OBJECT_ID_DUPLICATE');
      seenIds.add(object.id);
    }
  }
  return document;
}
