/**
 * Tests for SortableContainer.
 *
 * dnd-kit numbers the id its drag handles point `aria-describedby` at with a
 * module-level counter, so a server render and the client render that hydrates
 * it disagree (`DndDescribedBy-0` vs `DndDescribedBy-1`) and React reports a
 * hydration mismatch. The container passes React's `useId` instead, which is
 * the same on both sides.
 */

import { useSortable } from '@dnd-kit/sortable';
import { act } from '@testing-library/react';
import React from 'react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { SortableContainer } from '../../../src/components/array-sortable/SortableContainer';

vi.mock('@formily/react', () => ({
  useField: () => ({}),
}));

vi.mock('../../../src/hooks', () => ({
  useFormConfig: () => ({}),
}));

vi.mock('../../../src/utils', () => ({
  getArrayItemInfo: (_field: unknown, index: number) => ({ itemKey: `item-${index}` }),
}));

vi.mock('../../../src/components/array-base/array-context', () => ({
  useArrayContext: () => ({ sortable: true }),
}));

vi.mock('../../../src/components/array-common', () => ({
  useArrayDataSource: () => ['first', 'second'],
}));

function Handle({ id }: { id: string }) {
  const { attributes, listeners, setNodeRef } = useSortable({ id });

  return (
    <button ref={setNodeRef} type="button" {...attributes} {...listeners}>
      {id}
    </button>
  );
}

function SortableList() {
  return (
    <SortableContainer>
      <Handle id="item-0" />
      <Handle id="item-1" />
    </SortableContainer>
  );
}

describe('sortableContainer', () => {
  afterEach(() => {
    document.body.innerHTML = '';
    vi.restoreAllMocks();
  });

  it('hydrates the handles without a mismatch', async () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const container = document.createElement('div');
    container.innerHTML = renderToString(<SortableList />);
    document.body.append(container);

    const recoverableErrors: unknown[] = [];
    const root = await act(async () =>
      hydrateRoot(container, <SortableList />, {
        onRecoverableError: (error) => recoverableErrors.push(error),
      }),
    );

    expect(recoverableErrors).toStrictEqual([]);
    expect(consoleError).not.toHaveBeenCalled();

    const handle = container.querySelector('button');
    const describedBy = handle?.getAttribute('aria-describedby') ?? '';

    expect(describedBy).not.toBe('');
    expect(document.getElementById(describedBy)?.textContent).toContain(
      'To pick up a draggable item',
    );

    act(() => root.unmount());
  });
});
