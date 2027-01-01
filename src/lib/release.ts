import data from '@/data/release.json';
import type { Release } from '../../scripts/fetch-release';

/** The App Store's values, or null when this build could not read them. */
export const storeRelease = (): Release | null => {
  const release = data as Release;
  return release.fromLookup ? release : null;
};
