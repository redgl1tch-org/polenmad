import { PollenLevelType } from '@polenmad/data-access';

const LEVEL_CLASS: Record<PollenLevelType, string> = {
  very_high: 'bg-sev-very-high',
  high: 'bg-sev-high',
  medium: 'bg-sev-medium',
  low: 'bg-sev-low',
};

export interface SeveritySegment {
  level: PollenLevelType;
  flex: number;
  className: string;
}

export function buildSeveritySegments(
  levels: PollenLevelType[]
): SeveritySegment[] {
  const counts = new Map<PollenLevelType, number>();
  for (const level of levels) {
    counts.set(level, (counts.get(level) ?? 0) + 1);
  }
  const order: PollenLevelType[] = ['very_high', 'high', 'medium', 'low'];
  return order
    .filter((level) => (counts.get(level) ?? 0) > 0)
    .map((level) => ({
      level,
      flex: counts.get(level)!,
      className: LEVEL_CLASS[level],
    }));
}
