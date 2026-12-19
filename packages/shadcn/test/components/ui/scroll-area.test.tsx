import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { ScrollArea, ScrollBar } from '../../../src';

describe('scroll-area', () => {
  it('renders its children inside the viewport', () => {
    const { container } = render(
      <ScrollArea className="h-20">
        <p>Row</p>
      </ScrollArea>,
    );

    const root = container.querySelector('[data-slot="scroll-area"]');
    expect(root).toHaveClass('relative', 'h-20');
    const viewport = container.querySelector('[data-slot="scroll-area-viewport"]');
    expect(viewport).toContainElement(screen.getByText('Row'));
  });

  it('exports ScrollBar for a horizontal bar', () => {
    expect(ScrollBar).toBeTypeOf('function');
  });
});
