import { useSyncExternalStore } from 'react';

import { isCalm, subscribeToCalm } from '../lib/motion';

export const useCalm = () => useSyncExternalStore(subscribeToCalm, isCalm);
