export function estimatePercentile(score: number): number {
  if (score >= 120) return 99.95;
  if (score >= 105) return 99.5;
  if (score >= 95) return 99.0;
  if (score >= 85) return 98.0;
  if (score >= 75) return 96.0;
  if (score >= 65) return 93.0;
  if (score >= 55) return 90.0;
  if (score >= 45) return 85.0;
  if (score >= 35) return 75.0;
  if (score >= 25) return 65.0;
  return Math.max(20, score * 2);
}
