import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import React from 'react';
import { Skeleton } from '../../../src';

describe('skeleton', () => {
  it('renders a pulsing block that merges its class names', () => {
    const { container } = render(<Skeleton className="h-4 w-20" />);
    const el = container.querySelector('[data-slot="skeleton"]');
    expect(el).toBeInTheDocument();
    expect(el).toHaveClass('animate-pulse', 'h-4', 'w-20');
  });
});
