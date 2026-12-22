import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CollapsibleGroup } from '../../src/collapsible-group';

afterEach(cleanup);

describe('collapsibleGroup', () => {
  it('should open and close on click', () => {
    render(<CollapsibleGroup label="Recents">Item</CollapsibleGroup>);
    const trigger = screen.getByRole('button', { name: 'Recents' });

    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    expect(screen.queryByText('Item')).toBeNull();

    fireEvent.click(trigger);
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    expect(screen.queryByText('Item')).not.toBeNull();

    fireEvent.click(trigger);
    expect(screen.queryByText('Item')).toBeNull();
  });

  it('should leave the state to the parent when controlled', () => {
    const onOpenChange = vi.fn();
    render(
      <CollapsibleGroup label="Recents" open onOpenChange={onOpenChange}>
        Item
      </CollapsibleGroup>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Recents' }));

    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(screen.queryByText('Item')).not.toBeNull();
  });
});
