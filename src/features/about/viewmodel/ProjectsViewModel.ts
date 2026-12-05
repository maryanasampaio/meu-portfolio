import { useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import type { Project } from '../models/ProjectsModels'
import { ProjectsRepository } from '../repository/ProjectsRepository'

export const ALL = 'Todos'

/** Tecnologias que aparecem como filtro (evita poluir a barra com itens muito específicos) */
const FILTERABLE_TECHS = new Set([
  'Angular', 'React', 'TypeScript', 'Tailwind CSS', 'HTML', 'CSS',
  'Java', 'Spring Boot', 'PHP', 'Laravel', 'Node.js', 'NestJS', 'TypeORM',
  'REST API', 'JWT', 'MVC', 'MySQL', 'MariaDB', 'PostgreSQL', 'Docker', 'Jest',
])

function matchesSearch(project: Project, term: string) {
  if (!term) return true
  const q = term.toLowerCase()
  return (
    project.name.toLowerCase().includes(q) ||
    project.description.toLowerCase().includes(q) ||
    project.technologies.some((tech) => tech.toLowerCase().includes(q))
  )
}

export function useProjectsViewModel() {
  const { data: projects = [], isLoading } = useQuery({
    queryKey: ['projects'],
    queryFn: ProjectsRepository.getProjects,
  })

  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>(ALL)
  const [selectedTech, setSelectedTech] = useState<string>(ALL)

  const categories = useMemo(() => [ALL, ...new Set(projects.map((p) => p.category))], [projects])

  const projectsByCategory = useMemo(
    () => (selectedCategory === ALL ? projects : projects.filter((p) => p.category === selectedCategory)),
    [projects, selectedCategory],
  )

  const techFilters = useMemo(() => {
    const techs = [...new Set(projectsByCategory.flatMap((p) => p.technologies))]
      .filter((tech) => FILTERABLE_TECHS.has(tech))
      .sort((a, b) => a.localeCompare(b, 'pt-BR'))
    return [ALL, ...techs]
  }, [projectsByCategory])

  const filteredProjects = useMemo(
    () =>
      projectsByCategory.filter(
        (p) => matchesSearch(p, searchTerm.trim()) && (selectedTech === ALL || p.technologies.includes(selectedTech)),
      ),
    [projectsByCategory, searchTerm, selectedTech],
  )

  const authoredProjects = useMemo(() => filteredProjects.filter((p) => !p.isGroupParticipation), [filteredProjects])
  const groupProjects = useMemo(() => filteredProjects.filter((p) => p.isGroupParticipation), [filteredProjects])

  const hasActiveFilters = searchTerm.trim() !== '' || selectedCategory !== ALL || selectedTech !== ALL

  function selectCategory(category: string) {
    setSelectedCategory(category)
    setSelectedTech(ALL)
  }

  function clearFilters() {
    setSearchTerm('')
    setSelectedCategory(ALL)
    setSelectedTech(ALL)
  }

  return {
    isLoading,
    projects,
    totalCount: projects.length,
    searchTerm,
    setSearchTerm,
    categories,
    selectedCategory,
    selectCategory,
    techFilters,
    selectedTech,
    setSelectedTech,
    filteredProjects,
    authoredProjects,
    groupProjects,
    hasActiveFilters,
    clearFilters,
  }
}
