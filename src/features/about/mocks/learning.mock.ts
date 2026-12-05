import type { Certification, StudyTopic } from '@/features/about/models/LearningModels'

// Ordenado da mais recente para a mais antiga
export const certificationsMock: Certification[] = [
  {
    title: 'User Experience',
    issuer: 'Descomplica Faculdade Digital',
  },
  {
    title: 'HTML e CSS: ambientes de desenvolvimento, estrutura de arquivos e tags',
    issuer: 'Alura',
    issuedAt: 'Set 2024',
    credentialId: 'a9853e5e-dc47-41b4-91cc-ef512e141c6d',
  },
  {
    title: 'Lidando com Exceptions e Null Safety',
    issuer: 'Alura',
    issuedAt: 'Abr 2024',
    credentialId: 'abf27d34-9f40-4807-bc16-b0aba8240419',
  },
  {
    title: 'Entendendo assincronismo',
    issuer: 'Alura',
    issuedAt: 'Abr 2024',
    credentialId: '91a5702e-0d6f-44c2-87ed-3cf326ea5c5a',
  },
  {
    title: 'Entendendo a Orientação a Objetos',
    issuer: 'Alura',
    issuedAt: 'Mar 2024',
    credentialId: 'e08606a6-5bde-4a98-91ee-36601f86aed0',
  },
  {
    title: 'Criando e manipulando variáveis e listas',
    issuer: 'Alura',
    issuedAt: 'Mar 2024',
    credentialId: '8f5354b9-db1d-4d78-9a56-6968b536fb05',
  },
]

export const studyingMock: StudyTopic[] = [
  {
    title: 'Deploy manual',
    description: 'Levar uma aplicação do código até a produção: build, servidor, variáveis de ambiente e publicação.',
  },
  {
    title: 'CI/CD',
    description: 'Pipelines de deploy automático, com build e testes rodando a cada alteração.',
  },
  {
    title: 'Arquitetura hexagonal',
    description: 'Regras de negócio isoladas da infraestrutura por meio de portas e adaptadores.',
  },
  {
    title: 'Testes unitários',
    description: 'Cobertura das regras de negócio para entregar com mais segurança.',
  },
  {
    title: 'Microsserviços',
    description: 'Sistemas divididos em serviços independentes e a comunicação entre eles.',
  },
]
