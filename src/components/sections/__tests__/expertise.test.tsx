import { describe, it, expect, beforeAll } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Expertise } from '../Expertise';
import { skillGroups } from '../../../data/skills';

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
});

describe('Expertise section', () => {
  it('shows all four domains at once', () => {
    render(<Expertise />);
    for (const name of [/fabrication/i, /rf & test/i, /analog/i, /digital/i]) {
      expect(screen.getByRole('heading', { name })).toBeDefined();
    }
  });

  it('lists every skill without any interaction', () => {
    render(<Expertise />);
    for (const group of skillGroups) {
      for (const skill of group.skills) expect(screen.getByText(skill)).toBeDefined();
    }
  });

  it('renders section heading', () => {
    render(<Expertise />);
    expect(screen.getByRole('heading', { name: /expertise/i, level: 2 })).toBeDefined();
  });
});
