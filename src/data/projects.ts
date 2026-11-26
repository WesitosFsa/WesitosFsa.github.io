import type { Lang } from '../i18n/translations'

export type ProjectCategory = 'web' | 'mobile' | 'games'

export interface Project {
  title: string
  description: Record<Lang, string>
  imageUrl: string
  githubUrl?: string
  pageUrl?: string
  category: ProjectCategory
  tags: string[]
}

export const projects: Project[] = [
  {
    title: 'Cochasquí AR App',
    description: {
      en: 'Augmented Reality mobile application built with Flutter for the Cochasquí Archaeological Park, integrating interactive maps, SQLite, and Supabase for offline/online sync.',
      es: 'Aplicación móvil de realidad aumentada desarrollada con Flutter para el Parque Arqueológico Cochasquí, integrando mapas interactivos, SQLite y Supabase para sincronización offline/online.',
    },
    imageUrl: '/cochasqui.png',
    githubUrl: 'https://github.com/WesitosFsa/Cochasqui-APP',
    category: 'mobile',
    tags: ['Flutter', 'AR', 'SQLite', 'Supabase'],
  },
  {
    title: 'When the Rooster Crows',
    description: {
      en: '3D game prototype developed in Godot (GDScript) for Game Jam Plus 10th Edition; selected for the Incubation Stage focused on debugging and performance optimization.',
      es: 'Prototipo de videojuego 3D desarrollado en Godot (GDScript) para Game Jam Plus 10.ª edición; seleccionado para la fase de incubación enfocada en depuración y rendimiento.',
    },
    imageUrl: '/gamejam.png',
    githubUrl: 'https://github.com/WesitosFsa/GameJamPlus',
    category: 'games',
    tags: ['Godot', 'GDScript', 'Game Jam'],
  },
  {
    title: 'Frontend Quito Tech',
    description: {
      en: 'Modern, responsive e-commerce frontend for a gaming hardware store, built with React for smooth product browsing and cart management.',
      es: 'Frontend moderno y responsivo para una tienda de productos gamer, desarrollado con React para la exploración y compra de artículos.',
    },
    imageUrl: '/frontend-QT.png',
    githubUrl: 'https://github.com/WesitosFsa/Frontend-Quito-Tech',
    category: 'web',
    tags: ['React', 'TypeScript', 'Tailwind'],
  },
  {
    title: 'Project Management System',
    description: {
      en: 'Full-featured project management web app built in React to streamline task planning, tracking, and team collaboration.',
      es: 'Sistema de gestión de proyectos desarrollado en React, diseñado para optimizar la planificación, seguimiento y colaboración en equipos de trabajo.',
    },
    imageUrl: '/gestion-proyectos.png',
    githubUrl: 'https://github.com/WesitosFsa/Sistema-de-gestion-de-proyectos---React',
    category: 'web',
    tags: ['React', 'REST API', 'Agile'],
  },
  {
    title: 'Cinepoli (Java)',
    description: {
      en: 'Cinema management platform built in Java with user registration, admin login, and cloud SQL database integration to manage movie listings.',
      es: 'Plataforma de gestión de cine hecha en Java con registro de usuarios, inicio de sesión de administradores y base de datos SQL en la nube para administrar películas.',
    },
    imageUrl: '/cinepoli.png',
    githubUrl: 'https://github.com/WesitosFsa/CinePoli',
    category: 'web',
    tags: ['Java', 'SQL', 'Desktop/Web'],
  },
  {
    title: 'CardWars',
    description: {
      en: 'Card battle web game inspired by Club Penguin Card-Jitsu, recreated with Next.js and a modern interactive UI.',
      es: 'Juego de cartas basado en el clásico de Club Penguin, desarrollado con Next.js recreando la experiencia original con un enfoque moderno.',
    },
    imageUrl: '/cardwars.png',
    githubUrl: 'https://github.com/WesitosFsa/CardWars',
    category: 'games',
    tags: ['Next.js', 'TypeScript', 'Game'],
  },
  {
    title: 'Star Rogue',
    description: {
      en: 'Spaceship roguelike shooter built in Pygame featuring dynamic combat encounters and procedural level generation.',
      es: 'Juego de naves espaciales tipo roguelike desarrollado en Pygame, con combates dinámicos y generación procedural de niveles.',
    },
    imageUrl: '/starrogue.png',
    githubUrl: 'https://github.com/TeamKhaos/Proyecto_0',
    category: 'games',
    tags: ['Python', 'Pygame', 'Procedural'],
  },
  {
    title: 'Five Nights at EPN',
    description: {
      en: 'Parody survival horror game inspired by FNAF, built with Java and LibGDX with campus-themed humor.',
      es: 'Parodia de Five Nights at Freddy’s creada con Java y LibGDX, adaptada al ambiente universitario con humor y suspenso.',
    },
    imageUrl: '/fnaf.png',
    githubUrl: 'https://github.com/WesitosFsa/Five-Nights-at-EPN',
    category: 'games',
    tags: ['Java', 'LibGDX', 'Game'],
  },
]

export const educationProject = {
  imageUrl: '/epn.png',
  pageUrl: 'https://www.epn.edu.ec/',
}
