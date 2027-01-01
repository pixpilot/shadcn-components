# @pixpilot/shadcn-ui

## 3.24.2

### Patch Changes

- anchor TagsInput options and add login and pricing designs
- 9f79b31: `TagsInput` with `options` shows its list under the input again. It opened outside the screen, so nobody saw it.

## 3.24.1

### Patch Changes

- accept compatible UI kit versions across packages
- 02ddb56: Accept any compatible version of `@pixpilot/shadcn` and `@pixpilot/shadcn-ui` instead of one exact version, so an app installs a single copy of the UI kit. `@pixpilot/shadcn-ui` uses `@pixpilot/hash` 0.6, and `@pixpilot/shadcn` no longer lists it.
- Updated dependencies
- Updated dependencies [02ddb56]
  - @pixpilot/shadcn@2.6.1

## 3.24.0

### Minor Changes

- add MCP registry and server for dashboard components
- aba7eb4: Add `CollapsibleGroup`: a labelled group with an optional icon that opens and closes on click, with its content indented along a line. Groups can be nested.

## 3.23.0

### Minor Changes

- add segmented control
- 7dd5e49: Add `SegmentedControl` and `SegmentedControlItem`: a compact pill-shaped switch between a few choices, where one is always chosen. `onValueChange` is typed to the union of `value` and never gets an empty value.

  Require a Radix Slider version that supports `thumbAlignment` and `preserveThumbOrder`.

### Patch Changes

- Updated dependencies
- Updated dependencies [7dd5e49]
  - @pixpilot/shadcn@2.6.0

## 3.22.0

### Minor Changes

- add new components and update exports

### Patch Changes

- Updated dependencies
- Updated dependencies [6286729]
  - @pixpilot/shadcn@2.5.0

## 3.21.0

### Minor Changes

- enhance server-side rendering with `useId`

### Patch Changes

- 3ffedf3: CircleLoader: render its styles on the server and use `useId` for keyframe names, so server-rendered pages hydrate without a mismatch.

## 3.20.1

### Patch Changes

- declare rich text editor peer dependencies
- 07c3105: Declare `@tiptap/pm` and `@floating-ui/dom` as dependencies so consumers no longer get missing-peer warnings from the rich text editor's tiptap packages.

## 3.20.0

### Minor Changes

- add auth screens and brand logo
- d9bccdf: Add `Logo` (the square app icon, `/favicon.svg` by default) and `BrandLogo` (the icon with the brand name beside it), so apps show the brand the same way everywhere.

### Patch Changes

- d9bccdf: `ThemeModeSwitchInside` no longer causes a hydration mismatch: until it mounts in the browser it keeps its space but stays hidden and unchecked, then shows the real theme.

## 3.19.0

### Minor Changes

- add TypeToConfirmDialog component
- 9276091: Add `TypeToConfirmDialog` (`typeToConfirmDialog.show(...)` / `showTypeToConfirmDialog`): a destructive confirm dialog that enables its confirm button only once the user types an exact word, awaits an async `onConfirm` with a pending state, and stays open when it rejects.

## 3.18.1

### Patch Changes

- Updated dependencies
- Updated dependencies [0ad9383]
  - @pixpilot/shadcn@2.4.1

## 3.18.0

### Minor Changes

- add cursor pointer style to PaginationLink component

### Patch Changes

- Updated dependencies
- Updated dependencies
  - @pixpilot/shadcn@2.4.0

## 3.17.6

### Patch Changes

- remove unused Tailwind plugins
- e29bbee: Remove unused `tailwindcss-animate` and `@tailwindcss/typography` dependencies, which caused missing `tailwindcss` peer warnings in consumers.
- Updated dependencies
- Updated dependencies [e29bbee]
  - @pixpilot/shadcn@2.3.6

## 3.17.5

### Patch Changes

- update import path from `@internal/ui` to `@pixpilot/ui`
- Updated dependencies
  - @pixpilot/shadcn@2.3.5

## 3.17.4

### Patch Changes

- update import path from `@internal/ui` to `@pixpilot/ui`
- Updated dependencies
  - @pixpilot/shadcn@2.3.4

## 3.17.3

### Patch Changes

- update import path from `@internal/ui` to `@pixpilot/ui`
- Updated dependencies
  - @pixpilot/shadcn@2.3.3

## 3.17.2

### Patch Changes

- update import path from `@internal/ui` to `@pixpilot/ui`
- Updated dependencies
  - @pixpilot/shadcn@2.3.2

## 3.17.1

### Patch Changes

- 47c9806: fix lockfile
- Updated dependencies
- Updated dependencies [527081a]
- Updated dependencies [47c9806]
  - @pixpilot/shadcn@2.3.1

## 3.17.0

### Minor Changes

- allow input bounds to expand slider range

## 3.16.1

### Patch Changes

- preserve text selection in non-draggable drawers

## 3.16.0

### Minor Changes

- support provider portal containers

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn@2.3.0

## 3.15.0

### Minor Changes

- add `WithSearchIcon` story to showcase search input

## 3.14.0

### Minor Changes

- add `AlertToast` component reference in documentation

## 3.13.0

### Minor Changes

- export `AlertToast` component

## 3.12.1

### Patch Changes

- add resize observer for dynamic bounds updating

## 3.12.0

### Minor Changes

- enhance `toast.custom` functionality with render function support

## 3.11.0

### Minor Changes

- add loading overlay screenshot for fullscreen loader

## 3.10.0

### Minor Changes

- add `deferPointerDownOutside` prop for improved interaction handling

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn@2.2.0

## 3.9.0

### Minor Changes

- add `maxLength` and `autoFocus` props

## 3.8.0

### Minor Changes

- add `maxLength` prop with character counter
- c15b9d9: Add an optional `maxLength` prop to `RichTextEditor`. When set, input past the limit is rejected and a `current / max` character counter is rendered below the content area (styleable via `slots.characterCount.className`). The editor root now also exposes `data-slot="rich-text-editor"`.

## 3.7.0

### Minor Changes

- refactor dialog and drawer components to use OverlayPanel

## 3.6.1

### Patch Changes

- update data-slot attributes for DrawerHeader, DrawerBody, and DrawerFooter

## 3.6.0

### Minor Changes

- add support for custom TipTap extensions

## 3.5.1

### Patch Changes

- 03d2649: fix release

## 3.5.0

### Minor Changes

- add optional className prop for customization

## 3.4.0

### Minor Changes

- enhance editor layout for constrained height

## 3.3.0

### Minor Changes

- update drawer dimensions and add new screenshot test

### Patch Changes

- adjust max-width for right and left drawer directions
- Updated dependencies
  - @pixpilot/shadcn@2.1.0

## 3.2.0

### Minor Changes

- add close button to drawer content

## 3.1.0

### Minor Changes

- fix drawer spacing

## 3.0.0

### Major Changes

- add overlay registry and drawer support

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn@2.0.0

## 2.1.0

### Minor Changes

- add schema shape validation

## 2.0.1

### Patch Changes

- a04e977: provenance release
- Updated dependencies [a04e977]
  - @pixpilot/shadcn@1.4.1

## 2.0.0

### Major Changes

- 97065da: new release

### Minor Changes

- add MCP metadata for shadcn UI components

## 1.39.0

### Minor Changes

- add per-item array styling stories

### Patch Changes

- format JSON components list and improve prop descriptions

## 1.38.0

### Minor Changes

- adds mcp

## 1.37.0

### Minor Changes

- add Tooltip component and related stories

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn@1.4.0

## 1.36.0

### Minor Changes

- add sizes variant with screenshot functionality

## 1.35.0

### Minor Changes

- add clear button functionality and improve props handling

## 1.34.0

### Minor Changes

- enhance dialog registration and management

## 1.33.0

### Minor Changes

- implement dialog registration and management

## 1.32.1

### Patch Changes

- adjust padding and margins for Dialog components

## 1.32.0

### Minor Changes

- enhance Dialog component with new DialogClose functionality and improved styling

## 1.31.0

### Minor Changes

- enhance DialogContent styling and add WideCardsRow story

## 1.30.1

### Patch Changes

- simplify Card component and remove marginBottom prop

## 1.30.0

### Minor Changes

- add Card component and related stories

## 1.29.2

### Patch Changes

- correct typo in 'use client' directive

## 1.29.1

### Patch Changes

- update package versions for release
- 65120f4: fix release
- Updated dependencies [65120f4]
  - @pixpilot/shadcn@1.3.1

## 1.29.0

### Minor Changes

- add `asChild` prop for rendering as a child element

## 1.28.0

### Minor Changes

- add link popover with target options

## 1.27.0

### Minor Changes

- enhance component with title, description, and close button

## 1.26.0

### Minor Changes

- refactor loading prop to show and add delayed visibility hook

## 1.25.0

### Minor Changes

- enhance Alert component with structured layout and new story examples

## 1.24.0

### Minor Changes

- add id prop support across various components for improved accessibility

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn@1.3.0

## 1.23.0

### Minor Changes

- enhance ID handling for Select component

## 1.22.0

### Minor Changes

- implement `getId` utility for consistent ID generation

## 1.21.2

### Patch Changes

- simplify ColorPickerSwatch usage in Button and Input components

## 1.21.1

### Patch Changes

- 4237cd7: fix release
- Updated dependencies [4237cd7]
  - @pixpilot/shadcn@1.2.7

## 1.21.0

### Minor Changes

- enhance ColorPickerSwatch functionality and update tests

## 1.20.0

### Minor Changes

- support reset-to-inherit swatch

## 1.19.4

### Patch Changes

- update color handling to use `swatchColor`
- Updated dependencies
  - @pixpilot/shadcn@1.2.6

## 1.19.3

### Patch Changes

- simplify swatchChildren assignment logic

## 1.19.2

### Patch Changes

- correct swatchChildren assignment logic

## 1.19.1

### Patch Changes

- fix reset title

## 1.19.0

### Minor Changes

- add reset options and clear button functionality

## 1.18.2

### Patch Changes

- enhance display with truncation and clear button

## 1.18.1

### Patch Changes

- 01ccd0c: fix release
- Updated dependencies [01ccd0c]
  - @pixpilot/shadcn@1.2.5

## 1.18.0

### Minor Changes

- update Storybook configuration and dependencies

### Patch Changes

- package issue
- Updated dependencies
  - @pixpilot/shadcn@1.2.4

## 1.17.1

### Patch Changes

- 3d902a3: new release
- Updated dependencies [3d902a3]
  - @pixpilot/shadcn@1.2.3

## 1.17.0

### Minor Changes

- add README and scaffoldfy configuration for package generator

## 1.16.0

### Minor Changes

- add optional `disabled` and `className` props to BaseSelectProps

## 1.15.0

### Minor Changes

- add optional `id` prop to BaseSelectProps

## 1.14.0

### Minor Changes

- implement nesting support in DialogProvider

## 1.13.0

### Minor Changes

- update variant handling for ConfirmationDialog

## 1.12.1

### Patch Changes

- remove unnecessary DialogClose component

## 1.12.0

### Minor Changes

- enhance `description` prop type to support React nodes

## 1.11.1

### Patch Changes

- cc5d0dc: new fix release
- Updated dependencies [cc5d0dc]
  - @pixpilot/shadcn@1.2.2

## 1.11.0

### Minor Changes

- add onReplace callback and related logic

## 1.10.7

### Patch Changes

- refactor FormFileUploadOptions and update imports

## 1.10.6

### Patch Changes

- update upload options type and logic

## 1.10.5

### Patch Changes

- clear upload warning feedback on single file deletion

## 1.10.4

### Patch Changes

- update change icon visibility logic

## 1.10.3

### Patch Changes

- update message display logic based on image presence

## 1.10.2

### Patch Changes

- update size handling and component structure
- remove unnecessary delay in upload success handling
- Updated dependencies
  - @pixpilot/shadcn@1.2.1

## 1.10.1

### Patch Changes

- update message display logic in `MessageComponent`

## 1.10.0

### Minor Changes

- refactor file handling and improve error management

## 1.9.0

### Minor Changes

- add `clearable` prop to AvatarUpload component

## 1.8.0

### Minor Changes

- enhance file upload components with improved type handling and mapping

## 1.7.0

### Minor Changes

- add onSuccess and onError callbacks to file upload components

## 1.6.0

### Minor Changes

- add onChange and onError callbacks to upload components

## 1.5.0

### Minor Changes

- update file upload display text and add story

### Patch Changes

- pass onChange to useFileUploadProgressCallbacks

## 1.4.0

### Minor Changes

- removed iconSize

## 1.3.1

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn@1.2.0

## 1.3.0

### Minor Changes

- enhance dialog component with container support and backdrop click prevention

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn@1.1.0

## 1.2.2

### Patch Changes

- ensure className is applied to PopoverContent

## 1.2.1

### Patch Changes

- reorganize PopoverContent components and styles

## 1.2.0

### Minor Changes

- add support for multiple selection and update props

## 1.1.2

### Patch Changes

- enhance button selection handling and class management

## 1.1.1

### Patch Changes

- extract button classes to a constant

## 1.1.0

### Minor Changes

- export ColorPickerContent component

## 1.0.0

### Major Changes

- 47dbbfb: new release

### Patch Changes

- Updated dependencies [47dbbfb]
  - @pixpilot/shadcn@1.0.0

## 0.67.1

### Patch Changes

- ffaab2d: new release
- Updated dependencies [ffaab2d]
  - @pixpilot/shadcn@0.11.1

## 0.67.0

### Minor Changes

- introduce `ButtonExtended` component and update related imports

## 0.66.0

### Minor Changes

- introduce `ToggleButton` component and update `IconToggle`

## 0.65.0

### Minor Changes

- add `SetValueWithForm` story and improve controlled value handling

## 0.64.0

### Minor Changes

- return ID from toast methods and update dismiss functionality

## 0.63.1

### Patch Changes

- ensure variant is included in toast message options

## 0.63.0

### Minor Changes

- simplify toast options handling

## 0.62.0

### Minor Changes

- add non-dismissible toast option

## 0.61.0

### Minor Changes

- enhance toast functionality with custom component support

## 0.60.1

### Patch Changes

- update message prop type to support React nodes

## 0.60.0

### Minor Changes

- enhance alert component with icon support and improved children rendering

## 0.59.0

### Minor Changes

- add support for rendering alerts with children only

## 0.58.0

### Minor Changes

- introduce `FileUploadRoot` and refactor `FileUploadInline`

## 0.57.2

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn@0.11.0

## 0.57.1

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn@0.10.1

## 0.57.0

### Minor Changes

- improve loading behavior with immediate mount option

## 0.56.0

### Minor Changes

- 5fe21ce: new release

### Patch Changes

- Updated dependencies [5fe21ce]
  - @pixpilot/shadcn@0.10.0

## 0.55.0

### Minor Changes

- add slots for customizable inner elements' props

## 0.54.0

### Minor Changes

- add slots for customizable tooltip and loader props

### Patch Changes

- remove unnecessary file path from README

## 0.53.0

### Minor Changes

- support React nodes for tooltips and enhance tooltip rendering

## 0.52.2

### Patch Changes

- adjust loader placement for ghost variant

## 0.52.1

### Patch Changes

- remove unnecessary class from Loader2 component

## 0.52.0

### Minor Changes

- add variant methods for toast notifications

## 0.51.0

### Minor Changes

- enhance component with additional props and fullscreen support

## 0.50.0

### Minor Changes

- add optional description prop to AlertToastProps

## 0.49.0

### Minor Changes

- update description prop to support React nodes

## 0.48.0

### Minor Changes

- adds add button

## 0.47.0

### Minor Changes

- add ButtonGroup and ToggleGroup components
- enhance component creation guidelines

### Patch Changes

- Updated dependencies
- Updated dependencies
  - @pixpilot/shadcn@0.9.0

## 0.46.1

### Patch Changes

- simplify color classes for better readability

## 0.46.0

### Minor Changes

- refactor to use options instead of labels for rating component

## 0.45.0

### Minor Changes

- add Rating component to shadcn-ui and shadcn-formily packages

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn@0.8.0

## 0.44.0

### Minor Changes

- add placeholder support to RichTextEditor

## 0.43.0

### Minor Changes

- add TagsInput component for inline tag management

## 0.42.0

### Minor Changes

- improve clearable button positioning in Select component

## 0.41.0

### Minor Changes

- enhance Select component with position prop for SelectContent
- enhance array item editing with titles and descriptions

## 0.40.0

### Minor Changes

- add Popover component and related functionality

## 0.39.0

### Minor Changes

- add tooltip mode for toolbar buttons

### Patch Changes

- ensure proper button functionality and accessibility

## 0.38.1

### Patch Changes

- 2792697: new release
- Updated dependencies [2792697]
  - @pixpilot/shadcn@0.7.1

## 0.38.0

### Minor Changes

- add `iconSize` prop for customizable icon dimensions

### Patch Changes

- update SVG mask class for improved sizing

## 0.37.1

### Patch Changes

- update class name for SVG mask styling

## 0.37.0

### Minor Changes

- add IconToggle component with customizable icons

## 0.36.0

### Minor Changes

- add link and text alignment support

## 0.35.0

### Minor Changes

- refactor editor component and add toolbar

## 0.34.0

### Minor Changes

- rename toolbarOptions to toolbarItems and update related functionality

## 0.33.0

### Minor Changes

- enhance editor functionality and add ToolbarButton component

## 0.32.0

### Minor Changes

- add AlertToast stories

## 0.31.1

### Patch Changes

- rename `popover` prop to `popoverProps` for consistency

## 0.31.0

### Minor Changes

- enhance icon picker with improved button styling and icon display

## 0.30.0

### Minor Changes

- add showValueText and emptyText props
- add tooltips to Array operation buttons

## 0.29.0

### Minor Changes

- refactor theme props in dropdown and switch components

## 0.28.0

### Minor Changes

- remove ThemeToggle component and related stories

## 0.27.0

### Minor Changes

- add theme toggle components and update exports

## 0.26.0

### Minor Changes

- add data-slot attributes for improved accessibility

## 0.25.1

### Patch Changes

- spread `rest` props to `ColorPickerContent`

## 0.25.0

### Minor Changes

- add contentProps for customization and new story

## 0.24.0

### Minor Changes

- fix focus issue and adds contentProps-width

## 0.23.0

### Minor Changes

- add sections prop to control UI rendering

## 0.22.0

### Minor Changes

- add formatDisplayValue prop and enhance ColorPicker stories

## 0.21.0

### Minor Changes

- enhance color picker with preset colors and tooltips

## 0.20.0

### Minor Changes

- add ColorSelect component for color selection

## 0.19.0

### Minor Changes

- add keyboard navigation support for cycle mode

## 0.18.0

### Minor Changes

- add `as` prop to Layout components for flexible element rendering

## 0.17.0

### Minor Changes

- add SliderSelect component and related functionality

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn@0.7.0

## 0.16.1

### Patch Changes

- update input prop type in SliderInput

## 0.16.0

### Minor Changes

- implement Slider and SliderInput components

## 0.15.1

### Patch Changes

- fix npm installation issue
- Updated dependencies [82285a5]
  - @pixpilot/shadcn@0.6.1

## 0.15.0

### Minor Changes

- enhance color parsing and alpha handling

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn@0.6.0

## 0.14.0

### Minor Changes

- add ColorPicker component with Formily integration
- add slot and className to Card component

## 0.13.0

### Minor Changes

- adds ColorPicker component

## 0.12.0

### Minor Changes

- enhance TabsList with customizable className support

### Patch Changes

- correct className handling in TabsList component

## 0.11.0

### Minor Changes

- add ScaledPreview component with customizable scaling
- introduce TabsContext for variant management

## 0.10.0

### Minor Changes

- add Tabs component with variants and stories

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn@0.5.0

## 0.9.1

### Patch Changes

- enhance tooltip functionality for disabled buttons

## 0.9.0

### Minor Changes

- enhanced schema fields

### Patch Changes

- update buttonText handling for file upload

## 0.8.0

### Minor Changes

- add Layout, LayoutHeader, LayoutFooter, and LayoutMain components

## 0.7.0

### Minor Changes

- renames Spinner to CircleLoader

## 0.6.0

### Minor Changes

- add Formily-connected AvatarUpload component

## 0.5.1

### Patch Changes

- fixes bundle type generation issue

## 0.5.0

### Minor Changes

- refactor array components and improve type safety

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn@0.4.0

## 0.4.4

### Patch Changes

- 6c1ff42: ensure release
- Updated dependencies [6c1ff42]
  - @pixpilot/shadcn@0.3.2

## 0.4.3

### Patch Changes

- remove unused export and update bundle settings

## 0.4.2

### Patch Changes

- update imports for Alert and ConfirmationDialog components
- fix import and exports
- Updated dependencies
- Updated dependencies
  - @pixpilot/shadcn@0.3.1

## 0.4.1

### Patch Changes

- disable minification and update external dependencies

## 0.4.0

### Minor Changes

- adds rich text editor
- refactor FileUpload component and add FileUploadItems

### Patch Changes

- Updated dependencies
- Updated dependencies
  - @pixpilot/shadcn@0.3.0

## 0.3.0

### Minor Changes

- enhance file upload integration and configuration
- fix file upload

### Patch Changes

- Updated dependencies
- Updated dependencies
  - @pixpilot/shadcn@0.2.0

## 0.2.0

### Minor Changes

- adds AvatarUpload
- include msw script

## 0.1.0

### Minor Changes

- adds icon selector

## 0.0.7

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn@0.1.11

## 0.0.6

### Patch Changes

- fix release
- Updated dependencies
  - @pixpilot/shadcn@0.1.10

## 0.0.5

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn@0.1.9

## 0.0.4

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn@0.1.8

## 0.0.3

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn@0.1.7

## 0.0.2

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn@0.1.6

## 0.0.1

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn@0.1.0
