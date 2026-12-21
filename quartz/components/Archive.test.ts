import assert from "node:assert/strict"
import test from "node:test"
import { render } from "preact-render-to-string"
import { Archive } from "./Archive"
import type { QuartzComponentProps } from "./types"

test("updates are capped independently of creation order and disappear without edits", () => {
  const allFiles = [1, 2, 3, 4, 5].map((day) => ({
    slug: `projects/2025/p${day}`,
    frontmatter: { title: `P${day}` },
    dates: { created: new Date(2025, 0, day), modified: new Date(2025, 0, 10 - day) },
  }))
  const archive = () =>
    render(
      Archive({
        cfg: { locale: "en-US" },
        fileData: { slug: "projects/index" },
        allFiles,
      } as unknown as QuartzComponentProps),
    )
  const [recent, all] = archive().split("All Projects")
  assert.deepEqual(recent.match(/P\d/g), ["P1", "P2", "P3"])
  assert.deepEqual(all.match(/P\d/g), ["P5", "P4", "P3", "P2", "P1"])
  for (const { dates } of allFiles) dates.modified = dates.created
  assert.doesNotMatch(archive(), /Recently Updated/)
})
