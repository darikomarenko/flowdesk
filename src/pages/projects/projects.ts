export const projects: Project[] = [
  {
    id: '1',
    name: 'Website Redesign',
    description: 'Обновление дизайна и структуры корпоративного сайта.',
    status: 'In progress',
  },
  {
    id: '2',
    name: 'Mobile App',
    description: 'Разработка мобильного приложения для клиентов.',
    status: 'Planning',
  },
  {
    id: '3',
    name: 'CRM Integration',
    description: 'Интеграция CRM и автоматизация обработки заявок.',
    status: 'Completed',
  },
  {
    id: '4',
    name: 'Marketing Campaign',
    description: 'Подготовка и запуск новой маркетинговой кампании.',
    status: 'On hold',
  },
];

type ProjectStatus = 'In progress' | 'Planning' | 'Completed' | 'On hold';

export interface Project {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
}
