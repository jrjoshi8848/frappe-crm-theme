import {
  THEME_VAR_MAP,
  normalizeTheme,
  allThemeCssVars,
} from './themeConfig'

const BASE = '/api/method/crmtheme.api'

function csrf() {
  return (
    window.csrf_token ||
    document.cookie.match(/csrftoken=([^;]+)/)?.[1] ||
    ''
  )
}

async function request(method, body) {
  const res = await fetch(`${BASE}.${method}`, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      'X-Frappe-CSRF-Token': csrf(),
    },
    body: JSON.stringify(body || {}),
  })

  const json = await res.json()
  if (!res.ok || json.exc_type) {
    throw new Error(json.message || json.exc || 'Request failed')
  }
  return json.message ?? null
}

async function apiGet(method) {
  const res = await fetch(`${BASE}.${method}`, {
    credentials: 'include',
    headers: {
      Accept: 'application/json',
      'X-Frappe-CSRF-Token': csrf(),
    },
  })

  const json = await res.json()
  if (!res.ok || json.exc_type) {
    throw new Error(json.message || json.exc || 'Request failed')
  }
  return json.message ?? null
}

export async function getActiveTheme() {
  try {
    return normalizeTheme(await apiGet('get_active_theme'))
  } catch {
    return null
  }
}

export async function getPublishedThemes() {
  try {
    const themes = (await apiGet('get_published_themes')) ?? []
    return themes.map(normalizeTheme)
  } catch {
    return []
  }
}

export async function getAllThemes() {
  try {
    const themes = (await apiGet('get_all_themes')) ?? []
    return themes.map(normalizeTheme)
  } catch {
    return []
  }
}

export async function saveTheme(themeData) {
  return request('save_theme', { theme_data: JSON.stringify(themeData) })
}

export async function deleteTheme(themeName) {
  return request('delete_theme', { theme_name: themeName })
}

export async function setDefaultTheme(themeName) {
  return request('set_default_theme', { theme_name: themeName })
}

export async function setUserTheme(themeName) {
  return request('set_user_theme', { theme_name: themeName })
}

export function applyTheme(theme) {
  const t = normalizeTheme(theme)
  if (!t?.name) return

  const root = document.documentElement
  document.documentElement.classList.add('crmtheme-active')

  for (const [field, cssVars] of Object.entries(THEME_VAR_MAP)) {
    const value = t[field]
    for (const cssVar of cssVars) {
      if (value) root.style.setProperty(cssVar, value)
      else root.style.removeProperty(cssVar)
    }
  }

  if (t.font_family) {
    let link = document.getElementById('crmtheme-font')
    if (!link) {
      link = document.createElement('link')
      link.id = 'crmtheme-font'
      link.rel = 'stylesheet'
      document.head.appendChild(link)
    }
    link.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(t.font_family)}&display=swap`
    root.style.setProperty(
      '--crmtheme-font',
      `'${t.font_family}', sans-serif`,
    )
  } else {
    root.style.removeProperty('--crmtheme-font')
  }

  localStorage.setItem('crmtheme_active', JSON.stringify(t))
}

export function clearTheme() {
  const root = document.documentElement
  document.documentElement.classList.remove('crmtheme-active')

  for (const cssVar of [...allThemeCssVars(), '--crmtheme-font']) {
    root.style.removeProperty(cssVar)
  }

  localStorage.removeItem('crmtheme_active')
}
