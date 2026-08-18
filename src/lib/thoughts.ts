// To add a new entry to The Midnight Archive: drop a new .md file in
// src/content/thoughts/ with `title` and `date` frontmatter, then push — no other
// code changes needed, it's picked up automatically at build time.

export interface Thought {
  slug: string
  title: string
  date: string
  body: string
}

const files = import.meta.glob("../content/thoughts/*.md", {
  eager: true,
  query: "?raw",
  import: "default",
}) as Record<string, string>

function parseFrontmatter(raw: string): { title: string; date: string; body: string } {
  const match = raw.match(/^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/)
  if (!match) {
    return { title: "Untitled", date: "", body: raw.trim() }
  }
  const [, frontmatter, body] = match
  const fields: Record<string, string> = {}
  for (const line of frontmatter.split("\n")) {
    const idx = line.indexOf(":")
    if (idx === -1) continue
    const key = line.slice(0, idx).trim()
    const value = line.slice(idx + 1).trim()
    fields[key] = value
  }
  return {
    title: fields.title || "Untitled",
    date: fields.date || "",
    body: body.trim(),
  }
}

export const thoughts: Thought[] = Object.entries(files)
  .map(([path, raw]) => {
    const slug = path.split("/").pop()!.replace(/\.md$/, "")
    const { title, date, body } = parseFrontmatter(raw)
    return { slug, title, date, body }
  })
  .sort((a, b) => (a.date < b.date ? 1 : -1))
