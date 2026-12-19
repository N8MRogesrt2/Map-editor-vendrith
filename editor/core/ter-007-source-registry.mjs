/**
 * Immutable TER-007 source identity registry.
 *
 * This is metadata only: it does not load, transform, rotate, flip, or resolve
 * an asset from topology. Callers supply a measured digest for verification.
 */
const SOURCE_RECORDS = [
  {
    variant: 'A',
    family: 'outer',
    visualRole: 'outer-left-convex',
    landmark: 'D4-D5 outer arris',
    fileName: 'TER-007-A.png',
    width: 64,
    height: 64,
    mimeType: 'image/png',
    colorType: 'RGBA',
    sha256: 'c5dc70f2b052622bfd5d932bf0bcc124603176f1d261e2891f8637aa563a8c7c',
  },
  {
    variant: 'B',
    family: 'outer',
    visualRole: 'outer-right-convex',
    landmark: 'D4-D5 outer arris',
    fileName: 'TER-007-B.png',
    width: 64,
    height: 64,
    mimeType: 'image/png',
    colorType: 'RGBA',
    sha256: '8c6f9f897b18a099957173ea36b8ec9e106e928d37903cbcaf9feac4cf57080c',
  },
  {
    variant: 'C',
    family: 'inner',
    visualRole: 'inner-left-concave',
    landmark: 'D0-D1 inner gully crease',
    fileName: 'TER-007-C.png',
    width: 64,
    height: 64,
    mimeType: 'image/png',
    colorType: 'RGBA',
    sha256: '317058624f7eac6bd47e21f2312a38b5d0fa2d944202de5519b7911e48e9ad48',
  },
  {
    variant: 'D',
    family: 'inner',
    visualRole: 'inner-right-concave',
    landmark: 'D0-D1 inner gully crease',
    fileName: 'TER-007-D.png',
    width: 64,
    height: 64,
    mimeType: 'image/png',
    colorType: 'RGBA',
    sha256: '93ddcd9187b95a4115ad5d73fddeb95dec09613a9e20a76ea27a8546e627cf54',
  },
];

const REGISTRY = Object.freeze(SOURCE_RECORDS.map((record) => Object.freeze(record)));
const BY_VARIANT = new Map(REGISTRY.map((record) => [record.variant, record]));

export function getTer007SourceRegistry() {
  return REGISTRY;
}

export function getTer007SourceRecord(variant) {
  return BY_VARIANT.get(variant) ?? null;
}

export function verifyTer007SourceDigest(variant, actualSha256) {
  const record = getTer007SourceRecord(variant);
  if (!record) {
    return Object.freeze({ valid: false, code: 'UNKNOWN_SOURCE_VARIANT' });
  }
  if (typeof actualSha256 !== 'string' || actualSha256.toLowerCase() !== record.sha256) {
    return Object.freeze({
      valid: false,
      code: 'SOURCE_DIGEST_MISMATCH',
      variant,
      expectedSha256: record.sha256,
    });
  }
  return Object.freeze({ valid: true, variant, sha256: record.sha256 });
}
