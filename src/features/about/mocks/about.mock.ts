import profileImage from '@/assets/minha foto.png'
import type { AboutParagraph, AboutPersonalInfo, AboutSection } from '../models/AboutModels'

export const aboutPersonalInfoMock: AboutPersonalInfo = {
  name: 'Maryana Sampaio',
  profileImage,
}

export const aboutTextMock: AboutParagraph[] = [
  {
    content:
      'Sou desenvolvedora de software full stack, com mais de 3 anos de experiência construindo aplicações modernas, desde APIs RESTful até interfaces responsivas e intuitivas.',
    highlight: 'full stack',
  },
  {
    content:
      'Minha abordagem combina análise criteriosa de problemas, pensamento lógico das soluções e código limpo, sempre priorizando performance e manutenibilidade.',
  },
  {
    content:
      'Atuo de ponta a ponta no ciclo de desenvolvimento, entregando projetos que impactam positivamente os usuários e colaborando com equipes técnicas de alto nível.',
  },
]

export const aboutSectionsMock: AboutSection[] = [
  {
    title: 'Formação',
    description:
      'Engenharia de Software, com foco em arquitetura de sistemas, padrões de projeto e metodologias ágeis.',
  },
  {
    title: 'Interesses',
    description:
      'Arquitetura de software, sistemas escaláveis, desenvolvimento backend e frontend com frameworks modernos.',
  },
]
