---
'@pixpilot/formily-shadcn': patch
---

Sortable arrays: give the drag-and-drop context a `useId`-based id, so a server-rendered form's drag handles hydrate with the same `aria-describedby` instead of a `DndDescribedBy-0` / `DndDescribedBy-1` mismatch.
