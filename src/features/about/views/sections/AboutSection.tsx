import { Reveal } from '@/core/components/Reveal'
import { Section, SectionSkeleton } from '@/core/components/Section'
import { SectionHeading } from '@/core/components/SectionHeading'
import { AboutParagraphs } from '@/features/about/components/about/AboutParagraphs'
import { AboutHighlights } from '@/features/about/components/about/AboutHighlights'
import { SkillsGrid } from '@/features/about/components/home/SkillsGrid'
import { useAboutViewModel } from '../../viewmodel/AboutViewModel'
import { useHomeViewModel } from '../../viewmodel/HomeViewModel'

export function AboutSection() {
  const about = useAboutViewModel()
  const home = useHomeViewModel()

  return (
    <Section id="sobre">
      <SectionHeading index="01" eyebrow="Sobre" title="Quem sou eu" />
      {about.isLoading ? (
        <SectionSkeleton />
      ) : (
        <>
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <AboutParagraphs paragraphs={about.paragraphs} />
            </Reveal>
            <Reveal delay={120} className="lg:col-span-5">
              <AboutHighlights sections={about.sections} />
            </Reveal>
          </div>

          <div className="mt-16">
            <h3 className="mb-6 text-sm font-semibold tracking-wide text-muted-foreground uppercase">O que eu faço</h3>
            <SkillsGrid skills={home.skills} />
          </div>
        </>
      )}
    </Section>
  )
}
