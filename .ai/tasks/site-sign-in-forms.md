# Sign-in designs that need new forms

Status: todo · Depends on: [site-sign-in-looks](site-sign-in-looks.md).

**Docs:** [sign-in designs](../../designs/login/README.md), [shadcn-auth](../../packages/shadcn-auth/README.md), [shadcn-site](../../packages/shadcn-site/README.md)

Asked 2026-12-28 (user).

## Goal

The three kept designs that change the forms themselves can be used like the other nine.

## Design

| Design                                                             | What the forms do differently                                                                    |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| [14 All cells](../../designs/login/14-all-cells.html)              | Every way to sign in, every field and every button is a full-width cell between thin lines       |
| [3 Ruled rows](../../designs/login/03-ruled-rows.html)             | The same cells without a box, as wide as the page and larger                                     |
| [4 Dashes and rings](../../designs/login/04-dashes-and-rings.html) | All ways side by side at once, with no separate email step; [`DashedCells`](site-decorations.md) |

- **Steps, checks and errors stay the ones of [`AuthForms`](../../packages/shadcn-auth/src/components/AuthForms.tsx);** only how they are drawn changes. No second copy of what happens when someone sends a form.
- **14 and 3 share their cells,** so build 14 first.
- **Same handlers as `AuthForms`:** an app changes design without changing its sign-in code. Dark and light. Changesets: `minor`.

## Done when

- [ ] `unit` One test runs over the three and `AuthForms`: the same handlers are called with the same values, for Google, the email link, a password, an invitation and a wrong address.
- [ ] `live` In Storybook, dark and light, at 1440 and 390 px, by mouse and by keyboard alone: they match their pictures.
- [ ] Typecheck, lint and tests pass.

## Open questions

- None.
