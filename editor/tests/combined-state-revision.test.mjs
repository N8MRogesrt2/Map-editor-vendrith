import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createCombinedStateRevisionOwner,
  advanceCombinedStateGeneration,
  createSaveAttempt,
  acceptSaveResult,
  adoptCombinedState,
} from '../core/combined-state-revision.mjs';

const owner = () => createCombinedStateRevisionOwner({ mapId: 'map-a', sessionId: 'session-a', epoch: 'epoch-a', revision: 4 });

test('local generation advances without changing authoritative revision', () => {
  const next = advanceCombinedStateGeneration(owner(), 'command');
  assert.equal(next.localGeneration, 1);
  assert.deepEqual(next.authoritative, { epoch: 'epoch-a', revision: 4 });
});

test('stale asynchronous save result cannot update a newer generation', () => {
  const initial = owner();
  const attempt = createSaveAttempt(initial);
  const edited = advanceCombinedStateGeneration(initial, 'gesture');
  const result = acceptSaveResult(edited, attempt, { ok: true, epoch: 'epoch-a', revision: 5 });
  assert.equal(result.accepted, false);
  assert.equal(result.code, 'STALE_SAVE_RESULT');
  assert.equal(result.owner, edited);
});

test('authoritative revision advances by exactly one in the same epoch', () => {
  const initial = owner();
  const accepted = acceptSaveResult(initial, createSaveAttempt(initial), { ok: true, epoch: 'epoch-a', revision: 5 });
  assert.equal(accepted.accepted, true);
  assert.equal(accepted.owner.authoritative.revision, 5);
});

test('epoch changes, gaps, and regressions fail closed', () => {
  const initial = owner();
  const attempt = createSaveAttempt(initial);
  assert.equal(acceptSaveResult(initial, attempt, { ok: true, epoch: 'epoch-b', revision: 5 }).code, 'REVISION_EPOCH_CHANGED');
  assert.equal(acceptSaveResult(initial, attempt, { ok: true, epoch: 'epoch-a', revision: 6 }).code, 'REVISION_GAP');
  assert.equal(acceptSaveResult(initial, attempt, { ok: true, epoch: 'epoch-a', revision: 3 }).code, 'REVISION_REGRESSION');
});

test('new map adoption resets local generation and binds new identity', () => {
  const adopted = adoptCombinedState({ mapId: 'map-b', sessionId: 'session-b', epoch: 'epoch-b', revision: 0 });
  assert.equal(adopted.mapId, 'map-b');
  assert.equal(adopted.localGeneration, 0);
});

test('invalid local transition is rejected', () => {
  assert.throws(() => advanceCombinedStateGeneration(owner(), 'paint-unknown'), /Unsupported/);
});
