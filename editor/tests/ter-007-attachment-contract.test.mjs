import test from 'node:test';
import assert from 'node:assert/strict';
import { validateTer007Attachment } from '../core/ter-007-attachment-contract.mjs';

const validatedTurn = Object.freeze({
  valid: true,
  ownerFeatureId: 'feature-1',
  gridVertex: Object.freeze({ x: 4, y: 4 }),
  incomingBoundarySegmentId: 'edge-in',
  outgoingBoundarySegmentId: 'edge-out',
  classification: 'convex',
  eligibleFamily: 'outer',
  exactVariantResolved: false,
});

const payload = {
  coordinateSpace: 'test-fixture-only',
  placement: { x: 12, y: 18 },
};

test('accepts an opaque attachment only after authoritative calibration approval', () => {
  const result = validateTer007Attachment({
    validatedTurn,
    attachmentPayload: payload,
    validateCalibration: ({ validatedTurn: turn, attachmentPayload }) => (
      turn === validatedTurn && attachmentPayload === payload
    ),
  });
  assert.equal(result.valid, true);
  assert.equal(result.kind, 'derived-ter-007-attachment');
  assert.equal(result.canonicalMapStateMutation, false);
  assert.equal(result.exactVariantResolved, false);
  assert.equal(Object.isFrozen(result), true);
  assert.equal(Object.isFrozen(result.attachmentPayload), true);
  assert.equal(Object.isFrozen(result.attachmentPayload.placement), true);
});

test('rejects missing or invalid logical turn references', () => {
  assert.equal(
    validateTer007Attachment({
      attachmentPayload: payload,
      validateCalibration: () => true,
    }).code,
    'INVALID_VALIDATED_TURN',
  );
  assert.equal(
    validateTer007Attachment({
      validatedTurn: { ...validatedTurn, exactVariantResolved: true },
      attachmentPayload: payload,
      validateCalibration: () => true,
    }).code,
    'INVALID_VALIDATED_TURN',
  );
});

test('fails closed when calibration is absent, declines, or throws', () => {
  assert.equal(
    validateTer007Attachment({ validatedTurn, attachmentPayload: payload }).code,
    'ATTACHMENT_CALIBRATION_MISSING',
  );
  assert.equal(
    validateTer007Attachment({
      validatedTurn, attachmentPayload: payload,
      validateCalibration: () => false,
    }).code,
    'ATTACHMENT_CALIBRATION_MISSING',
  );
  assert.equal(
    validateTer007Attachment({
      validatedTurn, attachmentPayload: payload,
      validateCalibration: () => { throw new Error('unavailable'); },
    }).code,
    'ATTACHMENT_CALIBRATION_MISSING',
  );
});

test('rejects invalid or non-JSON attachment payloads', () => {
  assert.equal(
    validateTer007Attachment({
      validatedTurn, attachmentPayload: null, validateCalibration: () => true,
    }).code,
    'ATTACHMENT_CALIBRATION_MISSING',
  );
  assert.equal(
    validateTer007Attachment({
      validatedTurn, attachmentPayload: { offset: Number.NaN },
      validateCalibration: () => true,
    }).code,
    'INVALID_ATTACHMENT_PAYLOAD',
  );
  const circular = {};
  circular.self = circular;
  assert.equal(
    validateTer007Attachment({
      validatedTurn, attachmentPayload: circular,
      validateCalibration: () => true,
    }).code,
    'INVALID_ATTACHMENT_PAYLOAD',
  );
});

test('returns a frozen derived copy without mutating canonical or caller-owned data', () => {
  const input = { placement: { x: 12, y: 18 } };
  const result = validateTer007Attachment({
    validatedTurn,
    attachmentPayload: input,
    validateCalibration: () => true,
  });
  assert.equal(result.valid, true);
  assert.notEqual(result.attachmentPayload, input);
  assert.notEqual(result.attachmentPayload.placement, input.placement);
  assert.equal(Object.isFrozen(input), false);
  assert.equal(input.placement.x, 12);
  assert.equal(result.canonicalMapStateMutation, false);
});
