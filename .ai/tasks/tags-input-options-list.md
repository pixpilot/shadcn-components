# The list of `TagsInput` opens off the screen

Status: in progress · Depends on: none.

**Docs:** [shadcn-ui](../../packages/shadcn-ui/README.md)

## Goal

`TagsInput` with `options` shows its list under the field again, in every app. The same goes for `ArrayTags` and `TagsInputInLine` in `@pixpilot/formily-shadcn`, which draw it.

## Design

- **Seen** in `@pixpilot/shadcn-ui` 3.24.1, 2026-12-28, in billing's settings page: focus the field and the list is in the page, with the right entries, but at `x 0, y -84` and 96 px wide, so nobody sees it. Without `options` nothing is wrong. No error in the console.
- **Cause:** [`TagsInput.tsx`](../../packages/shadcn-ui/src/tags-input/TagsInput.tsx) has `<PopoverTrigger asChild>` around `TagsInputInline`. Radix hands its `ref` to that child, and [`TagsInputInline`](../../packages/shadcn-ui/src/tags-input/TagsInputInline.tsx) drops it, so the list has nothing to stand under. Until commit `1373ff1` (2026-01-30, "adds add button") a `<div className="w-full">` stood in between and took the `ref`.
- **Fix (built 2026-12-29):** a `PopoverAnchor` around the field instead of a trigger. The field opens the list itself, so there is no trigger's click to close it again; a click in the field doesn't count as outside.
- **Still to check:** removing a tag leaves the list as it was.
- **The arrow keys** look for the first `[cmdk-root]` of the whole page (`document.querySelector`), so with another command list open they may move that one. Look inside this field's own list instead.
- Changeset: `patch` for `@pixpilot/shadcn-ui`.

## Done when

- [x] `unit` The list is placed under the field, a click in it keeps the list open, one elsewhere closes it ([test](../../packages/shadcn-ui/test/tags-input/TagsInput.test.tsx)).
- [ ] `unit` With options: typing filters by label, picking adds the value, picking it again takes it off, and with `freeSolo={false}` nothing else can be added.
- [ ] `live` In Storybook, `WithOptions` of [`TagsInputInLine.stories.tsx`](../../packages/shadcn-ui/stories/TagsInputInLine.stories.tsx) and the one with options in [`tags-input-inline.stories.tsx`](../../packages/shadcn-formily/stories/tags-input-inline.stories.tsx): the list is under the field and as wide as it, with the mouse and with the keyboard, also at phone width. Seen 2026-12-29: `WithOptions` with the mouse.
- [ ] A screenshot of the open list in the stories' Playwright file, so it can't go unseen again.

## Open questions

- None.
