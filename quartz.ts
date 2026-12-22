import { Explorer } from "./.quartz/plugins"
import { KeywordPages } from "./quartz/components/Keywords"
import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"

Explorer({
  sortFn: (a, b) => {
    if (a.isFolder !== b.isFolder) return a.isFolder ? -1 : 1
    const nameA = a.displayName ?? ""
    const nameB = b.displayName ?? ""
    if (a.isFolder) {
      const yearA = /^\d{4}$/.test(nameA) ? Number(nameA) : 0
      const yearB = /^\d{4}$/.test(nameB) ? Number(nameB) : 0
      if (yearA !== yearB) return yearB - yearA
    }
    return nameA.localeCompare(nameB, undefined, { numeric: true, sensitivity: "base" })
  },
})

const config = await loadQuartzConfig()
config.plugins.pageTypes?.push(KeywordPages)
export default config
export const layout = await loadQuartzLayout()
