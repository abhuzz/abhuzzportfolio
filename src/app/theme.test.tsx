import { afterEach, describe, expect, it } from 'vitest';
import { act, renderHook } from '@testing-library/react';
import { setTheme, THEME_STORAGE_KEY, toggleTheme, useTheme } from './theme';

afterEach(() => {
  delete document.documentElement.dataset.theme;
  localStorage.clear();
});

describe('theme', () => {
  it('starts dark', () => {
    expect(renderHook(() => useTheme()).result.current).toBe('dark');
  });

  it('switches, remembers the choice and updates the page', () => {
    const { result } = renderHook(() => useTheme());
    act(() => toggleTheme());
    expect(result.current).toBe('light');
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('light');
    act(() => setTheme('dark'));
    expect(result.current).toBe('dark');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');
  });
});
