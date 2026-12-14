# Changelog

Notable changes to Prava UI. This project follows [semantic versioning](https://semver.org/) from `1.0.0` onwards. Pre-release versions (beta, rc) can still include breaking changes.

## 1.0.0

The first stable release of Prava UI.

### Added

- All 28 V1 components: Button, Badge, Avatar, Card, Separator, Spinner, Skeleton, Progress, Input, Textarea, Label, FormField, Checkbox, RadioGroup, Switch, Select, Alert, Dialog, Drawer, Popover, Tooltip, DropdownMenu, Tabs, Accordion, Toast, Container, Stack, and Grid.
- `PravaProvider` for theme, direction, locale, and built-in messages.
- Compiled CSS — no Tailwind setup required in consumer apps.
- Full keyboard navigation and WCAG 2.2 AA accessibility on every component.
- RTL support via CSS logical properties and `PravaProvider`.
- react-hook-form integration via the `field` prop on all form controls.

## 2.0.0-beta.1

_Unreleased — add your notes here before running `npm run release:beta`._

## 2.0.0-beta.0

The first public beta of Prava UI V2.

### Changed

- Version line moves from `1.0.0-rc` to `2.0.0-beta` to reflect the V2 development cycle.
- npm dist-tag changed from `next` to `beta`; install with `npm install @pravalabs/ui@beta`.

### Known limits

- V2 scaffold is in progress; API surface may change before `2.0.0`.
- See `docs/V1-PROGRESS.md` for open items carried forward.

## 1.0.0-rc.3

### Fixed

- **Badge:** `content` accepts numbers and other React nodes, as documented, instead of only strings.

### Documentation

- **README:** rewritten getting started for React and Next.js, with `PravaProvider` setup, brand colors, and a complete Team page example with a theme switcher.

## 1.0.0-rc.1

The first public release candidate.

### Added

- **Actions and display:** Button, Avatar, Badge, Card, Separator, Skeleton, Spinner, and Progress.
- **Forms:** Input, Textarea, Select, Checkbox, RadioGroup, Switch, Label, and FormField, with localized validation messages and a `field` prop for react-hook-form.
- **Feedback:** Alert, and Toaster with `toast()` and `dismissToast()`.
- **Overlays:** Dialog, Drawer, Popover, Tooltip, and DropdownMenu, built on the native `<dialog>` element and Popover API.
- **Navigation:** Tabs and Accordion.
- **Layout:** Container, Stack, and Grid.
- **Setup:** PravaProvider for direction, locale, messages, and theme.
- Light, dark, and system themes, driven by CSS tokens you can override.
- Right-to-left support, and automatic placement for Select's list, with a `placement` prop to choose a side.

### Known limits

- A `Toaster` outside an open modal Dialog shows above it, but can't be pressed or announced until the Dialog closes.
- The package ships ES modules only.
