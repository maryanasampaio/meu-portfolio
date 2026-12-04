import { useProjectsViewModel } from '../viewmodel/ProjectsViewModel'
import type { Project } from '../models/ProjectsModels'
import { projectAnchorId } from '../utils/projectNames'
import { HeroSection } from './sections/HeroSection'
import { SkillsSection } from './sections/SkillsSection'
import { AboutSection } from './sections/AboutSection'
import { ExperienceSection } from './sections/ExperienceSection'
import { ProjectsSection } from './sections/ProjectsSection'
import { ContactSection } from './sections/ContactSection'

export function PortfolioView() {
  // compartilhado entre o carrossel do topo e a lista de projetos
  const projectsVM = useProjectsViewModel()

  // Do carrossel para o card: limpa os filtros (o projeto pode estar oculto) e rola até ele
  const showProject = (project: Project) => {
    projectsVM.clearFilters()
    requestAnimationFrame(() => document.getElementById(projectAnchorId(project))?.scrollIntoView({ block: 'start' }))
  }

  return (
    <>
      <HeroSection projects={projectsVM.projects} onSelectProject={showProject} />
      <SkillsSection />
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection vm={projectsVM} />
      <ContactSection />
    </>
  )
}
