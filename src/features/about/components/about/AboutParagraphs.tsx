import type { AboutParagraph } from '@/features/about/models/AboutModels'

function renderWithHighlight({ content, highlight }: AboutParagraph) {
  if (!highlight || !content.includes(highlight)) return content
  const [before, ...rest] = content.split(highlight)
  return (
    <>
      {before}
      <span className="font-medium text-foreground">{highlight}</span>
      {rest.join(highlight)}
    </>
  )
}

export function AboutParagraphs({ paragraphs }: { paragraphs: AboutParagraph[] }) {
  return (
    <div className="space-y-5 text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
      {paragraphs.map((paragraph) => (
        <p key={paragraph.content}>{renderWithHighlight(paragraph)}</p>
      ))}
    </div>
  )
}
