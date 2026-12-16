import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * در حالت پیش‌نمایش Base44، درخواست‌ها از طریق دامنه‌ی عمومی پروکسی می‌رسند؛
 * بنابراین همان دامنه (و زیردامنه‌هایش) باید در فهرست مجاز باشد.
 * در حالت عادی مقدار undefined است و رفتار پیش‌فرض Vite حفظ می‌شود.
 */
function previewAllowedHosts() {
  if (process.env.BASE44_PREVIEW_MODE !== '1') return undefined
  const hosts = []
  const suffix = process.env.BASE44_PUBLIC_HOST_SUFFIX
  if (suffix) {
    hosts.push(`3000-${suffix}`)
    hosts.push(`.${suffix.split('.').slice(-3).join('.')}`)
  }
  const sandboxDomain = process.env.BASE44_SANDBOX_HOST_DOMAIN
  if (sandboxDomain) hosts.push(`.${sandboxDomain}`)
  return hosts.length ? hosts : undefined
}

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
    allowedHosts: previewAllowedHosts(),
    watch: { usePolling: true, interval: 300 }
  }
})
