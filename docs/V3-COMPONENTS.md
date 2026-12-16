# Prava UI — V3 Component Specifications

**Status:** Specification — ready to build  
**Design system:** Cobalt Porcelain (`DESIGN.md`)  
**Inspiration source:** shadcn/ui component catalogue + AI Elements section (reviewed 2026-12-16); concepts only — no tokens, visuals, or code copied.  
**Rule:** Every component must follow the same quality gates as V1/V2 (PRD section 11): accessible, RTL-ready, keyboard-navigable, tested, and compiled CSS only.

---

## Component list

| # | Component | Group | shadcn reference |
|---|-----------|-------|-----------------|
| 1 | `Resizable` | Layout | resizable |
| 2 | `Sidebar` | Navigation | sidebar |
| 3 | `CodeBlock` | Display | code-block |
| 4 | `Typography` | Display | typography |
| 5 | `Attachment` | Display | attachment |
| 6 | `Bubble` | AI / Chat | bubble |
| 7 | `Message` | AI / Chat | message |
| 8 | `Trace` | AI / Chat | trace |
| 9 | `Item` | Display | item |
| 10 | `Marker` | Display | marker |
| 11 | `PromptInput` | AI / Chat | prompt-input (AI Elements) |
| 12 | `Suggestion` | AI / Chat | suggestion (AI Elements) |
| 13 | `Tool` | AI / Chat | tool (AI Elements) |
| 14 | `ChainOfThought` | AI / Chat | chain-of-thought (AI Elements) |
| 15 | `Task` | AI / Chat | task (AI Elements) |

---

## Build order

Build non-AI utility components first (1–10) since the AI components (11–15) may compose them. Within each group, primitives before composites.

Recommended order: Marker → Item → Typography → Attachment → CodeBlock → Resizable → Sidebar → Bubble → Message → Trace → Suggestion → Tool → ChainOfThought → Task → PromptInput

---

## Specifications

---

### 1. Resizable

**What it is:** A group of panels that the user can resize by dragging the handle between them. Used for split layouts (file tree + editor, chat + preview).

**When to use:** IDE-style layouts, side-by-side comparison views, adjustable sidebars.

**API**

```tsx
<ResizablePanelGroup direction="horizontal" | "vertical" className?>
  <ResizablePanel defaultSize={30} minSize={10} maxSize={60}>
    {/* content */}
  </ResizablePanel>
  <ResizableHandle withHandle? />     // withHandle shows a visual grip icon
  <ResizablePanel defaultSize={70}>
    {/* content */}
  </ResizablePanel>
</ResizablePanelGroup>
```

Props on `ResizablePanel`: `defaultSize` (percent 0–100), `minSize?`, `maxSize?`, `collapsible?`, `collapsedSize?`, `onCollapse?`, `onExpand?`, `onResize?`.  
`ResizablePanelGroup`: `direction`, `onLayout?` (called with sizes array), `className?`.

**Behaviour**
- Pure CSS + pointer events; no external panel library dependency. Use CSS Grid with `fr` units updated via inline `--prava-panel-size` custom properties.
- `ResizableHandle` is a draggable `<div role="separator" aria-orientation aria-valuenow aria-valuemin aria-valuemax>`.
- Keyboard: focus handle → Arrow keys resize by 1% per press, Shift+Arrow by 10%.
- Touch: `touch-action: none` on handle; use `pointermove`.
- RTL: horizontal direction flips panel order visually; `direction="vertical"` unaffected.
- Collapsed panels hide to `collapsedSize` (default 0) with smooth CSS transition.

**Tokens used:** `--prava-color-border`, `--prava-color-surface-raised`, `--prava-radius-sm`

---

### 2. Sidebar

**What it is:** A collapsible application navigation sidebar with sections, items, icons, badges, and a toggle control. Supports rail (icon-only) and full modes.

**When to use:** App shell navigation, admin dashboards, settings pages.

**API**

```tsx
<SidebarProvider defaultOpen={true}>
  <Sidebar side="left" | "right" variant="sidebar" | "floating" | "inset">
    <SidebarHeader>…</SidebarHeader>
    <SidebarContent>
      <SidebarGroup label="Main">
        <SidebarItem icon={<HomeIcon />} href="/dashboard" active?>Dashboard</SidebarItem>
        <SidebarItem icon={<SettingsIcon />} href="/settings">Settings</SidebarItem>
      </SidebarGroup>
    </SidebarContent>
    <SidebarFooter>…</SidebarFooter>
    <SidebarRail />   {/* drag-to-resize handle on the rail edge */}
  </Sidebar>
  <SidebarTrigger />  {/* hamburger toggle, usually in the topbar */}
  <SidebarInset>      {/* main content area, shifts on open */}
    {children}
  </SidebarInset>
</SidebarProvider>
```

`SidebarItem` props: `icon?`, `href?`, `onClick?`, `active?`, `badge?` (number | string), `disabled?`, `tooltip?` (shown in rail mode).

**Behaviour**
- `SidebarProvider` manages open/closed state via context. Exposes `useSidebar()` hook: `{ open, setOpen, toggle, isMobile }`.
- Mobile: sidebar renders as an overlay sheet (uses `Drawer` pattern), not inline.
- Rail mode: when collapsed, only icons show; hovering an item shows a tooltip with label.
- Keyboard: `SidebarTrigger` on Enter/Space toggles. Items nav with Arrow keys.
- RTL: `side="left"` becomes the logical inline-start side; use `inset-inline-start`.
- `variant="inset"` offsets `SidebarInset` with `padding-inline-start: var(--prava-sidebar-width)`.
- `--prava-sidebar-width` CSS custom property (default 240px), `--prava-sidebar-width-collapsed` (default 48px).

**Tokens used:** `--prava-color-surface`, `--prava-color-surface-raised`, `--prava-color-border`, `--prava-color-text-subtle`, `--prava-color-primary`

---

### 3. CodeBlock

**What it is:** A styled `<pre><code>` block with a copy-to-clipboard button, optional filename tab, and optional language badge. Syntax highlighting is opt-in via a `highlight` prop (consumer provides the highlighted HTML string).

**When to use:** Docs, READMEs, chat messages showing code, error displays.

**API**

```tsx
<CodeBlock
  code="const x = 1;"
  language="typescript"           // shown as badge; default: none
  filename="index.ts"             // shown as tab header; default: none
  highlight?: string              // pre-highlighted HTML via e.g. shiki — renders as innerHTML
  showLineNumbers?: boolean       // default: false
  onCopy?: () => void             // called after clipboard write
  className?
/>
```

**Behaviour**
- When `highlight` is not provided, renders `code` as plain text (no bundled syntax highlighter — zero extra bytes).
- When `highlight` is provided, sets `innerHTML` on `<code>` from that string; consumer is responsible for sanitisation.
- Copy button uses `navigator.clipboard.writeText`; on success shows a check icon for 2 s.
- `showLineNumbers` adds `counter-reset: line` and CSS `::before` on each line span (no JS per line).
- RTL: copy button flips to inline-start; line numbers stay on inline-start.
- `role="region" aria-label="Code block"`, copy button `aria-label="Copy code"`.

**Tokens used:** `--prava-color-surface-raised`, `--prava-color-border`, `--prava-color-text-code`, `--prava-radius-md`, `--prava-font-mono`

---

### 4. Typography

**What it is:** A set of semantic text components (H1–H4, Lead, P, Blockquote, InlineCode, List, Muted) that apply consistent Cobalt Porcelain typography tokens without imposing global styles.

**When to use:** Docs pages, prose content areas, card copy, any free-form text that needs consistent styling.

**API**

```tsx
<H1>Heading one</H1>
<H2>Heading two</H2>
<H3>Heading three</H3>
<H4>Heading four</H4>
<Lead>Larger intro paragraph text.</Lead>
<P>Normal paragraph text.</P>
<Blockquote>Quoted text.</Blockquote>
<InlineCode>someCode()</InlineCode>
<List ordered? items={["one","two","three"]} />
<Muted>Subdued helper text.</Muted>
<Large>Larger emphasised text.</Large>
<Small>Small label text.</Small>
```

Each component accepts `className?`, `style?`, and spreads additional HTML attributes.

**Behaviour**
- Each is a thin wrapper around the matching HTML element (`h1`–`h4`, `p`, `blockquote`, `code`, `ol`/`ul`, `li`).
- No `font-family` imposed — inherits consumer font per PRD requirement.
- `InlineCode` renders `<code>` with surface-raised background + monospace font.
- `List` renders `<ol>` or `<ul>` depending on `ordered?`.
- RTL: inherits document direction; `Blockquote` uses `border-inline-start` for the decorative bar.

**Tokens used:** `--prava-font-size-*`, `--prava-line-height-*`, `--prava-color-text`, `--prava-color-text-subtle`, `--prava-color-surface-raised`, `--prava-radius-sm`, `--prava-font-mono`

---

### 5. Attachment

**What it is:** A compact pill or card representing an attached file. Shows file icon (by MIME type), name, size, and an optional remove button.

**When to use:** Chat input attachments, email composer, form file lists.

**API**

```tsx
<Attachment
  name="report.pdf"
  size={204800}             // bytes; displayed as "200 KB"
  type="application/pdf"   // MIME type; drives the icon
  url?                     // if provided, name is a link
  onRemove?                // shows ✕ remove button when set
  status?: "uploading" | "error" | "done"   // default: "done"
  progress?: number         // 0–100, shown when status="uploading"
  className?
/>
```

**Behaviour**
- Icon is an SVG icon selected by MIME type group (image, pdf, spreadsheet, document, archive, generic).
- `size` formats automatically: bytes < 1024 → "X B"; < 1 MB → "X KB"; else "X MB".
- `status="uploading"` shows a linear progress bar under the pill.
- `status="error"` shows danger colour and an error icon.
- Remove button: `aria-label="Remove {name}"`.
- RTL: icon and remove button positions flip via logical properties.
- Keyboard: when `onRemove` is set, the remove button is focusable and responds to Enter/Space.

**Tokens used:** `--prava-color-surface-raised`, `--prava-color-border`, `--prava-color-danger`, `--prava-radius-full`, `--prava-color-text-subtle`

---

### 6. Bubble

**What it is:** A single chat message bubble with optional avatar, sender name, timestamp, and a tail pointer indicating the sender side.

**When to use:** Chat UIs, AI assistant conversations, comment threads.

**API**

```tsx
<Bubble
  content="Hello, how can I help?"
  side="left" | "right"          // default: "left"
  avatar?: ReactNode              // shown on opposite side from tail
  name?: string
  timestamp?: string
  status?: "sent" | "delivered" | "read" | "error"
  variant?: "default" | "ai"     // "ai" uses surface-ai token if present
  className?
/>
```

**Behaviour**
- `side="right"` places the bubble on the inline-end side (user messages); `side="left"` on inline-start (assistant/others).
- Uses `border-radius` on three corners; the tail corner has a smaller radius.
- Tail is a pure CSS triangle via `::after` pseudo-element.
- RTL: logical sides; `side="right"` stays semantically "user side" (inline-end flips to visual left in RTL).
- Status icons (sent=clock, delivered=single-check, read=double-check, error=warning) render inline after timestamp.

**Tokens used:** `--prava-color-surface-raised`, `--prava-color-primary`, `--prava-color-text`, `--prava-radius-lg`, `--prava-radius-sm`

---

### 7. Message

**What it is:** A richer message row for AI chat UIs. Wraps a `Bubble` (or plain content) with metadata slots for role badge, action buttons (copy, regenerate, like/dislike), and loading state.

**When to use:** AI assistant chat logs, agentic UI threads.

**API**

```tsx
<Message
  role="user" | "assistant" | "system"
  content?: ReactNode              // text, markdown, or any node
  avatar?: ReactNode
  name?: string
  timestamp?: string
  loading?: boolean                // shows animated dots while streaming
  actions?: Array<{
    icon: ReactNode;
    label: string;
    onClick: () => void;
  }>
  className?
/>
```

**Behaviour**
- `role="assistant"` defaults `side="left"` on the inner `Bubble`; `role="user"` → `side="right"`.
- `loading=true` replaces content with three animated dots (pulsing CSS animation).
- Actions toolbar appears on hover/focus-within below the bubble.
- Keyboard: Tab into the message → Shift+Tab to cycle action buttons.
- RTL: inherits `Bubble` RTL behaviour.
- `aria-label` on the message region: `"{name ?? role} at {timestamp}"`.

**Tokens used:** `--prava-color-surface`, `--prava-color-text-subtle`, `--prava-color-border`; inherits Bubble tokens.

---

### 8. Trace

**What it is:** An expandable row that shows a tool call or agentic step in an AI thread. Displays tool name, duration, status, and an expand/collapse toggle to reveal input/output JSON.

**When to use:** AI agent traces, function call logs, debugging agentic workflows.

**API**

```tsx
<Trace
  name="search_web"                 // tool/function name
  status: "running" | "done" | "error"
  duration?: number                 // milliseconds
  input?: unknown                   // shown as JSON
  output?: unknown                  // shown as JSON
  defaultOpen?: boolean
  onToggle?: (open: boolean) => void
  className?
/>
```

**Behaviour**
- Collapsed: shows tool name, status badge (spinner/check/✕), and duration.
- Expanded: shows `input` and `output` rendered as `<CodeBlock language="json">`.
- `status="running"` shows an animated spinner and no duration.
- Keyboard: Enter/Space on the row header toggles expand.
- `role="button" aria-expanded` on the toggle row.
- RTL: icons and badges use logical placement.

**Tokens used:** `--prava-color-success`, `--prava-color-danger`, `--prava-color-warning`, `--prava-color-surface-raised`, `--prava-radius-md`

---

### 9. Item

**What it is:** A generic list-item primitive with icon, label, description, badge, and trailing action slots. Used as a building block for lists, sidebars, command palettes, and option menus.

**When to use:** Any list of labelled items — file lists, user lists, option rows.

**API**

```tsx
<Item
  icon?: ReactNode
  label: string
  description?: string
  badge?: ReactNode
  trailing?: ReactNode              // e.g. chevron, action button
  active?: boolean
  disabled?: boolean
  href?: string                     // renders as <a>; else <div> or <button>
  onClick?: () => void
  className?
/>
```

**Behaviour**
- Renders as `<a>` when `href` is set, `<button>` when `onClick` without `href`, else `<div>`.
- `active` applies `--prava-color-primary` tint to background.
- `disabled` removes pointer events and sets `aria-disabled="true"`.
- Keyboard: space/enter activate when rendered as button/link.
- RTL: icon on inline-start, trailing on inline-end.

**Tokens used:** `--prava-color-surface`, `--prava-color-primary`, `--prava-color-text`, `--prava-color-text-subtle`, `--prava-radius-md`

---

### 10. Marker

**What it is:** A small status indicator dot or badge attached to another element (avatar, icon, button). Conveys online/offline presence, unread count, or activity state.

**When to use:** Presence indicators on avatars, unread notification badges, status dots in sidebars.

**API**

```tsx
<Marker
  variant?: "dot" | "badge"       // default: "dot"
  status?: "online" | "offline" | "busy" | "away"  // drives colour
  count?: number                  // shown when variant="badge"; capped at 99+
  position?: "top-end" | "top-start" | "bottom-end" | "bottom-start"  // default: "top-end"
  className?
>
  {/* wraps a child element */}
  <Avatar src="…" />
</Marker>
```

**Behaviour**
- Wraps its child with `position: relative`; the dot/badge is `position: absolute` at the specified corner.
- `variant="badge"` with `count > 99` shows "99+".
- `variant="badge"` with `count === 0` hides itself (`display: none`).
- Status colours: online=success, busy=danger, away=warning, offline=text-subtle.
- RTL: `top-end`/`top-start` resolve to logical corners (inline-end / inline-start).
- `aria-label` on the marker element: e.g. "Online", "5 unread".

**Tokens used:** `--prava-color-success`, `--prava-color-danger`, `--prava-color-warning`, `--prava-color-text-subtle`, `--prava-color-canvas`

---

### 11. PromptInput

**What it is:** A chat-style prompt input area with auto-resize textarea, send button, attachment button, and optional suggestion chips. The primary input for AI assistant UIs.

**When to use:** AI chat interfaces, search with natural language, agentic task entry.

**API**

```tsx
<PromptInput
  value?: string
  onValueChange?: (value: string) => void
  onSubmit?: (value: string, attachments?: File[]) => void
  placeholder?: string               // default: "Message…"
  disabled?: boolean
  loading?: boolean                  // disables send, shows spinner
  maxRows?: number                   // textarea max rows; default: 6
  allowAttachments?: boolean         // shows clip icon; default: false
  onAttach?: (files: File[]) => void
  suggestions?: string[]             // shown as chips above input
  onSuggestion?: (text: string) => void
  className?
/>
```

**Behaviour**
- Textarea grows from 1 row to `maxRows`, then scrolls.
- Send button: enabled when `value.trim()` is non-empty and `loading` is false.
- Enter submits; Shift+Enter adds newline.
- Attachment: triggers a hidden `<input type="file" multiple>` on click.
- Suggestions render as `<Suggestion>` chips above the textarea; clicking one fills the input.
- RTL: send button on inline-start in RTL contexts; attachment button flips.
- `role="form"`, `aria-label="Prompt input"`.

**Tokens used:** `--prava-color-surface-raised`, `--prava-color-border`, `--prava-color-primary`, `--prava-radius-lg`, `--prava-shadow-sm`

---

### 12. Suggestion

**What it is:** A clickable prompt suggestion chip. Used above a `PromptInput` or inside a chat interface to surface preset queries.

**When to use:** AI onboarding screens, empty chat states, follow-up prompt prompts.

**API**

```tsx
<Suggestion
  onClick: () => void
  icon?: ReactNode
  className?
>
  Summarise the latest earnings report
</Suggestion>
```

**Behaviour**
- Renders as `<button type="button">`.
- Displays an optional leading icon, then text.
- Hover: surface-raised + primary border.
- Keyboard: Enter/Space activates.
- RTL: icon on inline-start.

**Tokens used:** `--prava-color-surface`, `--prava-color-surface-raised`, `--prava-color-border`, `--prava-color-primary`, `--prava-radius-full`

---

### 13. Tool

**What it is:** A compact card representing an AI tool call in progress or completed. Shows tool name, a status indicator, and optionally collapsed input/output details.

**When to use:** Streaming AI responses with tool use, agentic step-by-step views.

**API**

```tsx
<Tool
  name: string                   // e.g. "search_web"
  description?: string           // human-readable label
  status: "pending" | "running" | "done" | "error"
  result?: string                // short summary of output
  defaultOpen?: boolean
  className?
/>
```

**Behaviour**
- Similar to `Trace` but lighter: no raw JSON — just name, description, status, and a one-line result summary.
- `status="running"` shows a pulsing dot animation.
- Collapsible: clicking the row reveals `result` text; has `aria-expanded`.
- RTL: status dot and expand icon use logical placement.

**Tokens used:** `--prava-color-surface-raised`, `--prava-color-success`, `--prava-color-danger`, `--prava-color-primary`, `--prava-radius-md`

---

### 14. ChainOfThought

**What it is:** An expandable section that shows an AI model's internal reasoning steps before its final answer. Rendered as a collapsible block with a "Thinking…" header while in progress.

**When to use:** Extended thinking / reasoning model responses, transparency UIs.

**API**

```tsx
<ChainOfThought
  content?: ReactNode              // the reasoning text/nodes
  loading?: boolean                // shows animated dots; hides content
  defaultOpen?: boolean            // default: false (collapsed)
  onToggle?: (open: boolean) => void
  className?
/>
```

**Behaviour**
- Header always reads "Thinking…" when `loading=true`; "Thought for N s" once done (consumer sets content after streaming).
- Body is revealed/hidden with a CSS height transition.
- Inside body: content renders in a muted, smaller text style.
- `role="button" aria-expanded` on the trigger.
- RTL: chevron icon on inline-end, text on inline-start.
- Keyboard: Enter/Space toggles.

**Tokens used:** `--prava-color-text-subtle`, `--prava-color-surface-raised`, `--prava-color-border`, `--prava-radius-md`

---

### 15. Task

**What it is:** A single task row with label, status icon, and optional sub-tasks. Used in agentic UIs to show a task list being worked through.

**When to use:** Agentic plans, multi-step AI task execution, todo-style agent outputs.

**API**

```tsx
<Task
  label: string
  status: "pending" | "running" | "done" | "error" | "skipped"
  subTasks?: Array<{ label: string; status: TaskStatus }>
  defaultOpen?: boolean
  className?
/>
```

**Behaviour**
- Status icons: pending=circle-dashed, running=spinner (animated), done=circle-check, error=circle-x, skipped=circle-slash.
- Sub-tasks render as indented `<Task>` rows in a collapsible list.
- Parent shows child progress: "2 / 5 done" summary when collapsed.
- `role="listitem"` within a wrapping `role="list"` on a list of tasks.
- RTL: status icon on inline-start, label on inline-end.

**Tokens used:** `--prava-color-success`, `--prava-color-danger`, `--prava-color-warning`, `--prava-color-text-subtle`, `--prava-color-primary`

---

## Progress

| # | Component | Spec | Built | Tested | Storybook |
|---|-----------|------|-------|--------|-----------|
| 1 | Resizable | ✅ | ⬜ | ⬜ | ⬜ |
| 2 | Sidebar | ✅ | ⬜ | ⬜ | ⬜ |
| 3 | CodeBlock | ✅ | ⬜ | ⬜ | ⬜ |
| 4 | Typography | ✅ | ⬜ | ⬜ | ⬜ |
| 5 | Attachment | ✅ | ⬜ | ⬜ | ⬜ |
| 6 | Bubble | ✅ | ⬜ | ⬜ | ⬜ |
| 7 | Message | ✅ | ⬜ | ⬜ | ⬜ |
| 8 | Trace | ✅ | ⬜ | ⬜ | ⬜ |
| 9 | Item | ✅ | ⬜ | ⬜ | ⬜ |
| 10 | Marker | ✅ | ⬜ | ⬜ | ⬜ |
| 11 | PromptInput | ✅ | ⬜ | ⬜ | ⬜ |
| 12 | Suggestion | ✅ | ⬜ | ⬜ | ⬜ |
| 13 | Tool | ✅ | ⬜ | ⬜ | ⬜ |
| 14 | ChainOfThought | ✅ | ⬜ | ⬜ | ⬜ |
| 15 | Task | ✅ | ⬜ | ⬜ | ⬜ |

---

## Notes

- **AI Elements group** (11–15) is a differentiating cluster — very few React UI libraries ship first-class AI chat components. These should be highlighted in the README/docs.
- `Sidebar` is the most complex component in this wave; build it last in the Layout group or as a standalone task after the AI group.
- `Typography` exports individual named components (`H1`, `P`, etc.) — keep them tree-shakable from a single entry file.
- `PromptInput` composes `Suggestion` internally; build `Suggestion` first.
- `Message` composes `Bubble`; build `Bubble` first.
- `Trace` and `Tool` are distinct: `Trace` is for detailed JSON in/out inspection; `Tool` is a lightweight status card.
