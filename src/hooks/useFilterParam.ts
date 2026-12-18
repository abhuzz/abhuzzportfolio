import { useCallback } from 'react';
import { useSearchParams } from 'react-router';
import { useHydrated } from './useHydrated';

export const toSlug = (value: string) =>
  value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// One filter kept in the URL (for example ?stack=flutter), so a filtered list
// can be shared and survives a reload. Unknown values count as "All".
// Changing a filter clears ?page, so the list starts again from page 1.
export function useFilterParam<T extends string>(name: string, options: readonly T[]) {
  const [searchParams, setSearchParams] = useSearchParams();
  const hydrated = useHydrated();
  const raw = hydrated ? searchParams.get(name) : null;
  const selected = options.find(option => toSlug(option) === raw) ?? null;

  const setSelected = useCallback(
    (value: T | null) => {
      setSearchParams(
        prev => {
          const next = new URLSearchParams(prev);
          if (value) next.set(name, toSlug(value));
          else next.delete(name);
          next.delete('page');
          return next;
        },
        { replace: true },
      );
    },
    [name, setSearchParams],
  );

  return [selected, setSelected] as const;
}
