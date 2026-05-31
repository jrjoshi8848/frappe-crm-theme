# Installing the crmtheme App

This guide shows how to obtain, install, migrate, build and run the `crmtheme` app on a Frappe/Bench instance.

## Prerequisites

- A working Bench/Frappe bench (see https://frappeframework.com/docs/user/en/installation)
- Access to your bench directory (the folder that contains `bench` and the `sites/` and `apps/` folders)
- A site created (for example `crm.localhost`)

## 1. Get the app

Preferred (recommended): use `bench get-app`, from your bench directory run:

```
bench get-app https://github.com/<GITHUB_USER_OR_ORG>/crmtheme.git
```

Alternative: clone directly into the `apps/` folder:

```
cd /path/to/bench/apps
git clone https://github.com/<GITHUB_USER_OR_ORG>/crmtheme.git
```

Replace `<GITHUB_USER_OR_ORG>` with the repository owner. If you want a specific branch, add `--branch <branch>` to `bench get-app` or `git clone`.

## 2. Install the app on a site

From the bench root directory run:

```
bench --site <site-name> install-app crmtheme
```

Example:

```
bench --site crm.localhost install-app crmtheme
```

## 3. Migrate the site

After installing, run migrations:

```
bench --site <site-name> migrate
```

## 4. Build frontend assets

If your bench setup uses asset building (standard), run:

```
bench build
```

If `crmtheme` includes a frontend project with `package.json` (inside `apps/crmtheme/frontend`), you can also build inside the app:

```
cd apps/crmtheme/frontend
yarn install
yarn build
cd ../../..
bench build
```

If you use `npm` instead of `yarn` replace `yarn` with `npm install` and `npm run build`.

## 5. Restart bench

Restart the bench processes:

```
bench restart
```

## 6. Verify

- Open your site in the browser (e.g. http://localhost:8000)
- Log in as an Administrator and confirm the theme/app assets are applied

## Troubleshooting

- Permission errors: ensure file ownership and permissions under `bench` (often the bench user). Example: `sudo chown -R $USER:$USER /path/to/bench` when appropriate.
- If assets don't appear, clear cache and rebuild:

```
bench --site <site-name> clear-cache
bench build
bench restart
```

- If the app fails to install, check `logs/` and `sites/<site>/logs` for tracebacks.

## Publishing notes (for making the app installable via `bench get-app`)

- Make the repository public or ensure consumers have access.
- Keep the repo root structured like a standard Frappe app (it already contains `apps/crmtheme`, `pyproject.toml`, `README.md`, and `crmtheme/`).
- Tag releases with semantic versions (for example `v1.0.0`) so users can specify `bench get-app <repo> --branch <tag-or-branch>`.

## Example quick sequence (bench root)

```
bench get-app https://github.com/my-org/crmtheme.git
bench --site crm.localhost install-app crmtheme
bench --site crm.localhost migrate
bench build
bench restart
```

---

If you want, I can next:

1. Prepare the repository for publishing to GitHub (check `pyproject.toml`, add release notes, add LICENSE if missing).
2. Create a short `CONTRIBUTING.md` and a release checklist.
3. Push the app to a GitHub repo and test `bench get-app` from a fresh bench.
