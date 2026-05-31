/**
 * CRM Theme configuration — single source of truth for fields, defaults,
 * and mapping to Frappe UI CSS custom properties.
 *
 * Fields map to either:
 *  - Frappe tokens (--surface-*, --text-ink-*, --outline-*)
 *  - Scoped tokens (--crmtheme-*) applied in crmtheme.css
 */

export const THEME_VAR_MAP = {
  // Brand
  primary_color: ['--surface-blue-2', '--outline-blue-2', '--crmtheme-primary'],
  primary_button_text: ['--crmtheme-primary-button-text'],
  link_color: ['--text-ink-blue-3'],
  brand_name_text: ['--crmtheme-brand-name-text'],
  brand_subtitle_text: ['--crmtheme-brand-subtitle-text'],

  // Sidebar (scoped vars applied in crmtheme.css under .bg-surface-menu-bar)
  sidebar_bg: ['--surface-menu-bar'],
  sidebar_border: ['--crmtheme-sidebar-border'],
  sidebar_text: ['--crmtheme-sidebar-section-text'],
  sidebar_link_text: ['--crmtheme-sidebar-link-text'],
  sidebar_icon_color: ['--crmtheme-sidebar-icon'],
  sidebar_active_bg: ['--crmtheme-sidebar-active-bg'],
  sidebar_hover_bg: ['--crmtheme-sidebar-hover-bg'],
  sidebar_active_text: ['--crmtheme-sidebar-active-text'],

  // Layout
  content_bg: ['--surface-white'],
  topbar_bg: ['--crmtheme-topbar-bg'],
  navbar_border: ['--crmtheme-navbar-border'],

  // Surfaces
  card_bg: ['--surface-cards'],
  card_hover_bg: ['--crmtheme-card-hover'],
  panel_bg: ['--surface-gray-1'],
  modal_bg: ['--surface-modal'],
  dropdown_bg: ['--crmtheme-dropdown-bg'],

  // Forms
  input_bg: ['--surface-gray-2'],
  input_hover_bg: ['--surface-gray-3'],
  input_border: ['--outline-gray-modals'],
  input_focus_border: ['--outline-gray-4'],
  input_focus_bg: ['--crmtheme-input-focus-bg'],
  input_text: ['--crmtheme-input-text'],
  input_placeholder: ['--text-ink-gray-4'],
  label_text: ['--text-ink-gray-7'],
  checkbox_color: ['--text-ink-blue-2'],
  focus_ring: ['--outline-gray-3'],

  // Typography
  text_primary: ['--text-ink-gray-9'],
  text_secondary: ['--text-ink-gray-5'],
  text_muted: ['--text-ink-gray-4'],
  text_body: ['--text-ink-gray-8'],
  caption_text: ['--text-ink-gray-6'],
  heading_text: ['--crmtheme-heading-text'],

  // Borders
  border_color: ['--outline-gray-1'],
  divider_color: ['--outline-gray-2'],
  modal_border: ['--crmtheme-modal-border'],

  // Status / semantic
  success_bg: ['--surface-green-1'],
  success_text: ['--text-ink-green-2'],
  warning_bg: ['--surface-amber-1'],
  warning_text: ['--text-ink-amber-2'],
  error_bg: ['--surface-red-1'],
  error_text: ['--text-ink-red-3'],
  info_bg: ['--surface-blue-1'],
  info_text: ['--text-ink-blue-2'],

  // Buttons
  button_ghost_hover: ['--crmtheme-button-ghost-hover'],
  danger_text: ['--text-ink-red-4'],
  danger_hover_bg: ['--surface-red-2'],

  // Lists & tables (CRM uses frappe-ui ListView — div grid, not <table>)
  list_toolbar_bg: ['--crmtheme-list-toolbar-bg'],
  list_toolbar_text: ['--crmtheme-list-toolbar-text'],
  list_filter_bg: ['--crmtheme-list-filter-bg'],
  list_filter_text: ['--crmtheme-list-filter-text'],
  list_filter_placeholder: ['--crmtheme-list-filter-placeholder'],
  filter_badge_bg: ['--crmtheme-filter-badge-bg'],
  filter_badge_text: ['--crmtheme-filter-badge-text'],
  table_header_bg: ['--crmtheme-table-header-bg'],
  table_header_text: ['--crmtheme-table-header-text'],
  table_body_bg: ['--crmtheme-table-body-bg'],
  table_body_text: ['--crmtheme-table-body-text'],
  table_body_secondary_text: ['--crmtheme-table-body-secondary-text'],
  table_icon_color: ['--crmtheme-table-icon-color'],
  table_row_hover: ['--crmtheme-list-row-hover'],
  table_row_selected: ['--crmtheme-list-row-selected'],
  table_row_selected_hover: ['--crmtheme-list-row-selected-hover'],
  table_row_border: ['--crmtheme-table-row-border'],
  kanban_column_bg: ['--crmtheme-kanban-column'],

  // Side panels (deal/lead detail)
  side_panel_bg: ['--crmtheme-side-panel-bg'],
  side_panel_border: ['--crmtheme-side-panel-border'],

  // Misc
  dropdown_item_hover: ['--crmtheme-dropdown-item-hover'],
  avatar_bg: ['--surface-gray-7'],
  notification_dot: ['--surface-gray-6'],
  tab_active_text: ['--crmtheme-tab-active-text'],
  tab_inactive_text: ['--crmtheme-tab-inactive-text'],
  breadcrumb_text: ['--crmtheme-breadcrumb-text'],
  badge_text: ['--crmtheme-badge-text'],
}

export const THEME_FIELD_GROUPS = [
  {
    id: 'brand',
    label: 'Brand',
    fields: {
      primary_color: 'Primary / accent buttons',
      primary_button_text: 'Primary button text',
      link_color: 'Links',
      brand_name_text: 'Brand name (sidebar header)',
      brand_subtitle_text: 'Brand subtitle (user name)',
    },
  },
  {
    id: 'sidebar',
    label: 'Sidebar',
    fields: {
      sidebar_bg: 'Background',
      sidebar_border: 'Right border',
      sidebar_text: 'Section headers',
      sidebar_link_text: 'Nav link text',
      sidebar_icon_color: 'Nav icons',
      sidebar_active_bg: 'Active item background',
      sidebar_active_text: 'Active item text',
      sidebar_hover_bg: 'Hover background',
    },
  },
  {
    id: 'layout',
    label: 'Layout',
    fields: {
      content_bg: 'Main content background',
      topbar_bg: 'Top header bar',
      navbar_border: 'Header bottom border',
    },
  },
  {
    id: 'surfaces',
    label: 'Cards & popups',
    fields: {
      card_bg: 'Card background',
      card_hover_bg: 'Card hover background',
      panel_bg: 'Panel / subtle background',
      modal_bg: 'Modal & dialog background',
      dropdown_bg: 'Dropdown menu background',
    },
  },
  {
    id: 'forms',
    label: 'Forms',
    fields: {
      input_bg: 'Input background',
      input_hover_bg: 'Input hover background',
      input_border: 'Input border',
      input_focus_border: 'Input focus border',
      input_focus_bg: 'Input focus background',
      input_text: 'Input text',
      input_placeholder: 'Placeholder text',
      label_text: 'Field labels',
      checkbox_color: 'Checkbox / radio checked',
      focus_ring: 'Focus ring',
    },
  },
  {
    id: 'typography',
    label: 'Typography',
    fields: {
      heading_text: 'Page & section headings',
      text_primary: 'Strong emphasis text',
      text_body: 'Body / paragraph text',
      text_secondary: 'Secondary text',
      text_muted: 'Muted / hints',
      caption_text: 'Captions & metadata',
      font_family: 'Font (Google Font name)',
    },
  },
  {
    id: 'borders',
    label: 'Borders',
    fields: {
      border_color: 'Default border',
      divider_color: 'Dividers',
      modal_border: 'Modal / popup border',
    },
  },
  {
    id: 'status',
    label: 'Status colors',
    fields: {
      success_bg: 'Success background',
      success_text: 'Success text',
      warning_bg: 'Warning background',
      warning_text: 'Warning text',
      error_bg: 'Error background',
      error_text: 'Error text',
      info_bg: 'Info background',
      info_text: 'Info text',
    },
  },
  {
    id: 'buttons',
    label: 'Buttons',
    fields: {
      button_ghost_hover: 'Ghost button hover',
      danger_text: 'Danger action text',
      danger_hover_bg: 'Danger hover background',
    },
  },
  {
    id: 'lists',
    label: 'Lists & tables',
    fields: {
      list_toolbar_bg: 'Toolbar background (Filter/Sort row)',
      list_toolbar_text: 'Toolbar button text',
      list_filter_bg: 'Quick filter input background',
      list_filter_text: 'Quick filter input text',
      list_filter_placeholder: 'Quick filter placeholder',
      filter_badge_bg: 'Filter count badge background',
      filter_badge_text: 'Filter count badge text',
      table_header_bg: 'Column header bar background',
      table_header_text: 'Column header labels',
      table_body_bg: 'List body background',
      table_body_text: 'Primary column text (name/email)',
      table_body_secondary_text: 'Secondary column text (phone, date)',
      table_icon_color: 'Row icons (phone, etc.)',
      table_row_hover: 'Row hover background',
      table_row_selected: 'Selected/checked row background',
      table_row_selected_hover: 'Selected row hover background',
      table_row_border: 'Row divider lines',
      kanban_column_bg: 'Kanban column background',
    },
  },
  {
    id: 'panels',
    label: 'Side panels',
    fields: {
      side_panel_bg: 'Detail panel background',
      side_panel_border: 'Detail panel border',
    },
  },
  {
    id: 'misc',
    label: 'Misc',
    fields: {
      dropdown_item_hover: 'Dropdown item hover',
      avatar_bg: 'Avatar placeholder',
      notification_dot: 'Notification indicator',
      tab_active_text: 'Active tab text',
      tab_inactive_text: 'Inactive tab text',
      breadcrumb_text: 'Breadcrumb text',
      badge_text: 'Badge label text',
    },
  },
]

export const THEME_COLOR_FIELDS = THEME_FIELD_GROUPS.flatMap((g) =>
  Object.keys(g.fields).filter((k) => k !== 'font_family'),
)

export const THEME_DEFAULTS = {
  label: '',
  font_family: '',
  is_published: true,
  is_default: false,
  primary_color: '#0289f7',
  primary_button_text: '#ffffff',
  link_color: '#0070cc',
  brand_name_text: '#171717',
  brand_subtitle_text: '#525252',
  sidebar_bg: '#f8f8f8',
  sidebar_border: '#ededed',
  sidebar_text: '#7c7c7c',
  sidebar_link_text: '#383838',
  sidebar_icon_color: '#525252',
  sidebar_active_bg: '#ffffff',
  sidebar_hover_bg: '#f3f3f3',
  sidebar_active_text: '#171717',
  content_bg: '#ffffff',
  topbar_bg: '#ffffff',
  navbar_border: '#ededed',
  card_bg: '#ffffff',
  card_hover_bg: '#f8f8f8',
  panel_bg: '#f8f8f8',
  modal_bg: '#ffffff',
  dropdown_bg: '#ffffff',
  input_bg: '#f3f3f3',
  input_hover_bg: '#ededed',
  input_border: '#ededed',
  input_focus_border: '#999999',
  input_focus_bg: '#ffffff',
  input_text: '#383838',
  input_placeholder: '#999999',
  label_text: '#525252',
  checkbox_color: '#0289f7',
  focus_ring: '#b3b3b3',
  text_primary: '#171717',
  text_secondary: '#7c7c7c',
  text_muted: '#999999',
  text_body: '#383838',
  caption_text: '#7c7c7c',
  heading_text: '#171717',
  border_color: '#ededed',
  divider_color: '#e2e2e2',
  modal_border: '#ededed',
  success_bg: '#f2fdf4',
  success_text: '#309d6d',
  warning_bg: '#fdfaed',
  warning_text: '#e79913',
  error_bg: '#fff7f7',
  error_text: '#e03636',
  info_bg: '#e6f4ff',
  info_text: '#0289f7',
  button_ghost_hover: '#f3f3f3',
  danger_text: '#cc2929',
  danger_hover_bg: '#ffd8d8',
  table_header_bg: '#f3f3f3',
  table_header_text: '#7c7c7c',
  table_body_bg: '#ffffff',
  table_body_text: '#171717',
  table_body_secondary_text: '#525252',
  table_icon_color: '#525252',
  table_row_hover: '#f8f8f8',
  table_row_selected: '#f3f3f3',
  table_row_selected_hover: '#ededed',
  table_row_border: '#ededed',
  list_toolbar_bg: '#ffffff',
  list_toolbar_text: '#525252',
  list_filter_bg: '#f3f3f3',
  list_filter_text: '#383838',
  list_filter_placeholder: '#999999',
  filter_badge_bg: '#383838',
  filter_badge_text: '#ffffff',
  kanban_column_bg: '#f8f8f8',
  side_panel_bg: '#f8f8f8',
  side_panel_border: '#e2e2e2',
  dropdown_item_hover: '#ededed',
  avatar_bg: '#383838',
  notification_dot: '#333333',
  tab_active_text: '#171717',
  tab_inactive_text: '#7c7c7c',
  breadcrumb_text: '#7c7c7c',
  badge_text: '#383838',
}

/** Legacy field aliases from older theme records */
export function normalizeTheme(theme) {
  if (!theme) return theme
  const t = { ...theme }
  if (t.topbar_bg && !t.content_bg) t.content_bg = t.topbar_bg
  if (t.text_body && !t.input_text) t.input_text = t.text_body
  if (t.text_primary && !t.heading_text) t.heading_text = t.text_primary
  if (t.text_primary && !t.brand_name_text) t.brand_name_text = t.text_primary
  if (t.label_text && !t.brand_subtitle_text) t.brand_subtitle_text = t.label_text
  if (t.text_primary && !t.sidebar_active_text) {
    t.sidebar_active_text = t.text_primary
  }
  if (t.sidebar_link_text && !t.sidebar_icon_color) {
    t.sidebar_icon_color = t.sidebar_link_text
  }
  if (t.input_bg && !t.list_filter_bg) t.list_filter_bg = t.input_bg
  if (t.input_text && !t.list_filter_text) t.list_filter_text = t.input_text
  if (t.input_placeholder && !t.list_filter_placeholder) {
    t.list_filter_placeholder = t.input_placeholder
  }
  if (t.text_primary && !t.table_body_text) t.table_body_text = t.text_primary
  if (t.label_text && !t.table_body_secondary_text) {
    t.table_body_secondary_text = t.label_text
  }
  if (t.text_secondary && !t.table_header_text) {
    t.table_header_text = t.text_secondary
  }
  if (t.content_bg && !t.table_body_bg) t.table_body_bg = t.content_bg
  if (t.content_bg && !t.list_toolbar_bg) t.list_toolbar_bg = t.content_bg
  if (t.label_text && !t.list_toolbar_text) t.list_toolbar_text = t.label_text
  if (t.border_color && !t.table_row_border) t.table_row_border = t.border_color
  if (t.sidebar_hover_bg && !t.table_row_selected) {
    t.table_row_selected = t.sidebar_hover_bg
  }
  return t
}

export function allThemeCssVars() {
  return [
    ...new Set([
      ...Object.values(THEME_VAR_MAP).flat(),
      '--crmtheme-font',
    ]),
  ]
}
