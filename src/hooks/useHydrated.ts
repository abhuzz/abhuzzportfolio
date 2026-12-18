import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

/**
 * False while React is attaching to the pre-rendered HTML, true afterwards.
 * The HTML is built without any ?query, so anything that depends on the query
 * (filters, search, page number) must wait for this, or the first render
 * won't match the HTML and React reports a hydration error.
 */
export const useHydrated = () =>
  useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
