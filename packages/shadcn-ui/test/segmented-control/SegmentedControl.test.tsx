import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { SegmentedControl, SegmentedControlItem } from '../../src/segmented-control';

type View = 'list' | 'grid';

const items = (
  <>
    <SegmentedControlItem value="list">List</SegmentedControlItem>
    <SegmentedControlItem value="grid">Grid</SegmentedControlItem>
  </>
);

function isChosen(name: string) {
  return screen.getByRole('radio', { name }).getAttribute('aria-checked') === 'true';
}

afterEach(cleanup);

describe('segmentedControl', () => {
  it('should choose another segment when uncontrolled', () => {
    const onValueChange = vi.fn();
    render(
      <SegmentedControl<View> defaultValue="list" onValueChange={onValueChange}>
        {items}
      </SegmentedControl>,
    );

    fireEvent.click(screen.getByRole('radio', { name: 'Grid' }));

    expect(onValueChange).toHaveBeenCalledExactlyOnceWith('grid');
    expect(isChosen('Grid')).toBe(true);
    expect(isChosen('List')).toBe(false);
  });

  it('should keep the chosen segment when it is pressed again', () => {
    const onValueChange = vi.fn();
    render(
      <SegmentedControl<View> defaultValue="list" onValueChange={onValueChange}>
        {items}
      </SegmentedControl>,
    );

    fireEvent.click(screen.getByRole('radio', { name: 'List' }));

    expect(onValueChange).not.toHaveBeenCalled();
    expect(isChosen('List')).toBe(true);
  });

  it('should follow its value when controlled', () => {
    const onValueChange = vi.fn();
    const { rerender } = render(
      <SegmentedControl<View> value="list" onValueChange={onValueChange}>
        {items}
      </SegmentedControl>,
    );

    fireEvent.click(screen.getByRole('radio', { name: 'Grid' }));
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith('grid');
    expect(isChosen('List')).toBe(true);

    rerender(
      <SegmentedControl<View> value="grid" onValueChange={onValueChange}>
        {items}
      </SegmentedControl>,
    );
    expect(isChosen('Grid')).toBe(true);
  });

  it('should not change when disabled', () => {
    const onValueChange = vi.fn();
    render(
      <SegmentedControl<View> defaultValue="list" onValueChange={onValueChange} disabled>
        {items}
      </SegmentedControl>,
    );

    fireEvent.click(screen.getByRole('radio', { name: 'Grid' }));

    expect(onValueChange).not.toHaveBeenCalled();
    expect(isChosen('List')).toBe(true);
  });
});
