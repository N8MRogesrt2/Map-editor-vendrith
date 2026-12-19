import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import {
  getTer007SourceRecord,
  getTer007SourceRegistry,
  verifyTer007SourceDigest,
} from '../core/ter-007-source-registry.mjs';

const assetDir = join(
  process.cwd(),
  'docs/asset-candidates/Vendrith-Terrain/TER-007',
);

test('registry contains the four approved immutable source identities', () => {
  const registry = getTer007SourceRegistry();
  assert.deepEqual(registry.map(({ variant }) => variant), ['A', 'B', 'C', 'D']);
  assert.equal(Object.isFrozen(registry), true);
  for (const record of registry) {
    assert.equal(Object.isFrozen(record), true);
    assert.equal(record.width, 64);
    assert.equal(record.height, 64);
    assert.equal(record.mimeType, 'image/png');
    assert.equal(record.colorType, 'RGBA');
    assert.match(record.sha256, /^[a-f0-9]{64}$/);
  }
});

test('approved family and landmark roles remain distinct', () => {
  assert.equal(getTer007SourceRecord('A').family, 'outer');
  assert.equal(getTer007SourceRecord('B').family, 'outer');
  assert.equal(getTer007SourceRecord('C').family, 'inner');
  assert.equal(getTer007SourceRecord('D').family, 'inner');
  assert.equal(getTer007SourceRecord('A').landmark, 'D4-D5 outer arris');
  assert.equal(getTer007SourceRecord('C').landmark, 'D0-D1 inner gully crease');
});

test('all four canonical TER-007 PNG files match their approved SHA-256 digests', async () => {
  for (const record of getTer007SourceRegistry()) {
    const bytes = await readFile(join(assetDir, record.fileName));
    const digest = createHash('sha256').update(bytes).digest('hex');
    assert.deepEqual(verifyTer007SourceDigest(record.variant, digest), {
      valid: true,
      variant: record.variant,
      sha256: record.sha256,
    });
  }
});

test('digest verifier rejects changed bytes, missing digests, and unknown variants', () => {
  assert.equal(verifyTer007SourceDigest('A', '0'.repeat(64)).code, 'SOURCE_DIGEST_MISMATCH');
  assert.equal(verifyTer007SourceDigest('A', null).code, 'SOURCE_DIGEST_MISMATCH');
  assert.equal(verifyTer007SourceDigest('Z', '0'.repeat(64)).code, 'UNKNOWN_SOURCE_VARIANT');
  assert.equal(getTer007SourceRecord('Z'), null);
});

test('registry exposes no direction-to-variant resolver or transformation helper', () => {
  assert.equal('resolveTurn' in getTer007SourceRegistry(), false);
  assert.equal('transform' in getTer007SourceRecord('A'), false);
});
