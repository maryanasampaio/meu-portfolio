import { Reveal } from '@/core/components/Reveal'
import { Section, SectionSkeleton } from '@/core/components/Section'
import { SectionHeading } from '@/core/components/SectionHeading'
import { ExperienceTimeline } from '@/features/about/components/about/ExperienceTimeline'
import { EducationList } from '@/features/about/components/about/EducationList'
import { useAboutViewModel } from '../../viewmodel/AboutViewModel'

export function ExperienceSection() {
  const about = useAboutViewModel()

  return (
    <Section id="experiencia">
      <SectionHeading
        index="02"
        eyebrow="Experiência"
        title="Trajetória profissional"
        description="Onde tenho aplicado e evoluído minhas habilidades no dia a dia."
      />
      {about.isLoading ? (
        <SectionSkeleton />
      ) : (
        <div className="max-w-4xl">
          <ExperienceTimeline experiences={about.experiences} />

          <Reveal className="mt-16">
            <h3 className="mb-6 text-sm font-semibold tracking-wide text-muted-foreground uppercase">Formação acadêmica</h3>
            <EducationList items={about.education} />
          </Reveal>
        </div>
      )}
    </Section>
  )
}
