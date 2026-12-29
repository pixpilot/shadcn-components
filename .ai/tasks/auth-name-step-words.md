# `@pixpilot/shadcn-auth`: plainer words on the name step

Status: todo · Depends on: none.

**Docs:** [shadcn-auth](../../packages/shadcn-auth/README.md)

Asked 2026-12-28 (user).

## Goal

The step that asks a new person's name uses everyday words, in every app.

## Design

| Now                              | New                             | In                                                                                                   |
| -------------------------------- | ------------------------------- | ---------------------------------------------------------------------------------------------------- |
| **Full name**                    | **Your name**                   | [`CompleteProfileFields`](../../packages/shadcn-auth/src/components/forms/CompleteProfileFields.tsx) |
| Finishing sign-in for `<email>`. | You’re signing in as `<email>`. | [`CompleteProfileForm`](../../packages/shadcn-auth/src/components/CompleteProfileForm.tsx)           |

- Only the words: the field keeps its id, name and checks.
- Same files and release as [auth-email-step-way-back](auth-email-step-way-back.md), so build them together. Changeset: `patch`.
- Tests of an app that look for "Full name" need the new label when it raises the package.

## Done when

- [ ] `unit` The tests of `CompleteProfileForm` look for the new words and pass.
- [ ] Typecheck, lint and tests pass.

## Open questions

- None.
