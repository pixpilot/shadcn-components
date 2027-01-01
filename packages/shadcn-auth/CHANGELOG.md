# @pixpilot/shadcn-auth

## 2.1.6

### Patch Changes

- accept compatible UI kit versions across packages
- 02ddb56: Accept any compatible version of `@pixpilot/shadcn` and `@pixpilot/shadcn-ui` instead of one exact version, so an app installs a single copy of the UI kit. `@pixpilot/shadcn-ui` uses `@pixpilot/hash` 0.6, and `@pixpilot/shadcn` no longer lists it.
- Updated dependencies
- Updated dependencies
- Updated dependencies [02ddb56]
  - @pixpilot/shadcn@2.6.1
  - @pixpilot/shadcn-ui@3.24.1

## 2.1.5

### Patch Changes

- Updated dependencies
- Updated dependencies [aba7eb4]
  - @pixpilot/shadcn-ui@3.24.0

## 2.1.4

### Patch Changes

- Updated dependencies
- Updated dependencies
- Updated dependencies [7dd5e49]
  - @pixpilot/shadcn@2.6.0
  - @pixpilot/shadcn-ui@3.23.0

## 2.1.3

### Patch Changes

- Updated dependencies
- Updated dependencies
- Updated dependencies [6286729]
  - @pixpilot/shadcn@2.5.0
  - @pixpilot/shadcn-ui@3.22.0

## 2.1.2

### Patch Changes

- Updated dependencies
- Updated dependencies [3ffedf3]
  - @pixpilot/shadcn-ui@3.21.0

## 2.1.1

### Patch Changes

- Updated dependencies
- Updated dependencies [07c3105]
  - @pixpilot/shadcn-ui@3.20.1

## 2.1.0

### Minor Changes

- d9bccdf: Add the sign-in callback page as a hook and a screen: `useAuthCallback` reads the code from the redirect URL, hands it to your `exchangeCode` once (Strict Mode safe) and returns its status, which `AuthCallbackScreen` renders; `readCallbackParams` is exported too. Add `SignedOutScreen`, the page signing out lands on, with links back to sign-in, home and contact.
- add auth screens and brand logo
- d9bccdf: Add `SignInScreen`: a full-page "Authentication Required" prompt with a sign-in button, shown in place of a page (such as a browser extension view) until the user signs in. Every line of copy can be overridden, and a failed `onSignIn` shows an error under the button.

### Patch Changes

- Updated dependencies
- Updated dependencies [d9bccdf]
- Updated dependencies [d9bccdf]
  - @pixpilot/shadcn-ui@3.20.0

## 2.0.3

### Patch Changes

- Updated dependencies
- Updated dependencies [9276091]
  - @pixpilot/shadcn-ui@3.19.0

## 2.0.2

### Patch Changes

- Updated dependencies
- Updated dependencies [0ad9383]
  - @pixpilot/shadcn@2.4.1
  - @pixpilot/shadcn-ui@3.18.1

## 2.0.1

### Patch Changes

- Updated dependencies
- Updated dependencies
- Updated dependencies
  - @pixpilot/shadcn@2.4.0
  - @pixpilot/shadcn-ui@3.18.0

## 2.0.0

### Major Changes

- 704fee8: change to stracture

### Minor Changes

- expand authentication components

## 1.1.28

### Patch Changes

- Updated dependencies
- Updated dependencies
- Updated dependencies [e29bbee]
  - @pixpilot/shadcn@2.3.6
  - @pixpilot/shadcn-ui@3.17.6

## 1.1.27

### Patch Changes

- Updated dependencies
- Updated dependencies
  - @pixpilot/shadcn@2.3.5
  - @pixpilot/shadcn-ui@3.17.5

## 1.1.26

### Patch Changes

- Updated dependencies
- Updated dependencies
  - @pixpilot/shadcn@2.3.4
  - @pixpilot/shadcn-ui@3.17.4

## 1.1.25

### Patch Changes

- Updated dependencies
- Updated dependencies
  - @pixpilot/shadcn@2.3.3
  - @pixpilot/shadcn-ui@3.17.3

## 1.1.24

### Patch Changes

- Updated dependencies
- Updated dependencies
  - @pixpilot/shadcn@2.3.2
  - @pixpilot/shadcn-ui@3.17.2

## 1.1.23

### Patch Changes

- 47c9806: fix lockfile
- Updated dependencies
- Updated dependencies [527081a]
- Updated dependencies [47c9806]
  - @pixpilot/shadcn@2.3.1
  - @pixpilot/shadcn-ui@3.17.1

## 1.1.22

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@3.17.0

## 1.1.21

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@3.16.1

## 1.1.20

### Patch Changes

- Updated dependencies
- Updated dependencies
  - @pixpilot/shadcn@2.3.0
  - @pixpilot/shadcn-ui@3.16.0

## 1.1.19

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@3.15.0

## 1.1.18

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@3.14.0

## 1.1.17

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@3.13.0

## 1.1.16

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@3.12.1

## 1.1.15

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@3.12.0

## 1.1.14

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@3.11.0

## 1.1.13

### Patch Changes

- Updated dependencies
- Updated dependencies
  - @pixpilot/shadcn@2.2.0
  - @pixpilot/shadcn-ui@3.10.0

## 1.1.12

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@3.9.0

## 1.1.11

### Patch Changes

- Updated dependencies
- Updated dependencies [c15b9d9]
  - @pixpilot/shadcn-ui@3.8.0

## 1.1.10

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@3.7.0

## 1.1.9

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@3.6.1

## 1.1.8

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@3.6.0

## 1.1.7

### Patch Changes

- Updated dependencies [03d2649]
  - @pixpilot/shadcn-ui@3.5.1

## 1.1.6

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@3.5.0

## 1.1.5

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@3.4.0

## 1.1.4

### Patch Changes

- Updated dependencies
- Updated dependencies
- Updated dependencies
  - @pixpilot/shadcn@2.1.0
  - @pixpilot/shadcn-ui@3.3.0

## 1.1.3

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@3.2.0

## 1.1.2

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@3.1.0

## 1.1.1

### Patch Changes

- Updated dependencies
- Updated dependencies
  - @pixpilot/shadcn@2.0.0
  - @pixpilot/shadcn-ui@3.0.0

## 1.1.0

### Minor Changes

- add schema shape validation

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@2.1.0

## 1.0.68

### Patch Changes

- a04e977: provenance release
- Updated dependencies [a04e977]
  - @pixpilot/shadcn@1.4.1
  - @pixpilot/shadcn-ui@2.0.1

## 1.0.67

### Patch Changes

- Updated dependencies
- Updated dependencies [97065da]
  - @pixpilot/shadcn-ui@2.0.0

## 1.0.66

### Patch Changes

- Updated dependencies
- Updated dependencies
  - @pixpilot/shadcn-ui@1.39.0

## 1.0.65

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.38.0

## 1.0.64

### Patch Changes

- Updated dependencies
- Updated dependencies
  - @pixpilot/shadcn@1.4.0
  - @pixpilot/shadcn-ui@1.37.0

## 1.0.63

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.36.0

## 1.0.62

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.35.0

## 1.0.61

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.34.0

## 1.0.60

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.33.0

## 1.0.59

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.32.1

## 1.0.58

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.32.0

## 1.0.57

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.31.0

## 1.0.56

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.30.1

## 1.0.55

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.30.0

## 1.0.54

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.29.2

## 1.0.53

### Patch Changes

- 65120f4: fix release
- Updated dependencies
- Updated dependencies [65120f4]
  - @pixpilot/shadcn-ui@1.29.1
  - @pixpilot/shadcn@1.3.1

## 1.0.52

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.29.0

## 1.0.51

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.28.0

## 1.0.50

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.27.0

## 1.0.49

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.26.0

## 1.0.48

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.25.0

## 1.0.47

### Patch Changes

- Updated dependencies
- Updated dependencies
  - @pixpilot/shadcn@1.3.0
  - @pixpilot/shadcn-ui@1.24.0

## 1.0.46

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.23.0

## 1.0.45

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.22.0

## 1.0.44

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.21.2

## 1.0.43

### Patch Changes

- 4237cd7: fix release
- Updated dependencies [4237cd7]
  - @pixpilot/shadcn@1.2.7
  - @pixpilot/shadcn-ui@1.21.1

## 1.0.42

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.21.0

## 1.0.41

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.20.0

## 1.0.40

### Patch Changes

- Updated dependencies
- Updated dependencies
  - @pixpilot/shadcn@1.2.6
  - @pixpilot/shadcn-ui@1.19.4

## 1.0.39

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.19.3

## 1.0.38

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.19.2

## 1.0.37

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.19.1

## 1.0.36

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.19.0

## 1.0.35

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.18.2

## 1.0.34

### Patch Changes

- 01ccd0c: fix release
- Updated dependencies [01ccd0c]
  - @pixpilot/shadcn@1.2.5
  - @pixpilot/shadcn-ui@1.18.1

## 1.0.33

### Patch Changes

- Updated dependencies
- Updated dependencies
- Updated dependencies
  - @pixpilot/shadcn@1.2.4
  - @pixpilot/shadcn-ui@1.18.0

## 1.0.32

### Patch Changes

- 3d902a3: new release
- Updated dependencies [3d902a3]
  - @pixpilot/shadcn@1.2.3
  - @pixpilot/shadcn-ui@1.17.1

## 1.0.31

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.17.0

## 1.0.30

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.16.0

## 1.0.29

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.15.0

## 1.0.28

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.14.0

## 1.0.27

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.13.0

## 1.0.26

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.12.1

## 1.0.25

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.12.0

## 1.0.24

### Patch Changes

- cc5d0dc: new fix release
- Updated dependencies [cc5d0dc]
  - @pixpilot/shadcn@1.2.2
  - @pixpilot/shadcn-ui@1.11.1

## 1.0.23

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.11.0

## 1.0.22

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.10.7

## 1.0.21

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.10.6

## 1.0.20

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.10.5

## 1.0.19

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.10.4

## 1.0.18

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.10.3

## 1.0.17

### Patch Changes

- Updated dependencies
- Updated dependencies
- Updated dependencies
  - @pixpilot/shadcn@1.2.1
  - @pixpilot/shadcn-ui@1.10.2

## 1.0.16

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.10.1

## 1.0.15

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.10.0

## 1.0.14

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.9.0

## 1.0.13

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.8.0

## 1.0.12

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.7.0

## 1.0.11

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.6.0

## 1.0.10

### Patch Changes

- Updated dependencies
- Updated dependencies
  - @pixpilot/shadcn-ui@1.5.0

## 1.0.9

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.4.0

## 1.0.8

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn@1.2.0
  - @pixpilot/shadcn-ui@1.3.1

## 1.0.7

### Patch Changes

- Updated dependencies
- Updated dependencies
  - @pixpilot/shadcn@1.1.0
  - @pixpilot/shadcn-ui@1.3.0

## 1.0.6

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.2.2

## 1.0.5

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.2.1

## 1.0.4

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.2.0

## 1.0.3

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.1.2

## 1.0.2

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.1.1

## 1.0.1

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@1.1.0

## 1.0.0

### Major Changes

- 47dbbfb: new release

### Patch Changes

- Updated dependencies [47dbbfb]
  - @pixpilot/shadcn@1.0.0
  - @pixpilot/shadcn-ui@1.0.0

## 0.2.16

### Patch Changes

- ffaab2d: new release
- Updated dependencies [ffaab2d]
  - @pixpilot/shadcn@0.11.1
  - @pixpilot/shadcn-ui@0.67.1

## 0.2.15

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.67.0

## 0.2.14

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.66.0

## 0.2.13

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.65.0

## 0.2.12

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.64.0

## 0.2.11

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.63.1

## 0.2.10

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.63.0

## 0.2.9

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.62.0

## 0.2.8

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.61.0

## 0.2.7

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.60.1

## 0.2.6

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.60.0

## 0.2.5

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.59.0

## 0.2.4

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.58.0

## 0.2.3

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn@0.11.0
  - @pixpilot/shadcn-ui@0.57.2

## 0.2.2

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn@0.10.1
  - @pixpilot/shadcn-ui@0.57.1

## 0.2.1

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.57.0

## 0.2.0

### Minor Changes

- 5fe21ce: new release

### Patch Changes

- Updated dependencies [5fe21ce]
  - @pixpilot/shadcn@0.10.0
  - @pixpilot/shadcn-ui@0.56.0

## 0.1.61

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.55.0

## 0.1.60

### Patch Changes

- Updated dependencies
- Updated dependencies
  - @pixpilot/shadcn-ui@0.54.0

## 0.1.59

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.53.0

## 0.1.58

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.52.2

## 0.1.57

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.52.1

## 0.1.56

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.52.0

## 0.1.55

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.51.0

## 0.1.54

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.50.0

## 0.1.53

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.49.0

## 0.1.52

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.48.0

## 0.1.51

### Patch Changes

- Updated dependencies
- Updated dependencies
- Updated dependencies
- Updated dependencies
  - @pixpilot/shadcn@0.9.0
  - @pixpilot/shadcn-ui@0.47.0

## 0.1.50

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.46.1

## 0.1.49

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.46.0

## 0.1.48

### Patch Changes

- Updated dependencies
- Updated dependencies
  - @pixpilot/shadcn@0.8.0
  - @pixpilot/shadcn-ui@0.45.0

## 0.1.47

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.44.0

## 0.1.46

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.43.0

## 0.1.45

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.42.0

## 0.1.44

### Patch Changes

- Updated dependencies
- Updated dependencies
  - @pixpilot/shadcn-ui@0.41.0

## 0.1.43

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.40.0

## 0.1.42

### Patch Changes

- Updated dependencies
- Updated dependencies
  - @pixpilot/shadcn-ui@0.39.0

## 0.1.41

### Patch Changes

- 2792697: new release
- Updated dependencies [2792697]
  - @pixpilot/shadcn@0.7.1
  - @pixpilot/shadcn-ui@0.38.1

## 0.1.40

### Patch Changes

- Updated dependencies
- Updated dependencies
  - @pixpilot/shadcn-ui@0.38.0

## 0.1.39

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.37.1

## 0.1.38

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.37.0

## 0.1.37

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.36.0

## 0.1.36

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.35.0

## 0.1.35

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.34.0

## 0.1.34

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.33.0

## 0.1.33

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.32.0

## 0.1.32

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.31.1

## 0.1.31

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.31.0

## 0.1.30

### Patch Changes

- Updated dependencies
- Updated dependencies
  - @pixpilot/shadcn-ui@0.30.0

## 0.1.29

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.29.0

## 0.1.28

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.28.0

## 0.1.27

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.27.0

## 0.1.26

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.26.0

## 0.1.25

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.25.1

## 0.1.24

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.25.0

## 0.1.23

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.24.0

## 0.1.22

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.23.0

## 0.1.21

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.22.0

## 0.1.20

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.21.0

## 0.1.19

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.20.0

## 0.1.18

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.19.0

## 0.1.17

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.18.0

## 0.1.16

### Patch Changes

- Updated dependencies
- Updated dependencies
  - @pixpilot/shadcn@0.7.0
  - @pixpilot/shadcn-ui@0.17.0

## 0.1.15

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.16.1

## 0.1.14

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.16.0

## 0.1.13

### Patch Changes

- 82285a5: update pnpm lock file
- Updated dependencies
- Updated dependencies [82285a5]
  - @pixpilot/shadcn-ui@0.15.1
  - @pixpilot/shadcn@0.6.1

## 0.1.12

### Patch Changes

- Updated dependencies
- Updated dependencies
  - @pixpilot/shadcn@0.6.0
  - @pixpilot/shadcn-ui@0.15.0

## 0.1.11

### Patch Changes

- Updated dependencies
- Updated dependencies
  - @pixpilot/shadcn-ui@0.14.0

## 0.1.10

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.13.0

## 0.1.9

### Patch Changes

- Updated dependencies
- Updated dependencies
  - @pixpilot/shadcn-ui@0.12.0

## 0.1.8

### Patch Changes

- Updated dependencies
- Updated dependencies
  - @pixpilot/shadcn-ui@0.11.0

## 0.1.7

### Patch Changes

- Updated dependencies
- Updated dependencies
  - @pixpilot/shadcn@0.5.0
  - @pixpilot/shadcn-ui@0.10.0

## 0.1.6

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.9.1

## 0.1.5

### Patch Changes

- Updated dependencies
- Updated dependencies
  - @pixpilot/shadcn-ui@0.9.0

## 0.1.4

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.8.0

## 0.1.3

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.7.0

## 0.1.2

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.6.0

## 0.1.1

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.5.1

## 0.1.0

### Minor Changes

- refactor schema field components and update README

### Patch Changes

- Updated dependencies
- Updated dependencies
  - @pixpilot/shadcn@0.4.0
  - @pixpilot/shadcn-ui@0.5.0

## 0.0.16

### Patch Changes

- 6c1ff42: ensure release
- Updated dependencies [6c1ff42]
  - @pixpilot/shadcn@0.3.2
  - @pixpilot/shadcn-ui@0.4.4

## 0.0.15

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.4.3

## 0.0.14

### Patch Changes

- Updated dependencies
- Updated dependencies
- Updated dependencies
- Updated dependencies
  - @pixpilot/shadcn@0.3.1
  - @pixpilot/shadcn-ui@0.4.2

## 0.0.13

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.4.1

## 0.0.12

### Patch Changes

- Updated dependencies
- Updated dependencies
- Updated dependencies
- Updated dependencies
  - @pixpilot/shadcn@0.3.0
  - @pixpilot/shadcn-ui@0.4.0

## 0.0.11

### Patch Changes

- Updated dependencies
- Updated dependencies
- Updated dependencies
- Updated dependencies
  - @pixpilot/shadcn@0.2.0
  - @pixpilot/shadcn-ui@0.3.0

## 0.0.10

### Patch Changes

- Updated dependencies
- Updated dependencies
  - @pixpilot/shadcn-ui@0.2.0

## 0.0.9

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn-ui@0.1.0

## 0.0.8

### Patch Changes

- test bundler

## 0.0.7

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn@0.1.11
  - @pixpilot/shadcn-ui@0.0.7

## 0.0.6

### Patch Changes

- fix release
- Updated dependencies
  - @pixpilot/shadcn-ui@0.0.6
  - @pixpilot/shadcn@0.1.10

## 0.0.5

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn@0.1.9
  - @pixpilot/shadcn-ui@0.0.5

## 0.0.4

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn@0.1.8
  - @pixpilot/shadcn-ui@0.0.4

## 0.0.3

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn@0.1.7
  - @pixpilot/shadcn-ui@0.0.3

## 0.0.2

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn@0.1.6
  - @pixpilot/shadcn-ui@0.0.2

## 0.0.1

### Patch Changes

- Updated dependencies
  - @pixpilot/shadcn@0.1.0
  - @pixpilot/shadcn-ui@0.0.1
