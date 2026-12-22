import { realDate } from "../util/dates"
import { resolveRelative } from "../util/path"
import { Date } from "./Date"
import type { QuartzComponentProps } from "./types"

export function Archive({ fileData, allFiles, cfg }: QuartzComponentProps) {
  const slug = fileData.slug!
  const projects = slug !== "blog/index"
  const prefix = slug.slice(0, slug.lastIndexOf("/") + 1)
  const entries = allFiles
    .flatMap((file) => {
      if (!file.slug?.startsWith(prefix) || file.slug.endsWith("/index") || file.unlisted) return []
      const date = realDate(file, projects ? "created" : "published")
      if (!date) return []
      const title = file.frontmatter?.title ?? file.slug
      const href = resolveRelative(slug, file.slug)
      const link = (
        <a class="internal" href={href}>
          {title}
        </a>
      )
      return [{ title, link, date, modified: realDate(file, "modified") }]
    })
    .sort((a, b) => b.date.getTime() - a.date.getTime() || a.title.localeCompare(b.title))

  const updates = projects
    ? entries
        .flatMap(({ date, modified, link }) =>
          modified && modified > date ? [{ modified, link }] : [],
        )
        .sort((a, b) => b.modified.getTime() - a.modified.getTime())
        .slice(0, 3)
    : []
  const Year = projects ? "h3" : "h2"
  return (
    <article class="archive popover-hint">
      {updates.length > 0 && (
        <>
          <h2>Recently Updated</h2>
          {updates.map(({ link, modified }) => (
            <div class="archive-update">
              {link}
              <small>
                Updated <Date date={modified} locale={cfg.locale} />
              </small>
            </div>
          ))}
        </>
      )}
      {projects && <h2>All {fileData.frontmatter?.title}</h2>}
      {entries.map(({ date, link }, i) => (
        <>
          {date.getFullYear() !== entries[i - 1]?.date.getFullYear() && (
            <Year>{date.getFullYear()}</Year>
          )}
          <div class="archive-entry">
            <time datetime={date.toISOString()}>
              {date.toLocaleDateString(cfg.locale, { month: "short", day: "numeric" })}
            </time>
            {link}
          </div>
        </>
      ))}
    </article>
  )
}
