import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface ProjectState {
  projects: Project[];
  updateProject: (id: string, updates: Partial<Project>) => void;
  createProject: (project: Omit<Project, 'id'>) => void;
  deleteProject: (id: string) => void;
}

export type ProjectStatus = 'In progress' | 'Planning' | 'Completed' | 'On hold';

export const projectStatuses: ProjectStatus[] = ['Planning', 'In progress', 'Completed', 'On hold'];

export interface Project {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
}

export const useProjectStore = create<ProjectState>()(
  persist(
    (set) => ({
      projects: [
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
      ],
      updateProject: (id, updates) => {
        set((state) => ({
          projects: state.projects.map((project) => {
            if (project.id === id) {
              return { ...project, ...updates };
            }
            return project;
          }),
        }));
      },
      createProject: (project) => {
        const newProject = {
          id: crypto.randomUUID(),
          ...project,
        };

        set((state) => ({
          projects: [...state.projects, newProject],
        }));
      },
      deleteProject: (id: string) => {
        set((state) => ({
          projects: state.projects.filter((project) => project.id !== id),
        }));
      },
    }),
    {
      name: 'flowdesk-projects',
    },
  ),
);
