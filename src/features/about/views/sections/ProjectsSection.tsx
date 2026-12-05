import { Reveal } from '@/core/components/Reveal'
import { SectionLabel } from '@/core/components/SectionLabel'
import { ProjectCard } from '../../components/projects/ProjectCard'
import { ProjectFilters } from '../../components/projects/ProjectFilters'
import type { Project } from '../../models/ProjectsModels'
import type { useProjectsViewModel } from '../../viewmodel/ProjectsViewModel'

function ProjectGroup({ title, projects }: { title: string; projects: Project[] }) {
  if (projects.length === 0) return null
  return (
    <div className="mt-14">
      <h3 className="mb-6 text-sm text-muted-foreground">
        {title} <span className="font-pixel font-bold text-lime">({projects.length})</span>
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

export function ProjectsSection({ vm }: { vm: ReturnType<typeof useProjectsViewModel> }) {
  return (
    <section id="projetos" className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
      <SectionLabel
        index="03"
        label="Projetos"
        title="Projetos"
        description="Conheça meus projetos recentes e veja como transformo ideias em soluções reais."
      />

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

      {vm.filteredProjects.length === 0 ? (
        <div className="mt-14 rounded-2xl border border-dashed p-12 text-center">
          <p className="text-muted-foreground">Nenhum projeto encontrado.</p>
          <button type="button" onClick={vm.clearFilters} className="mt-4 rounded-full bg-lime px-5 py-2 text-sm font-medium text-lime-foreground">
            Limpar filtros
          </button>
        </div>
      ) : (
        <>
          <ProjectGroup title="Projetos autorais" projects={vm.authoredProjects} />
          <ProjectGroup title="Participações em equipe" projects={vm.groupProjects} />
        </>
      )}
    </section>
  )
}
