import { Reveal } from '@/core/components/Reveal'
import { useHomeViewModel } from '../../viewmodel/HomeViewModel'

export function SkillsSection() {
  const { skills } = useHomeViewModel()

  return (
    <section aria-label="O que eu faço" className="mx-auto grid max-w-5xl gap-12 px-6 py-16 text-center md:grid-cols-3">
      {skills.map((skill, i) => (
        <Reveal key={skill.title} delay={i * 100}>
          <h3 className="mb-3 font-pixel text-2xl font-black">{skill.title}</h3>
          <p className="text-sm leading-relaxed font-light text-muted-foreground">{skill.description}.</p>
          <p className="mt-1 text-sm font-light text-muted-foreground">{skill.technologies.join(' · ')}</p>
        </Reveal>
      ))}
    </section>
  )
}
