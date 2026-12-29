# `@pixpilot/shadcn-auth`: the email step names a password only when there is one

Status: todo · Depends on: none.

**Docs:** [shadcn-auth](../../packages/shadcn-auth/README.md)

Asked 2026-12-28 (user).

## Goal

In an app without passwords, the step that emails a sign-in link no longer ends with **Sign in with a password instead**.

## Design

- **Now:** [`MagicLinkForm`](../../packages/shadcn-auth/src/components/MagicLinkForm.tsx) always shows those words when it can go back. [`AuthForms`](../../packages/shadcn-auth/src/components/AuthForms.tsx) always gives it a way back, so an app with only Google and email links offers a password it doesn't have.
- **The words depend on `onSignIn`**, which `AuthForms` has both for open password sign-in and for invited accounts (`credentialsDisclosureLabel`):

  | The app has                                                  | The button says                       |
  | ------------------------------------------------------------ | ------------------------------------- |
  | Passwords for everyone, or for invited accounts (`onSignIn`) | **Sign in with a password instead**   |
  | No passwords                                                 | **Back to sign in**, as after sending |

- `MagicLinkForm` gets an optional prop for it (proposal: `hasPasswordSignIn`, default `true`, so nobody who uses the form alone sees a change).
- **[`EmailOtpForm`](../../packages/shadcn-auth/src/components/EmailOtpForm.tsx) the same way.** It hides the button when `onSignUp` is missing too, so with invited accounts only there is no way back from the code step.
- Changeset: `patch`.

## Done when

- [ ] `unit` `AuthForms`, for the link step and the code step: with passwords, with invited accounts only, and with neither; the words fit, and the button opens the first step.
- [ ] Typecheck, lint and tests pass.

## Open questions

- None.
