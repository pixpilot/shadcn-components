import type { TagsInputProps } from '../../src/tags-input';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { TagsInput } from '../../src/tags-input';

const options: TagsInputProps['options'] = [
  { value: 'CA', label: 'Canada' },
  { value: 'JP', label: 'Japan' },
];

/** Where floating-ui parks a popover that has nothing to stand next to. */
const NOT_PLACED = 'translate(0, -200%)';

function openList(onChange = vi.fn()) {
  render(
    <TagsInput
      value={[]}
      onChange={onChange}
      options={options}
      freeSolo={false}
      placeholder="Add a country"
    />,
  );
  const input = screen.getByPlaceholderText('Add a country');
  fireEvent.focus(input);
  return { input, onChange };
}

afterEach(cleanup);

describe('tagsInput with options', () => {
  it('should place the list next to the input', async () => {
    openList();

    const list = await screen.findByRole('dialog');
    await waitFor(() => {
      expect(list.parentElement?.style.transform).not.toBe('');
      expect(list.parentElement?.style.transform).not.toBe(NOT_PLACED);
    });
  });

  it('should keep the list open on a click in the input, and close it on one elsewhere', async () => {
    const { input } = openList();
    await screen.findByRole('dialog');

    fireEvent.pointerDown(input);
    fireEvent.click(input);
    expect(screen.queryByRole('dialog')).not.toBeNull();

    fireEvent.pointerDown(document.body);
    fireEvent.click(document.body);
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
  });

  it('should add the option that is picked', async () => {
    const { input, onChange } = openList();

    fireEvent.change(input, { target: { value: 'jap' } });
    fireEvent.click(await screen.findByRole('option', { name: 'Japan' }));

    expect(onChange).toHaveBeenCalledExactlyOnceWith(['JP']);
  });
});
