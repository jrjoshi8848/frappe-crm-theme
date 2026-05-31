const path = require('path')
const fs = require('fs-extra')
const { execSync } = require('child_process')

const bench = path.resolve(__dirname, '../../..')
const crmSrc = path.join(bench, 'apps/crm/frontend')
const overrides = path.join(__dirname, 'src_overrides')
const buildTmp = path.join(__dirname, '.build_tmp')
const outDir = path.join(bench, 'apps/crm/crm/public/frontend')
const themeCss = path.join(__dirname, 'src_overrides/crmtheme.css')

console.log('→ Cleaning build temp...')
fs.removeSync(buildTmp)

console.log('→ Copying CRM frontend source...')
fs.copySync(crmSrc, buildTmp)

console.log('→ Applying overrides...')
fs.copySync(overrides, path.join(buildTmp, 'src'), { overwrite: true })

if (fs.existsSync(themeCss)) {
  console.log('→ Appending crmtheme CSS...')
  fs.appendFileSync(
    path.join(buildTmp, 'src/index.css'),
    '\n' + fs.readFileSync(themeCss, 'utf8'),
  )
}

console.log('→ Patching vite output path...')
const viteCfgPath = path.join(buildTmp, 'vite.config.js')
let viteCfg = fs.readFileSync(viteCfgPath, 'utf8')

const crmHtmlPath = path.join(bench, 'apps/crm/crm/www/crm.html')
const buildConfigBlock = `buildConfig: {
        indexHtmlPath: '${crmHtmlPath}',
        outDir: '${outDir}',
        emptyOutDir: true,
        sourcemap: true,
      }`

viteCfg = viteCfg.replace(
  /buildConfig:\s*\{[\s\S]*?\},/,
  buildConfigBlock + ',',
)
fs.writeFileSync(viteCfgPath, viteCfg)

const pkgPath = path.join(buildTmp, 'package.json')
if (fs.existsSync(pkgPath)) {
  const pkg = fs.readJsonSync(pkgPath)
  if (pkg.scripts?.build) {
    pkg.scripts.build = pkg.scripts.build.replace(/\s*&&\s*yarn copy-html-entry\s*/g, '')
    fs.writeJsonSync(pkgPath, pkg, { spaces: 2 })
  }
}

console.log('→ Installing dependencies...')
execSync('yarn install', { cwd: buildTmp, stdio: 'inherit' })

console.log('→ Building themed CRM frontend...')
execSync('yarn build', { cwd: buildTmp, stdio: 'inherit' })

console.log('✓ Themed CRM assets deployed to:', outDir)
console.log('✓ crm/www/crm.html updated by frappe-ui build plugin')
