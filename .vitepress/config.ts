import { defineConfig } from 'vitepress';

export default defineConfig({
  title: 'SimpleWidget',
  description:
    'A cross-framework component library — one API for Vue 3, Vue 2, React and Flutter.',
  lastUpdated: true,
  cleanUrls: true,
  ignoreDeadLinks: false,
  themeConfig: {
    logo: '/favicon.svg',
    nav: [
      { text: 'Guide', link: '/guide/' },
      { text: 'Components', link: '/components/button' },
      { text: 'Migration', link: '/guide/migration' },
      { text: 'Roadmap', link: '/guide/roadmap' },
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/SimpleWidget' },
    ],
    sidebar: {
      '/guide/': [
        {
          text: 'Getting Started',
          items: [
            { text: 'Introduction', link: '/guide/' },
            { text: 'Installation', link: '/guide/install' },
            { text: 'Quick Start', link: '/guide/quickstart' },
            { text: 'Theming', link: '/guide/theming' },
          ],
        },
        {
          text: 'Reference',
          items: [
            { text: 'Roadmap', link: '/guide/roadmap' },
            { text: 'API Consistency', link: '/guide/api-consistency' },
            { text: 'Component Status', link: '/guide/status' },
            { text: 'Migration Guide', link: '/guide/migration' },
            { text: 'Contributing', link: '/guide/contributing' },
          ],
        },
      ],
      '/components/': [
        {
          text: 'Basic',
          items: [
            { text: 'Button', link: '/components/button' },
            { text: 'Icon', link: '/components/icon' },
            { text: 'Badge', link: '/components/badge' },
            { text: 'Tag', link: '/components/tag' },
            { text: 'Loading', link: '/components/loading' },
            { text: 'Ripple', link: '/components/ripple' },
            { text: 'Tooltip', link: '/components/tooltip' },
          ],
        },
        {
          text: 'Form',
          items: [
            { text: 'Input', link: '/components/input' },
            { text: 'Textarea', link: '/components/textarea' },
            { text: 'Input Number', link: '/components/input-number' },
            { text: 'Checkbox', link: '/components/checkbox' },
            { text: 'Checkbox Group', link: '/components/checkbox-group' },
            { text: 'Radio', link: '/components/radio' },
            { text: 'Radio Group', link: '/components/radio-group' },
            { text: 'Switch', link: '/components/switch' },
            { text: 'Slider', link: '/components/slider' },
          ],
        },
        {
          text: 'Select',
          items: [
            { text: 'Select', link: '/components/select' },
            { text: 'Option', link: '/components/option' },
          ],
        },
        {
          text: 'Layout',
          items: [
            { text: 'Layout', link: '/components/layout' },
            { text: 'Box', link: '/components/box' },
            { text: 'Divider', link: '/components/divider' },
            { text: 'Space', link: '/components/space' },
            { text: 'Link', link: '/components/link' },
          ],
        },
        {
          text: 'Feedback',
          items: [
            { text: 'Alert', link: '/components/alert' },
            { text: 'Dialog', link: '/components/dialog' },
            { text: 'Message', link: '/components/message' },
            { text: 'Notification', link: '/components/notification' },
            { text: 'Confirm Box', link: '/components/confirm-box' },
          ],
        },
        {
          text: 'Data Display',
          items: [
            { text: 'Table', link: '/components/table' },
            { text: 'Card', link: '/components/card' },
            { text: 'Image', link: '/components/image' },
            { text: 'Image Preview', link: '/components/image-preview' },
            {text: 'Avatar', link: '/components/avatar' },
            { text: 'Progress', link: '/components/progress' },
            { text: 'Skeleton', link: '/components/skeleton' },
            { text: 'Empty', link: '/components/empty' },
            { text: 'Pagination', link: '/components/pagination' },
          ],
        },
        {
          text: 'Navigation',
          items: [
            { text: 'Tabs', link: '/components/tabs' },
            { text: 'Tabs Item', link: '/components/tabs-item' },
            { text: 'Menu', link: '/components/menu' },
            { text: 'Menu Item', link: '/components/menu-item' },
            { text: 'Breadcrumb', link: '/components/breadcrumb' },
            { text: 'Breadcrumb Item', link: '/components/breadcrumb-item' },
            { text: 'Dropdown', link: '/components/dropdown' },
            { text: 'Dropdown Item', link: '/components/dropdown-item' },
            { text: 'Steps', link: '/components/steps' },
            { text: 'Steps Item', link: '/components/steps-item' },
          ],
        },
        {
          text: 'Advanced',
          items: [
            { text: 'Form', link: '/components/form' },
            { text: 'Form Item', link: '/components/form-item' },
            { text: 'Date Picker', link: '/components/date-picker' },
            { text: 'Upload', link: '/components/upload' },
            { text: 'Tree', link: '/components/tree' },
            { text: 'Tree Node', link: '/components/tree-node' },
            { text: 'Calendar', link: '/components/calendar' },
          ],
        },
        {
          text: 'Business',
          items: [
            { text: 'Count Down', link: '/components/count-down' },
            { text: 'Back Top', link: '/components/back-top' },
            { text: 'Watermark', link: '/components/watermark' },
            { text: 'Infinite Scrolling', link: '/components/infinite-scrolling' },
          ],
        },
      ],
    },
    outline: {
      level: [2, 3],
      label: 'On this page',
    },
    search: {
      provider: 'local',
    },
    footer: {
      message: 'Released under the MIT License.',
      copyright: 'Copyright © 2026 SimpleWidget',
    },
  },
});
