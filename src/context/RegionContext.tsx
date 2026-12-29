import { createContext, useContext } from 'react';
import type { SiteRegion } from '../utils/advisory';

interface RegionContextValue {
  region: SiteRegion;
  isUK: boolean;
  setRegion: (region: SiteRegion) => void;
}

const RegionContext = createContext<RegionContextValue>({
  region: 'au',
  isUK: false,
  setRegion: () => {},
});

export const RegionProvider = RegionContext.Provider;

export function useRegion(): RegionContextValue {
  return useContext(RegionContext);
}
