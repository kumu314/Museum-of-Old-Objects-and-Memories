const usage = 'Usage: cleanup-orphan-assets.ts [--apply] [--min-age-hours=24]';

export function parseCleanupOptions(args: readonly string[]) {
  let apply = false;
  let minimumAgeHours = 24;
  let ageSpecified = false;
  for (const argument of args) {
    if (argument === '--apply') {
      apply = true;
    } else if (argument.startsWith('--min-age-hours=')) {
      if (ageSpecified) throw new Error('--min-age-hours may be specified only once.');
      const raw = argument.slice('--min-age-hours='.length);
      // An omitted value must never be interpreted as an explicit zero-hour grace period.
      if (!/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(raw) || !Number.isFinite(Number(raw))) {
        throw new Error('--min-age-hours must be a non-negative decimal number.');
      }
      minimumAgeHours = Number(raw);
      ageSpecified = true;
    } else {
      throw new Error(usage);
    }
  }
  return { apply, minimumAgeHours };
}
