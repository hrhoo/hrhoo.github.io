import assert from "node:assert/strict"
import test from "node:test"
import { render } from "preact-render-to-string"
import { Archive } from "./Archive"
import { KeywordArchive, Keywords, keywordIndex } from "./Keywords"
import type { QuartzComponentProps } from "./types"

test("keyword navigation preserves labels and counts only listed pages across sections", () => {
  const allFiles = ["projects", "game-jams", "blog", "blog"].map((section, i) => ({
    slug: `${section}/2026/page${i}`,
    frontmatter: { title: `Entry ${i}`, tags: ["ai"], keywords: ["Game AI", "Game AI"] },
    unlisted: i === 3,
  }))
  const props = { allFiles, fileData: allFiles[0] } as unknown as QuartzComponentProps
  const links = Keywords(props)
  assert.ok(links)
  assert.match(render(links), /keywords\/game-ai">Game AI</)
  assert.deepEqual(keywordIndex(props.allFiles), [["game-ai", { label: "Game AI", count: 3 }]])
  const archive = (slug: string) =>
    render(KeywordArchive({ ...props, fileData: { slug } } as QuartzComponentProps))
  assert.match(archive("keywords/index"), /Game AI<\/a> <small>\(3\)/)
  const results = archive("keywords/game-ai")
  assert.match(results, /Projects.*Entry 0.*Game Jams.*Entry 1.*Blog.*Entry 2/)
  assert.doesNotMatch(results, /Entry 3/)
})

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
