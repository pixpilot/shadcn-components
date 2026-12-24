# Shadcn Components

> A modern TypeScript monorepo managed with pnpm and TurboRepo.

## 🚀 Getting Started

### Development

Build all packages:

```sh
pnpm build
```

Run tests:

```sh
pnpm test
```

Lint and format:

```sh
pnpm lint
pnpm format
```

### Create a New Package

Generate a new package in the monorepo:

```sh
pnpm run turbo:gen:init
```

## 📦 Packages

### [shadcn](./packages/shadcn/README.md)

A collection of reusable UI components built with shadcn/ui and Radix UI primitives.

### [shadcn-auth](./packages/shadcn-auth/README.md)

Authentication forms and components built with shadcn/ui.

### [shadcn-dashboard](./packages/shadcn-dashboard/README.md)

Responsive dashboard shell (sidebar, mobile sheet, header, main) and page building blocks built with shadcn/ui.

### [shadcn-formily](./packages/shadcn-formily/README.md)

Formily integration for shadcn/ui components

### [shadcn-kanban](./packages/shadcn-kanban/README.md)

Accessible drag-and-drop Kanban board built with shadcn/ui and dnd-kit.

### [shadcn-site](./packages/shadcn-site/README.md)

The layout of an app's public pages: one ruled column, dots, cells, header and footer, in dark or light.

### [shadcn-ui](./packages/shadcn-ui/README.md)

Custom UI components and utilities built with shadcn/ui.

## 🚢 Releases

This project uses [Changesets](https://github.com/changesets/changesets) for version management and publishing.

## 📄 License

[MIT](LICENSE), except [shadcn-site](./packages/shadcn-site/LICENSE), which is all rights reserved.
