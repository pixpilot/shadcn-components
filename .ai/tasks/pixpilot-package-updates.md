# One copy of the UI kit, and the latest hash

Status: done · Depends on: none.

**Docs:** [shadcn-ui](../../packages/shadcn-ui/README.md), [shadcn-dashboard](../../packages/shadcn-dashboard/README.md)

## Goal

An app on the latest pixpilot packages installs one copy of `shadcn`, `shadcn-ui` and `hash`.

## Design

- **Found in** one of our apps (2026-12-23): it installs an old `hash`, and needs `overrides` to get one copy of the UI kit. With two copies, dialogs opened from one do not see the overlay provider of the other.
- **`@pixpilot/hash`** `^0.2.1` → `^0.6.0` in [pnpm-workspace.yaml](../../pnpm-workspace.yaml). `simpleHash` did not change; 0.6 only adds `sha256Hex`. Only [toast.tsx](../../packages/shadcn-ui/src/toast/toast.tsx) uses it: `packages/shadcn` lists it but never imports it, so remove it there.
- **Exact versions between our packages:** `workspace:*` publishes an exact version, so `shadcn-dashboard` 0.2.0 needs exactly `shadcn-ui` 3.24.0, and an older dashboard brings an older `shadcn-ui` along. Change `workspace:*` to `workspace:^` for `@pixpilot/shadcn` and `@pixpilot/shadcn-ui` in the dependencies of `shadcn-ui`, `shadcn-auth`, `shadcn-dashboard`, `shadcn-formily` and `shadcn-kanban`.
- **Changeset:** `patch` for every package changed.

## Done when

- [x] `unit` Tests and typecheck pass.
- [x] `integ` `pnpm pack` of `shadcn-dashboard` shows `^` ranges for `@pixpilot/shadcn` and `@pixpilot/shadcn-ui`.
- [x] `integ` `pnpm why -r @pixpilot/hash` shows only 0.6.x from our own packages.

## Open questions

- None.

## Report

**Changes beyond the task file**

- `pnpm-lock.yaml`: pnpm also rewrote how it notes vitest's `jsdom` peer. No version changed there.

**Unverified**

- One copy in a real app: not tried; it needs the release first. `pnpm pack` of all five packages shows `^` ranges.

**Risks before production**

- Old `hash` in this repo: Open (untracked): `storybook-addon-playwright` 7.15.0 still brings 0.2.1, for development only, so apps don't get it from our packages; next: raise it in the addon's own repo.
- Already published versions: Open (untracked): they keep their exact ranges; next: update every pixpilot package in an app together, then remove its `overrides`.

**Needs you**

1. Review, commit and release (changeset: `.changeset/one-ui-kit-copy.md`). Pull first: `main` is one release commit behind.
