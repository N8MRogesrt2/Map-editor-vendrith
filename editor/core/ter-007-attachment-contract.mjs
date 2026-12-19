/**
 * Fail-closed wrapper for future renderer-neutral TER-007 attachment data.
 *
 * The payload is intentionally opaque: this module does not invent anchor,
 * coordinate-space, transform, footprint, or visual-extent field names.
 * Calibration is accepted only through an authoritative injected validator.
 * The returned value is derived/read-only and is never written to map state.
 */
const fail = (code) => Object.freeze({ valid: false, code });

function cloneAndFreezeJson(value, seen = new WeakSet()) {
  if (value === null || typeof value === 'string' || typeof value === 'boolean') {
    return value;
  }
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) throw new TypeError('Non-finite number');
    return value;
  }
  if (typeof value !== 'object') throw new TypeError('Non-JSON value');
  if (seen.has(value)) throw new TypeError('Circular value');
  seen.add(value);

  if (Array.isArray(value)) {
    const result = value.map((item) => cloneAndFreezeJson(item, seen));
    seen.delete(value);
    return Object.freeze(result);
  }

  const prototype = Object.getPrototypeOf(value);
  if (prototype !== Object.prototype && prototype !== null) {
    throw new TypeError('Non-plain object');
  }

  const result = {};
  for (const [key, item] of Object.entries(value)) {
    result[key] = cloneAndFreezeJson(item, seen);
  }
  seen.delete(value);
  return Object.freeze(result);
}

function isValidatedTurn(turn) {
  return Boolean(
    turn
    && turn.valid === true
    && turn.ownerFeatureId
    && turn.gridVertex
    && Number.isInteger(turn.gridVertex.x)
    && Number.isInteger(turn.gridVertex.y)
    && turn.incomingBoundarySegmentId
    && turn.outgoingBoundarySegmentId
    && turn.exactVariantResolved === false,
  );
}

/**
 * @param {object} args
 * @param {object} args.validatedTurn Result from validateCliffTurnInput.
 * @param {object} args.attachmentPayload Opaque JSON-safe calibration payload.
 * @param {(context: object) => boolean} args.validateCalibration Authoritative
 *        topology/renderer-owner check. Must return true only for calibrated
 *        coordinate-space and placement data.
 */
export function validateTer007Attachment({
  validatedTurn,
  attachmentPayload,
  validateCalibration,
} = {}) {
  if (!isValidatedTurn(validatedTurn)) {
    return fail('INVALID_VALIDATED_TURN');
  }
  if (!attachmentPayload || typeof attachmentPayload !== 'object' || Array.isArray(attachmentPayload)) {
    return fail('ATTACHMENT_CALIBRATION_MISSING');
  }
  if (typeof validateCalibration !== 'function') {
    return fail('ATTACHMENT_CALIBRATION_MISSING');
  }

  let calibrationConfirmed = false;
  try {
    calibrationConfirmed = validateCalibration(Object.freeze({
      validatedTurn,
      attachmentPayload,
    })) === true;
  } catch {
    return fail('ATTACHMENT_CALIBRATION_MISSING');
  }
  if (!calibrationConfirmed) {
    return fail('ATTACHMENT_CALIBRATION_MISSING');
  }

  let immutablePayload;
  try {
    immutablePayload = cloneAndFreezeJson(attachmentPayload);
  } catch {
    return fail('INVALID_ATTACHMENT_PAYLOAD');
  }

  return Object.freeze({
    valid: true,
    kind: 'derived-ter-007-attachment',
    ownerFeatureId: validatedTurn.ownerFeatureId,
    gridVertex: Object.freeze({
      x: validatedTurn.gridVertex.x,
      y: validatedTurn.gridVertex.y,
    }),
    incomingBoundarySegmentId: validatedTurn.incomingBoundarySegmentId,
    outgoingBoundarySegmentId: validatedTurn.outgoingBoundarySegmentId,
    classification: validatedTurn.classification,
    eligibleFamily: validatedTurn.eligibleFamily,
    exactVariantResolved: false,
    attachmentPayload: immutablePayload,
    canonicalMapStateMutation: false,
  });
}
