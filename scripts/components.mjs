// Single registry: build entries, per-component CSS, and package checks all read this list.
export const components = [
  ["button", "Button"],
  ["badge", "Badge"],
  ["avatar", "Avatar"],
  ["spinner", "Spinner"],
  ["input", "Input"],
  ["card", "Card"],
  ["separator", "Separator"],
  ["skeleton", "Skeleton"],
  ["progress", "Progress"],
  ["textarea", "Textarea"],
  ["label", "Label"],
  ["form-field", "FormField"],
  ["checkbox", "Checkbox"],
  ["switch", "Switch"],
  ["radio-group", "RadioGroup"],
  ["select", "Select"],
  ["alert", "Alert"],
  ["container", "Container"],
  ["stack", "Stack"],
  ["grid", "Grid"],
  ["dialog", "Dialog"],
  ["drawer", "Drawer"],
  ["popover", "Popover"],
  ["tooltip", "Tooltip"],
  ["dropdown-menu", "DropdownMenu"],
  ["tabs", "Tabs"],
  ["accordion", "Accordion"],
  ["toast", "Toaster"],
  ["provider", "PravaProvider"],
  ["table", "Table"],
  ["pagination", "Pagination"],
  ["breadcrumb", "Breadcrumb"],
  ["combobox", "Combobox"],
  ["date-picker", "DatePicker"],
  ["slider", "Slider"],
  ["number-input", "NumberInput"],
  ["file-upload", "FileUpload"],
  ["tag", "Tag"],
  ["empty-state", "EmptyState"],
  ["kbd", "Kbd"],
  ["toggle", "Toggle"],
  ["toggle-group", "ToggleGroup"],
  ["button-group", "ButtonGroup"],
  ["collapsible", "Collapsible"],
  ["input-group", "InputGroup"],
  ["scroll-area", "ScrollArea"],
  ["alert-dialog", "AlertDialog"],
  ["hover-card", "HoverCard"],
  ["context-menu", "ContextMenu"],
  ["input-otp", "InputOTP"],
  ["carousel", "Carousel"],
  ["menubar", "Menubar"],
  ["navigation-menu", "NavigationMenu"],
  ["command", "Command"],
].map(([name, component]) => ({ name, component }));

// Controls that render labels, descriptions, or errors also load the shared field stylesheet.
export const fieldControls = new Set([
  "input",
  "textarea",
  "form-field",
  "label",
  "checkbox",
  "switch",
  "radio-group",
  "select",
  "combobox",
  "date-picker",
  "slider",
  "number-input",
  "file-upload",
]);

// Anchored popups also load the shared floating stylesheet.
export const floatingControls = new Set([
  "popover",
  "tooltip",
  "dropdown-menu",
  "combobox",
  "date-picker",
]);

// The chunk holding a component's code: its styles live there, since bundlers skip the re-export entry.
export const componentChunk = (entryCode, name) => {
  const chunks = [...entryCode.matchAll(/from "\.\/([^"]+\.js)"/g)].map(
    ([, chunk]) => chunk,
  );
  if (chunks.length !== 1)
    throw new Error(
      `dist/${name}.js must re-export exactly one chunk to carry its styles, found: ${chunks.join(", ") || "none"}.`,
    );
  return chunks[0];
};
