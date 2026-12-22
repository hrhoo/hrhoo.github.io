import { realDate } from "../util/dates"
import { resolveRelative, slugTag, type FullSlug } from "../util/path"
import type { QuartzPageTypePluginInstance } from "../plugins/types"
import type { QuartzPluginData } from "../plugins/vfile"
import type { QuartzComponentProps } from "./types"

const sections = { projects: "Projects", "game-jams": "Game Jams", blog: "Blog" }

function keywords(page: QuartzPluginData) {
  const values = page.frontmatter?.keywords
  const keys = new Map<string, string>()
  for (const value of Array.isArray(values) ? values : [values]) {
    if (typeof value !== "string") continue
    const label = value.trim()
    const key = slugTag(
      label
        .replaceAll("*", " star")
        .replaceAll("+", " plus")
        .replaceAll("#", " sharp")
        .replaceAll("/", " "),
    )
    if (key && key !== "index") keys.set(key, label)
  }
  return keys
}

export function keywordIndex(pages: QuartzPluginData[]) {
  const counts = new Map<string, { label: string; count: number }>()
  for (const page of pages) {
    if (page.unlisted) continue
    for (const [key, label] of keywords(page)) {
      const entry = counts.get(key)
      if (entry) entry.count++
      else counts.set(key, { label, count: 1 })
    }
  }
  return [...counts].sort(([, a], [, b]) => a.label.localeCompare(b.label))
}

export const KeywordPages: QuartzPageTypePluginInstance = {
  name: "KeywordPages",
  layout: "tag",
  match: () => false,
  body: () => KeywordArchive,
  generate({ content }) {
    const index = keywordIndex(content.map(([, file]) => file.data))
    return [
      { slug: "keywords/index", title: "Browse by Keyword", data: {} },
      ...index.map(([key, { label }]) => ({ slug: `keywords/${key}`, title: label, data: {} })),
    ]
  },
}

export function KeywordLink({ fileData }: QuartzComponentProps) {
  return (
    <a
      class="internal keyword-link"
      href={resolveRelative(fileData.slug!, "keywords/index" as FullSlug)}
      aria-label="Browse by Keyword"
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        aria-hidden="true"
      >
        <path d="M3 3h9l9 9-9 9-9-9Z" stroke-linejoin="round" />
        <circle cx="8" cy="8" r="1" />
      </svg>
      <span>Browse by Keyword</span>
    </a>
  )
}

export function Keywords({ fileData }: QuartzComponentProps) {
  const slug = fileData.slug!
  if (Object.keys(sections).some((section) => slug === `${section}/index`)) {
    return (
      <p>
        <a class="internal" href={resolveRelative(slug, "keywords/index" as FullSlug)}>
          Browse by Keyword
        </a>
        {" · "}
        <a class="internal" href={resolveRelative(slug, "tags/index" as FullSlug)}>
          Browse by Tag
        </a>
      </p>
    )
  }
  const entries = keywords(fileData)
  if (!entries.size) return null
  return (
    <p>
      <strong>Keywords</strong> ·{" "}
      {[...entries].map(([key, label], i) => (
        <>
          {i > 0 && ", "}
          <a class="internal" href={resolveRelative(slug, `keywords/${key}` as FullSlug)}>
            {label}
          </a>
        </>
      ))}
    </p>
  )
}

export function KeywordArchive({ fileData, allFiles }: QuartzComponentProps) {
  const slug = fileData.slug!
  const key = slug.slice("keywords/".length)
  if (key === "index") {
    return (
      <article class="archive">
        <ul class="keyword-index">
          {keywordIndex(allFiles).map(([key, { label, count }]) => (
            <li>
              <a class="internal" href={resolveRelative(slug, `keywords/${key}` as FullSlug)}>
                {label}
              </a>{" "}
              <small>({count})</small>
            </li>
          ))}
        </ul>
      </article>
    )
  }
  const pages = allFiles.filter((page) => !page.unlisted && keywords(page).has(key))
  return (
    <article class="archive">
      <a class="internal" href={resolveRelative(slug, "keywords/index" as FullSlug)}>
        Browse by Keyword
      </a>
      {Object.entries(sections).map(([section, title]) => {
        const date = (page: typeof fileData) =>
          realDate(page, section === "blog" ? "published" : "created")?.getTime() ?? 0
        const matches = pages
          .filter((page) => page.slug?.startsWith(section + "/"))
          .sort((a, b) => date(b) - date(a))
        if (!matches.length) return null
        return (
          <>
            <h2>{title}</h2>
            <ul>
              {matches.map((page) => (
                <li>
                  <a class="internal" href={resolveRelative(slug, page.slug!)}>
                    {page.frontmatter?.title}
                  </a>
                </li>
              ))}
            </ul>
          </>
        )
      })}
    </article>
  )
}
