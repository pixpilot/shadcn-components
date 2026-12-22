---
'@pixpilot/shadcn': patch
'@pixpilot/shadcn-ui': minor
---

Add `SegmentedControl` and `SegmentedControlItem`: a compact pill-shaped switch between a few choices, where one is always chosen. `onValueChange` is typed to the union of `value` and never gets an empty value.

Require a Radix Slider version that supports `thumbAlignment` and `preserveThumbOrder`.
