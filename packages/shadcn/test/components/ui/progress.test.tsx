import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import React from 'react';
import { Progress } from '../../../src';

describe('progress', () => {
  it('reports its value to assistive tech and moves the indicator', () => {
    /*
     * Upstream shadcn/ui drops `value` before the Radix root, so the bar has
     * no `aria-valuenow`. We pass it through; this keeps that on update.
     */
    const { getByRole, container } = render(<Progress value={40} />);
    const bar = getByRole('progressbar');
    expect(bar).toHaveAttribute('aria-valuenow', '40');
    expect(bar).toHaveAttribute('data-slot', 'progress');

    const indicator = container.querySelector(
      '[data-slot="progress-indicator"]',
    ) as HTMLElement;
    expect(indicator.style.transform).toBe('translateX(-60%)');
  });

  it('shows an empty bar without a value', () => {
    const { container } = render(<Progress />);
    const indicator = container.querySelector(
      '[data-slot="progress-indicator"]',
    ) as HTMLElement;
    expect(indicator.style.transform).toBe('translateX(-100%)');
  });
});
