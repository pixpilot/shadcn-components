# `@pixpilot/shadcn-site`: the sign-in box

Status: todo · Depends on: [site-backgrounds](site-backgrounds.md), [site-decorations](site-decorations.md), [auth-email-step-way-back](auth-email-step-way-back.md).

**Docs:** [sign-in designs](../../designs/login/README.md), [shadcn-site](../../packages/shadcn-site/README.md), [shadcn-auth](../../packages/shadcn-auth/README.md)

Asked 2026-12-28 (user).

## Goal

Every app's sign-in page has the look of its pricing page, from shared packages, and changes look by changing its background or its box.

## Design

```mermaid
flowchart LR
    AUTH["shadcn-auth<br/>forms, steps, errors"] -->|form without its card| BOX
    subgraph SITE["shadcn-site"]
        BOX["Box<br/>title, form, terms"] -->|stands on| BACK["Any background"]
    end
```

- **A design is a box on a background,** so nine designs need one box part (name is a proposal):

  ```tsx
  <MovingDots>
    <SiteBox corners="crosshairs" title="Welcome to Acme" footer={<Terms />}>
      {form}
    </SiteBox>
  </MovingDots>
  ```

  | `corners`    | Designs       |
  | ------------ | ------------- |
  | `crosshairs` | 1, 11, 12, 16 |
  | `brackets`   | 5             |
  | `cut`        | 6             |
  | not set      | 13, 15, 20    |

- **The corners come from the [decorations](site-decorations.md).** The box is plain inside: no dots or lines behind the form.
- **The title and the terms are inside the box** in all nine, also where the picture shows them outside (1, 5, 6), so one part does it.
- **The forms stay in `@pixpilot/shadcn-auth`.** Neither package imports the other; the box takes any `children`.
- **What is missing there:** [`AuthForms`](../../packages/shadcn-auth/src/components/AuthForms.tsx) draws its own title, full-height page and [`AuthCard`](../../packages/shadcn-auth/src/components/AuthCard.tsx). It needs a way to leave them out. Without it, nothing changes for apps that use it today.
- **Inside the box** its words are 16 px or more, and buttons and fields look like the public pages' (`buttonClassName`, `mainButtonClassName`), dark and light.
- **The Google button is the filled one, white on dark** (2026-12-28, user). On light it is `#131314`, not pure black, and the coloured G never changes: [Google's rules](https://developers.google.com/identity/branding-guidelines).
- Changesets: `minor` for both packages.

## Done when

- [ ] `unit` The same form gives the same words, buttons and errors in every box.
- [ ] `live` The nine designs in Storybook, dark and light, at 1440 and 390 px, on the first step, the email step, a wrong address and "Check your email": they match their pictures, and nothing scrolls sideways.
- [ ] `live` `AuthForms` without a box looks as before.
- [ ] Typecheck, lint and tests pass.

## Open questions

- None.
