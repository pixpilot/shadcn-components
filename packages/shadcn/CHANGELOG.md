# @pixpilot/shadcn

## 2.6.1

### Patch Changes

- accept compatible UI kit versions across packages
- 02ddb56: Accept any compatible version of `@pixpilot/shadcn` and `@pixpilot/shadcn-ui` instead of one exact version, so an app installs a single copy of the UI kit. `@pixpilot/shadcn-ui` uses `@pixpilot/hash` 0.6, and `@pixpilot/shadcn` no longer lists it.

## 2.6.0

### Minor Changes

- add segmented control

### Patch Changes

- 7dd5e49: Add `SegmentedControl` and `SegmentedControlItem`: a compact pill-shaped switch between a few choices, where one is always chosen. `onValueChange` is typed to the union of `value` and never gets an empty value.

  Require a Radix Slider version that supports `thumbAlignment` and `preserveThumbOrder`.

## 2.5.0

### Minor Changes

- add new components and update exports
- 6286729: Add the shadcn/ui `Progress`, `Skeleton`, `Collapsible` (`CollapsibleTrigger`, `CollapsibleContent`) and `ScrollArea` (`ScrollBar`) components, on `radix-ui`. `Progress` passes its `value` to the Radix root, so the bar reports `aria-valuenow`.

## 2.4.1

### Patch Changes

- add `@floating-ui/react` as a dependency
- 0ad9383: fix(deps): add `@floating-ui/react` as a dependency to satisfy the `@diceui/tags-input` peer requirement in consuming apps

## 2.4.0

### Minor Changes

- add children prop to PaginationLink component
- add cursor pointer style to PaginationLink component

## 2.3.6

### Patch Changes

- remove unused Tailwind plugins
- e29bbee: Remove unused `tailwindcss-animate` and `@tailwindcss/typography` dependencies, which caused missing `tailwindcss` peer warnings in consumers.

## 2.3.5

### Patch Changes

- update import path from `@internal/ui` to `@pixpilot/ui`

## 2.3.4

### Patch Changes

- update import path from `@internal/ui` to `@pixpilot/ui`

## 2.3.3

### Patch Changes

- update import path from `@internal/ui` to `@pixpilot/ui`

## 2.3.2

### Patch Changes

- update import path from `@internal/ui` to `@pixpilot/ui`

## 2.3.1

### Patch Changes

- pin `@diceui/tags-input` to 0.7.2
- 527081a: Pin `@diceui/tags-input` to `0.7.2`. The `^0.7.2` range resolved to `0.7.3`, which depends on the never-published `@diceui/shared@0.12.1`, breaking every fresh install of the package (including `npx` runs of the MCP servers).
- 47c9806: fix lockfile

## 2.3.0

### Minor Changes

- support provider portal containers

## 2.2.0

### Minor Changes

- add `deferPointerDownOutside` prop for improved interaction handling

## 2.1.0

### Minor Changes

- update drawer dimensions and add new screenshot test

## 2.0.0

### Major Changes

- add overlay registry and drawer support

## 1.4.1

### Patch Changes

- a04e977: provenance release

## 1.4.0

### Minor Changes

- add Tooltip component and related stories

## 1.3.1

### Patch Changes

- 65120f4: fix release

## 1.3.0

### Minor Changes

- add id prop support across various components for improved accessibility

## 1.2.7

### Patch Changes

- 4237cd7: fix release

## 1.2.6

### Patch Changes

- keep workspace packages in source during HMR

## 1.2.5

### Patch Changes

- 01ccd0c: fix release

## 1.2.4

### Patch Changes

- package issue

## 1.2.3

### Patch Changes

- 3d902a3: new release

## 1.2.2

### Patch Changes

- cc5d0dc: new fix release

## 1.2.1

### Patch Changes

- update size handling and component structure

## 1.2.0

### Minor Changes

- enhance dialog component with container context and overlay behavior

## 1.1.0

### Minor Changes

- enhance dialog component with container support and backdrop click prevention

## 1.0.0

### Major Changes

- 47dbbfb: new release

## 0.11.1

### Patch Changes

- ffaab2d: new release

## 0.11.0

### Minor Changes

- restructure form exports and prevent accidental re-export

## 0.10.1

### Patch Changes

- remove unused `form` export from index

## 0.10.0

### Minor Changes

- 5fe21ce: new release

## 0.9.0

### Minor Changes

- add ButtonGroup and ToggleGroup components
- enhance component creation guidelines

## 0.8.0

### Minor Changes

- add `Rating` component to default component registry

## 0.7.1

### Patch Changes

- 2792697: new release

## 0.7.0

### Minor Changes

- add contentProps support to Select component

## 0.6.1

### Patch Changes

- 82285a5: update pnpm lock file

## 0.6.0

### Minor Changes

- enhance color parsing and alpha handling

## 0.5.0

### Minor Changes

- add Tabs component with variants and stories

## 0.4.0

### Minor Changes

- refactor schema field components and update README

## 0.3.2

### Patch Changes

- 6c1ff42: ensure release

## 0.3.1

### Patch Changes

- update imports for Alert and ConfirmationDialog components
- fix import and exports

## 0.3.0

### Minor Changes

- refactor FileUpload component and add FileUploadItems

### Patch Changes

- adjust padding in FileUpload component

## 0.2.0

### Minor Changes

- implement new FileUpload
- fix file upload

## 0.1.11

### Patch Changes

- improve button

## 0.1.10

### Patch Changes

- fix release

## 0.1.9

### Patch Changes

- fix bundler

## 0.1.8

### Patch Changes

- test

## 0.1.7

### Patch Changes

- test publish

## 0.1.6

### Patch Changes

- test publish

## 0.1.0

### Minor Changes

- test publish
