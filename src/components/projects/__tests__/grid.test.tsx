import { describe, it, expect, beforeAll } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ProjectGrid } from '../ProjectGrid';
import { projects } from '../../../data/projects';

beforeAll(() => {
  globalThis.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() { return []; }
    readonly root = null;
    readonly rootMargin = '';
    readonly thresholds = [] as number[];
  } as unknown as typeof IntersectionObserver;
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: (query: string) => ({
      matches: false, media: query, onchange: null,
      addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {}, dispatchEvent() { return false; },
    }),
  });
});

describe('Project grid', () => {
  it('shows every project at once', () => {
    render(<ProjectGrid />);
    for (const p of projects) expect(screen.getByText(p.title)).toBeDefined();
  });

  it('puts featured projects first', () => {
    render(<ProjectGrid />);
    const dies = document.querySelectorAll('.die');
    const firstTitle = dies[0].textContent ?? '';
    const featured = projects.filter((p) => p.featured).map((p) => p.title);
    expect(featured.some((t) => firstTitle.includes(t))).toBe(true);
  });
});
