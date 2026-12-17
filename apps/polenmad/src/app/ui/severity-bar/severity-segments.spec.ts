import { buildSeveritySegments } from './severity-segments';

describe('buildSeveritySegments', () => {
  it('returns empty array for no levels', () => {
    expect(buildSeveritySegments([])).toEqual([]);
  });

  it('maps counts to flex weights', () => {
    const segs = buildSeveritySegments(['very_high', 'high', 'high', 'low']);
    expect(segs.find((s) => s.level === 'high')?.flex).toBe(2);
    expect(segs.find((s) => s.level === 'very_high')?.className).toContain(
      'sev-very-high'
    );
  });
});
