# Component Status

The component library is developed in **Vue 3** and ported to Vue 2, React and
Flutter. This page records which components exist in which package.

## Availability

| Package | Components | State |
| --- | --- | --- |
| `simplewidget-for-vue3` | 58 | Release |
| `simplewidget-for-vue2` | 58 | Release |
| `simplewidget-for-react` | 58 | Release |
| `simple_widget` (Flutter) | 1 | Preview — Button only |

## Vue 3 / Vue 2 / React

These three packages carry the same component set, with the same props, events
and behaviour. Where a framework has no equivalent for something, the library
uses that framework's idiom — see the [Migration Guide](/guide/migration).

### Basic

| Component | Vue 3 | Vue 2 | React |
| --- | --- | --- | --- |
| [Button](/components/button) | ✓ | ✓ | ✓ |
| [Icon](/components/icon) | ✓ | ✓ | ✓ |
| [Badge](/components/badge) | ✓ | ✓ | ✓ |
| [Tag](/components/tag) | ✓ | ✓ | ✓ |
| [Loading](/components/loading) | ✓ | ✓ | ✓ |
| [Ripple](/components/ripple) | ✓ | ✓ | ✓ |
| [Tooltip](/components/tooltip) | ✓ | ✓ | ✓ |

### Form

| Component | Vue 3 | Vue 2 | React |
| --- | --- | --- | --- |
| [Input](/components/input) | ✓ | ✓ | ✓ |
| [Textarea](/components/textarea) | ✓ | ✓ | ✓ |
| [Input Number](/components/input-number) | ✓ | ✓ | ✓ |
| [Checkbox](/components/checkbox) | ✓ | ✓ | ✓ |
| [Checkbox Group](/components/checkbox-group) | ✓ | ✓ | ✓ |
| [Radio](/components/radio) | ✓ | ✓ | ✓ |
| [Radio Group](/components/radio-group) | ✓ | ✓ | ✓ |
| [Switch](/components/switch) | ✓ | ✓ | ✓ |
| [Slider](/components/slider) | ✓ | ✓ | ✓ |

### Select

| Component | Vue 3 | Vue 2 | React |
| --- | --- | --- | --- |
| [Select](/components/select) | ✓ | ✓ | ✓ |
| [Option](/components/option) | ✓ | ✓ | ✓ |

### Layout

| Component | Vue 3 | Vue 2 | React |
| --- | --- | --- | --- |
| [Layout](/components/layout) | ✓ | ✓ | ✓ |
| [Box](/components/box) | ✓ | ✓ | ✓ |
| [Divider](/components/divider) | ✓ | ✓ | ✓ |
| [Space](/components/space) | ✓ | ✓ | ✓ |
| [Link](/components/link) | ✓ | ✓ | ✓ |

### Feedback

| Component | Vue 3 | Vue 2 | React |
| --- | --- | --- | --- |
| [Alert](/components/alert) | ✓ | ✓ | ✓ |
| [Dialog](/components/dialog) | ✓ | ✓ | ✓ |
| [Message](/components/message) | ✓ | ✓ | ✓ |
| [Notification](/components/notification) | ✓ | ✓ | ✓ |
| [Confirm Box](/components/confirm-box) | ✓ | ✓ | ✓ |

### Data display

| Component | Vue 3 | Vue 2 | React |
| --- | --- | --- | --- |
| [Table](/components/table) | ✓ | ✓ | ✓ |
| [Card](/components/card) | ✓ | ✓ | ✓ |
| [Image](/components/image) | ✓ | ✓ | ✓ |
| [Image Preview](/components/image-preview) | ✓ | ✓ | ✓ |
| [Avatar](/components/avatar) | ✓ | ✓ | ✓ |
| [Progress](/components/progress) | ✓ | ✓ | ✓ |
| [Skeleton](/components/skeleton) | ✓ | ✓ | ✓ |
| [Empty](/components/empty) | ✓ | ✓ | ✓ |
| [Pagination](/components/pagination) | ✓ | ✓ | ✓ |

### Navigation

| Component | Vue 3 | Vue 2 | React |
| --- | --- | --- | --- |
| [Tabs](/components/tabs) | ✓ | ✓ | ✓ |
| [Tabs Item](/components/tabs-item) | ✓ | ✓ | ✓ |
| [Menu](/components/menu) | ✓ | ✓ | ✓ |
| [Menu Item](/components/menu-item) | ✓ | ✓ | ✓ |
| [Breadcrumb](/components/breadcrumb) | ✓ | ✓ | ✓ |
| [Breadcrumb Item](/components/breadcrumb-item) | ✓ | ✓ | ✓ |
| [Dropdown](/components/dropdown) | ✓ | ✓ | ✓ |
| [Dropdown Item](/components/dropdown-item) | ✓ | ✓ | ✓ |
| [Steps](/components/steps) | ✓ | ✓ | ✓ |
| [Steps Item](/components/steps-item) | ✓ | ✓ | ✓ |

### Advanced

| Component | Vue 3 | Vue 2 | React |
| --- | --- | --- | --- |
| [Form](/components/form) | ✓ | ✓ | ✓ |
| [Form Item](/components/form-item) | ✓ | ✓ | ✓ |
| [Date Picker](/components/date-picker) | ✓ | ✓ | ✓ |
| [Upload](/components/upload) | ✓ | ✓ | ✓ |
| [Tree](/components/tree) | ✓ | ✓ | ✓ |
| [Tree Node](/components/tree-node) | ✓ | ✓ | ✓ |
| [Calendar](/components/calendar) | ✓ | ✓ | ✓ |

### Business

| Component | Vue 3 | Vue 2 | React |
| --- | --- | --- | --- |
| [Count Down](/components/count-down) | ✓ | ✓ | ✓ |
| [Back Top](/components/back-top) | ✓ | ✓ | ✓ |
| [Watermark](/components/watermark) | ✓ | ✓ | ✓ |
| [Infinite Scrolling](/components/infinite-scrolling) | ✓ | ✓ | ✓ |

## Flutter

| Component | State |
| --- | --- |
| Button | ✓ |
| All others | Planned |

The Flutter package currently ships the Button component and the shared
[design tokens](/guide/theming). The remaining components are being ported in
batches — the order is listed in the [Roadmap](/guide/roadmap).

## Not yet implemented

A number of components exist in the upstream project that have not been
ported here:

`aside` · `avatar-group` · `button-group` · `close-btn` ·
`collapse-animation` · `drawer` · `expand-card` · `footer` · `header` ·
`list` · `list-item` · `number-animate` · `page-header` · `rate` ·
`sticky-card` · `submenu` · `svg-icon` · `swap` · `text` · `time-picker` ·
`toolbar` · `toolbar-item` · `trigger` · `up-load`

They are tracked in the [Roadmap](/guide/roadmap).
