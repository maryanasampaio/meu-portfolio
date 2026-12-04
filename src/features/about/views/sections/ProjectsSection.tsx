import { Reveal } from '@/core/components/Reveal'
import { Section, SectionSkeleton } from '@/core/components/Section'
import { SectionHeading } from '@/core/components/SectionHeading'
import { ProjectCard } from '@/features/about/components/projects/ProjectCard'
import { ProjectFilters } from '@/features/about/components/projects/ProjectFilters'
import { EmptyState } from '@/features/about/components/projects/EmptyState'
import type { Project } from '@/features/about/models/ProjectsModels'
import { useProjectsViewModel } from '../../viewmodel/ProjectsViewModel'

function ProjectGroup({ title, projects }: { title: string; projects: Project[] }) {
  if (projects.length === 0) return null
  return (
    <div>
      <h3 className="mb-6 flex items-center gap-3 text-sm font-semibold tracking-wide text-muted-foreground uppercase">
        {title}
        <span className="rounded-full bg-muted px-2 py-0.5 font-mono text-xs normal-case">{projects.length}</span>
      </h3>
      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal key={project.name} delay={(i % 2) * 100} className="h-full">
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </div>
  )
}

export function ProjectsSection() {
  const vm = useProjectsViewModel()

  return (
    <Section id="projetos">
      <SectionHeading
        index="03"
        eyebrow="Projetos"
        title="Projetos em destaque"
        description="Trabalhos recentes que demonstram minhas habilidades técnicas."
      />
      {vm.isLoading ? (
        <SectionSkeleton />
      ) : (
        <div className="space-y-12">
          <Reveal>
            <ProjectFilters
              categories={vm.categories}
              selectedCategory={vm.selectedCategory}
              onSelectCategory={vm.selectCategory}
              techFilters={vm.techFilters}
              selectedTech={vm.selectedTech}
              onSelectTech={vm.setSelectedTech}
              searchTerm={vm.searchTerm}
              onSearchChange={vm.setSearchTerm}
            />
          </Reveal>

          {vm.filteredProjects.length === 0 ? (
            <EmptyState onClear={vm.clearFilters} />
          ) : (
            <>
              <ProjectGroup title="Projetos autorais" projects={vm.authoredProjects} />
              <ProjectGroup title="Participações em equipe" projects={vm.groupProjects} />
            </>
          )}
        </div>
      )}
    </Section>
  )
}
