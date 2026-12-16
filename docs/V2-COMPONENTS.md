# Prava UI — V2 Component Specifications

**Status:** Specification — ready to build  
**Design system:** Cobalt Porcelain (`DESIGN.md`)  
**Inspiration source:** shadcn/ui component catalogue (reviewed 2026-12-16); concepts only — no tokens, visuals, or code copied.  
**Rule:** Every component must follow the same quality gates as V1 (PRD section 11): accessible, RTL-ready, keyboard-navigable, tested, and compiled CSS only.

---

## Component list

| # | Component | Group | shadcn reference |
|---|-----------|-------|-----------------|
| 1 | `AlertDialog` | Overlays | alert-dialog |
| 2 | `InputOTP` | Forms | input-otp |
| 3 | `InputGroup` | Forms | input-group |
| 4 | `Command` | Navigation | command |
| 5 | `ContextMenu` | Overlays | context-menu |
| 6 | `HoverCard` | Overlays | hover-card |
| 7 | `Toggle` | Actions | toggle |
| 8 | `ToggleGroup` | Actions | toggle-group |
| 9 | `Collapsible` | Layout | collapsible |
| 10 | `ScrollArea` | Layout | scroll-area |
| 11 | `Menubar` | Navigation | menubar |
| 12 | `NavigationMenu` | Navigation | navigation-menu |
| 13 | `Kbd` | Display | kbd |
| 14 | `Carousel` | Display | carousel |
| 15 | `ButtonGroup` | Actions | button-group |

---

## Specifications

---

### 1. AlertDialog

**What it is:** A modal dialog that interrupts the user to confirm a destructive or irreversible action. Unlike `Dialog`, it cannot be dismissed by clicking the backdrop or pressing Escape alone — the user must choose an action.

**When to use:** Deleting an account, removing a record, leaving unsaved changes.

**API**

```tsx
<AlertDialog
  trigger={<Button variant="destructive">Delete account</Button>}
  title="Are you absolutely sure?"
  description="This action cannot be undone."
  confirmLabel="Delete"           // default: "Confirm"
  cancelLabel="Cancel"            // default: "Cancel"
  confirmVariant="destructive"    // Button variant for confirm; default: "primary"
  onConfirm={() => void}
  onCancel?: () => void
  open?: boolean
  onOpenChange?: (open: boolean) => void
/>
```

**Behaviour**
- Built on native `<dialog>` like `Dialog`.
- Backdrop click and Escape do **not** close it (use `modal` semantics, `role="alertdialog"`).
- Focus lands on the cancel button by default (safer default for destructive actions).
- Keyboard: Tab cycles between Cancel and Confirm only; no focus escape.
- RTL: button order mirrors — Cancel on the right, Confirm on the left.

**Tokens used:** `--prava-color-danger`, `--prava-shadow-overlay`, `--prava-radius-lg`

---

### 2. InputOTP

**What it is:** A one-time password input made of individual character slots. Used in authentication and verification flows.

**When to use:** SMS code entry, email verification, 2FA.

**API**

```tsx
<InputOTP
  length={6}                    // number of slots; default: 6
  label="Verification code"
  value?: string
  onChange?: (value: string) => void
  onComplete?: (value: string) => void   // fires when all slots filled
  pattern?: "numeric" | "alphanumeric"   // default: "numeric"
  disabled?: boolean
  error?: string
  autoFocus?: boolean
/>
```

**Behaviour**
- Each slot is a single character. Typing advances focus; Backspace retreats.
- Paste fills all slots from the cursor position.
- `pattern="numeric"` rejects non-digit input.
- `inputmode="numeric"` on numeric slots for mobile numeric keyboard.
- ARIA: single `<input type="text">` per slot, grouped with a visually-hidden label; `aria-label="Digit N of M"`.
- RTL: slot order stays LTR (codes are always LTR sequences).

**Tokens used:** `--prava-color-primary`, `--prava-radius-md`, `--prava-color-border`

---

### 3. InputGroup

**What it is:** A wrapper that visually joins an `Input` with prefix/suffix addons — icons, text labels, or action buttons — into a single bordered control.

**When to use:** Search with a button, URL field with `https://` prefix, currency input with `$` prefix.

**API**

```tsx
<InputGroup>
  <InputGroupAddon>https://</InputGroupAddon>
  <Input label="Website" placeholder="example.com" />
  <InputGroupAddon>
    <Button size="sm" variant="ghost" aria-label="Copy">
      <CopyIcon />
    </Button>
  </InputGroupAddon>
</InputGroup>
```

**Props on `InputGroup`:** `className`, `style`  
**Props on `InputGroupAddon`:** `position?: "start" | "end"` (inferred from DOM order), `className`

**Behaviour**
- Border radius clipped: only the outermost edges of the group are rounded; inner joins are flush.
- Focus ring on the whole group when the internal input is focused.
- RTL: addon positions mirror automatically via CSS logical properties.
- The `Input` inside still gets its accessible label — `InputGroup` adds no label of its own.

**Tokens used:** `--prava-color-border`, `--prava-radius-md`, `--prava-color-surface-raised`

---

### 4. Command

**What it is:** A command palette / search overlay. Users type to filter a list of actions, navigation targets, or items. Keyboard-first.

**When to use:** App-level `⌘K` shortcut, in-page search, action picker.

**API**

```tsx
<Command open={open} onOpenChange={setOpen}>
  <CommandInput placeholder="Search…" />
  <CommandList>
    <CommandEmpty>No results found.</CommandEmpty>
    <CommandGroup heading="Actions">
      <CommandItem value="new-file" onSelect={() => {}}>New file</CommandItem>
      <CommandItem value="open-settings" onSelect={() => {}}>Settings</CommandItem>
    </CommandGroup>
    <CommandSeparator />
    <CommandGroup heading="Recent">
      <CommandItem value="dashboard" onSelect={() => {}}>Dashboard</CommandItem>
    </CommandGroup>
  </CommandList>
</Command>
```

**Behaviour**
- Renders inside a `Dialog` by default (full overlay); can be used inline too.
- Filtering is built-in: `CommandItem` `value` is matched case-insensitively against the input.
- Keyboard: `↑`/`↓` move selection, `Enter` selects, `Escape` closes.
- `CommandItem` supports `disabled` and a leading icon slot.
- ARIA: `role="combobox"` on input, `role="listbox"` on list, `role="option"` on items.
- RTL: search icon and clear button mirror; list alignment follows direction.

**Tokens used:** `--prava-color-surface-raised`, `--prava-shadow-overlay`, `--prava-color-primary`

---

### 5. ContextMenu

**What it is:** A menu triggered by right-click (or long-press on touch) on a target element.

**When to use:** File manager row actions, canvas right-click, table row options.

**API**

```tsx
<ContextMenu
  trigger={<div>Right-click me</div>}
  items={[
    { label: "Open", onSelect: () => {} },
    { label: "Rename", onSelect: () => {} },
    { separator: true },
    { label: "Delete", tone: "danger", onSelect: () => {} },
  ]}
/>
```

Same `items` shape as `DropdownMenu` for consistency.

**Behaviour**
- Opens at the pointer position, repositioned if it would overflow the viewport.
- Uses Popover API; no portal needed.
- Keyboard: `Menu` key on the trigger opens it at element position. Arrow keys, Enter, Escape work identically to `DropdownMenu`.
- Touch: long-press (500 ms) opens it; tap elsewhere closes it.
- RTL: submenu arrows and placement mirror.

**Tokens used:** Same as `DropdownMenu`.

---

### 6. HoverCard

**What it is:** A floating card that appears when the user hovers over a trigger element. Shows rich preview content without navigating away.

**When to use:** User profile previews, link previews, term definitions.

**API**

```tsx
<HoverCard
  trigger={<a href="/user/dinesh">@dinesh</a>}
  openDelay={300}     // ms; default: 300
  closeDelay={200}    // ms; default: 200
>
  <Avatar firstName="Dinesh" lastName="Shinde" />
  <strong>Dinesh Shinde</strong>
  <p>Building Prava UI</p>
</HoverCard>
```

**Behaviour**
- Popover API; placement defaults to `bottom`, repositions on overflow.
- Opens after `openDelay` on `mouseenter`/`focus`; closes after `closeDelay` on `mouseleave`/`blur`.
- Moving the pointer from the trigger into the card keeps it open.
- Touch: not opened on tap (use `Tooltip` or `Popover` for touch targets).
- ARIA: `role="dialog"` on card, `aria-haspopup="dialog"` on trigger.
- RTL: placement mirrors to `bottom-end`/`bottom-start`.

**Tokens used:** `--prava-shadow-md`, `--prava-radius-lg`, `--prava-color-surface-raised`

---

### 7. Toggle

**What it is:** A two-state button — pressed or not pressed. Looks like a button but carries boolean state.

**When to use:** Bold / Italic / Underline in a toolbar, Mute microphone, Pin a message.

**API**

```tsx
<Toggle
  pressed?: boolean
  defaultPressed?: boolean
  onPressedChange?: (pressed: boolean) => void
  variant?: "outline" | "ghost"     // default: "ghost"
  size?: "sm" | "md" | "lg"
  disabled?: boolean
  aria-label: string                 // required — no visible text in icon-only use
>
  <BoldIcon />
</Toggle>
```

**Behaviour**
- `aria-pressed="true|false"` on the button element.
- Pressed state uses `--prava-color-primary` tint background (same as a selected Tab).
- Controlled and uncontrolled modes via `useControllable`.
- RTL: layout mirrors; pressed state is direction-independent.

**Tokens used:** `--prava-color-primary`, `--prava-color-surface-sunken`

---

### 8. ToggleGroup

**What it is:** A group of `Toggle` buttons where one (single) or several (multiple) can be active at once. Behaves like a radio group or a checkbox group for buttons.

**When to use:** Text alignment (left / center / right), view switcher (grid / list / table), multi-select filter chips.

**API**

```tsx
<ToggleGroup
  type="single"               // "single" | "multiple"
  value?: string | string[]   // string for single, string[] for multiple
  defaultValue?: ...
  onValueChange?: (value) => void
  variant?: "outline" | "ghost"
  size?: "sm" | "md" | "lg"
  aria-label: string
>
  <ToggleGroupItem value="left" aria-label="Align left"><AlignLeftIcon /></ToggleGroupItem>
  <ToggleGroupItem value="center" aria-label="Align center"><AlignCenterIcon /></ToggleGroupItem>
  <ToggleGroupItem value="right" aria-label="Align right"><AlignRightIcon /></ToggleGroupItem>
</ToggleGroup>
```

**Behaviour**
- `type="single"`: only one item active; arrow keys move selection (roving tabindex).
- `type="multiple"`: any number active; each item is independently toggled.
- ARIA: `role="group"` on container; each item has `aria-pressed`.
- RTL: arrow key direction reverses (`←` moves right-to-left in the DOM order).

**Tokens used:** Same as `Toggle`.

---

### 9. Collapsible

**What it is:** A primitive show/hide region. A trigger controls visibility of content below it. Simpler than `Accordion` — no group, no exclusive-open logic.

**When to use:** Expandable filter panels, "show more" for long text, inline details sections.

**API**

```tsx
<Collapsible
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  disabled?: boolean
>
  <CollapsibleTrigger asChild>
    <Button variant="ghost">Show advanced options <ChevronIcon /></Button>
  </CollapsibleTrigger>
  <CollapsibleContent>
    {/* any content */}
  </CollapsibleContent>
</Collapsible>
```

**Behaviour**
- `CollapsibleContent` animates height on open/close (CSS transition on `grid-template-rows`).
- Reduced motion: no animation.
- ARIA: `aria-expanded` on trigger; `aria-controls` pointing at content `id`.
- RTL: chevron direction mirrors.

**Tokens used:** `--prava-duration-fast`, `--prava-ease-standard`

---

### 10. ScrollArea

**What it is:** A scrollable container with Prava-styled scrollbars that look consistent across OS and browsers.

**When to use:** Sidebar nav lists, chat message lists, any overflow container where the default OS scrollbar looks out of place.

**API**

```tsx
<ScrollArea
  style={{ height: 300 }}
  orientation?: "vertical" | "horizontal" | "both"   // default: "vertical"
  className?: string
>
  {/* long content */}
</ScrollArea>
```

**Behaviour**
- CSS-only custom scrollbar via `::-webkit-scrollbar` + `scrollbar-width: thin` for Firefox.
- Scrollbar thumb uses `--prava-color-border`; track is transparent.
- Thumb darkens on hover.
- No JavaScript — purely CSS, so no layout shifts and no ResizeObserver.
- RTL: vertical scrollbar moves to the left side.

**Tokens used:** `--prava-color-border`, `--prava-radius-full`

---

### 11. Menubar

**What it is:** A horizontal bar of menus, like a desktop application's File / Edit / View bar. Each menu item opens a dropdown on click.

**When to use:** Rich web apps (editors, design tools, dashboards) that need an application-style menu.

**API**

```tsx
<Menubar>
  <MenubarMenu>
    <MenubarTrigger>File</MenubarTrigger>
    <MenubarContent>
      <MenubarItem onSelect={() => {}}>New file <MenubarShortcut>⌘N</MenubarShortcut></MenubarItem>
      <MenubarItem onSelect={() => {}}>Open…</MenubarItem>
      <MenubarSeparator />
      <MenubarItem onSelect={() => {}} disabled>Save <MenubarShortcut>⌘S</MenubarShortcut></MenubarItem>
    </MenubarContent>
  </MenubarMenu>
  <MenubarMenu>
    <MenubarTrigger>Edit</MenubarTrigger>
    <MenubarContent>
      <MenubarCheckboxItem checked={wrap} onCheckedChange={setWrap}>
        Word wrap
      </MenubarCheckboxItem>
    </MenubarContent>
  </MenubarMenu>
</Menubar>
```

**Behaviour**
- Keyboard: `←`/`→` on a trigger moves between menus; `↓` opens the focused menu; `Escape` closes.
- Once one menu is open, hovering another trigger opens it immediately (no click needed).
- ARIA: `role="menubar"`, `role="menu"`, `role="menuitem"`, `role="menuitemcheckbox"`.
- RTL: `←`/`→` reverse; dropdowns open on the correct side.

**Tokens used:** `--prava-color-surface-raised`, `--prava-color-primary`

---

### 12. NavigationMenu

**What it is:** A top navigation bar with link groups, optional mega-menu panels, and viewport-aware positioning. For site-level navigation.

**When to use:** App header nav with sub-sections ("Products", "Docs", "Blog" with featured links below).

**API**

```tsx
<NavigationMenu>
  <NavigationMenuItem>
    <NavigationMenuTrigger>Products</NavigationMenuTrigger>
    <NavigationMenuContent>
      <NavigationMenuLink href="/ui">Prava UI</NavigationMenuLink>
      <NavigationMenuLink href="/tokens">Tokens</NavigationMenuLink>
    </NavigationMenuContent>
  </NavigationMenuItem>
  <NavigationMenuItem>
    <NavigationMenuLink href="/docs">Docs</NavigationMenuLink>
  </NavigationMenuItem>
</NavigationMenu>
```

**Behaviour**
- Content panel slides open below the trigger with a smooth height animation.
- Hovering another trigger transitions the panel content; closing is delayed to allow pointer movement.
- Keyboard: Tab moves between top-level items; Enter/Space opens; arrow keys move within content; Escape closes.
- ARIA: `role="navigation"`, `role="menubar"` on item list, `aria-expanded` on triggers.
- RTL: panel opens on the correct side; arrow keys reverse.

**Tokens used:** `--prava-shadow-md`, `--prava-color-surface-raised`, `--prava-duration-fast`

---

### 13. Kbd

**What it is:** An inline display element for keyboard shortcuts and key names. Styled to look like a physical key.

**When to use:** Shortcut hints in tooltips (`⌘K`), help text ("Press `Esc` to close"), command palette item shortcuts.

**API**

```tsx
<Kbd>⌘</Kbd>
<Kbd>K</Kbd>

{/* Multiple keys in a chord */}
<span>
  <Kbd>⌘</Kbd> <Kbd>Shift</Kbd> <Kbd>P</Kbd>
</span>
```

**Props:** `size?: "sm" | "md"` (default: `md`), `className`, `style`  
**Element:** renders as `<kbd>` for correct semantics.

**Behaviour**
- Pure display — no interaction, no JavaScript.
- Slight box-shadow gives a "raised key" appearance using `--prava-shadow-xs`.
- Monospace font (`font-family: var(--prava-font-mono, ui-monospace, monospace)`).
- RTL: no special handling needed (key names are always LTR).

**Tokens used:** `--prava-color-surface-raised`, `--prava-shadow-xs`, `--prava-radius-sm`

---

### 14. Carousel

**What it is:** A horizontally scrollable sequence of slides with previous/next navigation and optional pagination dots.

**When to use:** Image galleries, feature showcases, testimonials, onboarding steps.

**API**

```tsx
<Carousel
  orientation?: "horizontal" | "vertical"   // default: "horizontal"
  loop?: boolean                             // default: false
  autoPlay?: number                          // interval ms; omit to disable
  defaultIndex?: number
  index?: number
  onIndexChange?: (index: number) => void
  aria-label: string
>
  <CarouselContent>
    <CarouselItem>Slide 1</CarouselItem>
    <CarouselItem>Slide 2</CarouselItem>
    <CarouselItem>Slide 3</CarouselItem>
  </CarouselContent>
  <CarouselPrevious />    {/* optional */}
  <CarouselNext />        {/* optional */}
  <CarouselDots />        {/* optional pagination dots */}
</Carousel>
```

**Behaviour**
- CSS scroll snap on the content track; no animation library needed.
- `autoPlay` pauses on `prefers-reduced-motion`, on hover, and on focus within.
- Keyboard: `←`/`→` (or `↑`/`↓`) move slides; `Home`/`End` jump to first/last.
- Touch: native scroll snap handles swipe.
- ARIA: `role="region"` with `aria-label`; `aria-roledescription="carousel"` on the outer element; each slide has `aria-roledescription="slide"` and `aria-label="N of M"`.
- RTL: `←`/`→` reverse; CSS `scroll-snap` works naturally with `dir="rtl"`.

**Tokens used:** `--prava-radius-lg`, `--prava-color-primary`, `--prava-shadow-xs`

---

### 15. ButtonGroup

**What it is:** A row of buttons joined into a single visual unit — a segmented control. Commonly used for mutually exclusive choices that are always visible.

**When to use:** View switching (List / Grid / Map), time range picker (Day / Week / Month), text alignment toolbar.

**API**

```tsx
<ButtonGroup aria-label="View">
  <Button variant="outline" aria-pressed={view === "list"} onClick={() => setView("list")}>List</Button>
  <Button variant="outline" aria-pressed={view === "grid"} onClick={() => setView("grid")}>Grid</Button>
  <Button variant="outline" aria-pressed={view === "map"}  onClick={() => setView("map")}>Map</Button>
</ButtonGroup>
```

**Props on `ButtonGroup`:** `orientation?: "horizontal" | "vertical"` (default: `"horizontal"`), `size?: "sm" | "md" | "lg"`, `className`

**Behaviour**
- Pure layout wrapper — the `Button` children carry their own state and events.
- Inner borders between buttons are collapsed to 1px; only outer corners are rounded.
- Focused button gets a full focus ring; the group border does not clip it.
- RTL: button order and border-radius mirror automatically via logical properties.
- Vertical orientation stacks buttons; inner horizontal borders collapse.

**Tokens used:** `--prava-color-border`, `--prava-radius-md`

---

## Build order

Suggested order for least dependency between components:

1. `Kbd` — pure display, zero deps
2. `Collapsible` — simple primitive, used by others
3. `Toggle` — simple stateful button
4. `ToggleGroup` — builds on `Toggle`
5. `ButtonGroup` — layout wrapper for `Button`
6. `InputGroup` — layout wrapper for `Input`
7. `ScrollArea` — CSS-only layout
8. `AlertDialog` — builds on `Dialog`
9. `HoverCard` — builds on `Popover`
10. `ContextMenu` — builds on `DropdownMenu` internals
11. `InputOTP` — standalone form control
12. `Carousel` — standalone display
13. `Menubar` — complex navigation
14. `NavigationMenu` — complex navigation
15. `Command` — complex, builds on several primitives

## Progress

| # | Component | Spec | Built | Stories | Tests | E2E |
|---|-----------|------|-------|---------|-------|-----|
| 1 | AlertDialog | ✅ | ⬜ | ⬜ | ⬜ | ⬜ |
| 2 | InputOTP | ✅ | ⬜ | ⬜ | ⬜ | ⬜ |
| 3 | InputGroup | ✅ | ⬜ | ⬜ | ⬜ | ⬜ |
| 4 | Command | ✅ | ⬜ | ⬜ | ⬜ | ⬜ |
| 5 | ContextMenu | ✅ | ⬜ | ⬜ | ⬜ | ⬜ |
| 6 | HoverCard | ✅ | ⬜ | ⬜ | ⬜ | ⬜ |
| 7 | Toggle | ✅ | ⬜ | ⬜ | ⬜ | ⬜ |
| 8 | ToggleGroup | ✅ | ⬜ | ⬜ | ⬜ | ⬜ |
| 9 | Collapsible | ✅ | ⬜ | ⬜ | ⬜ | ⬜ |
| 10 | ScrollArea | ✅ | ⬜ | ⬜ | ⬜ | ⬜ |
| 11 | Menubar | ✅ | ⬜ | ⬜ | ⬜ | ⬜ |
| 12 | NavigationMenu | ✅ | ⬜ | ⬜ | ⬜ | ⬜ |
| 13 | Kbd | ✅ | ⬜ | ⬜ | ⬜ | ⬜ |
| 14 | Carousel | ✅ | ⬜ | ⬜ | ⬜ | ⬜ |
| 15 | ButtonGroup | ✅ | ⬜ | ⬜ | ⬜ | ⬜ |
