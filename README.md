## CrmTheme

Custom color themes for Frappe CRM. Admins create and publish themes; users pick one from the user menu.

### Setup

```bash
# Install the app on your site
bench --site yoursite.local install-app crmtheme
bench --site yoursite.local migrate

# Build the themed CRM frontend (deploys to apps/crm/crm/public/frontend)
cd apps/crmtheme/frontend
yarn
yarn build

bench --site yoursite.local clear-cache
```

Re-run `yarn build` in `apps/crmtheme/frontend` after updating CRM or crmtheme overrides.

### Usage

1. Open CRM → Settings → **Themes** (System Manager only).
2. Create a theme, set colours, mark **Published**, optionally **Org default**.
3. Users switch themes from the user dropdown → **Color theme** swatches.

Light/dark/system appearance remains under Settings → Preferences.

### License

mit
