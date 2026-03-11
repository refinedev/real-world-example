import { ITopic } from "../interfaces";

export const mockTopics: ITopic[] = [
  {
    id: "1",
    slug: "getting-started-with-react",
    title: "React 入门指南",
    description: "从零开始学习React，掌握现代前端开发的核心概念和最佳实践。包括组件化开发、状态管理、Hooks等重要知识点。",
    coverImage: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800&h=400",
    articleCount: 8,
    createdAt: "2024-01-15T10:00:00Z",
    updatedAt: "2024-02-20T15:30:00Z",
  },
  {
    id: "2",
    slug: "typescript-best-practices",
    title: "TypeScript 最佳实践",
    description: "深入探索TypeScript的高级用法，包括类型体操、泛型编程、装饰器等，让你的代码更加类型安全。",
    coverImage: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&q=80&w=800&h=400",
    articleCount: 12,
    createdAt: "2024-01-20T09:00:00Z",
    updatedAt: "2024-02-25T14:00:00Z",
  },
  {
    id: "3",
    slug: "fullstack-development",
    title: "全栈开发之路",
    description: "从前端到后端，全面掌握现代全栈开发技术栈。涵盖React、Node.js、数据库设计等核心内容。",
    coverImage: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&q=80&w=800&h=400",
    articleCount: 15,
    createdAt: "2024-02-01T11:00:00Z",
    updatedAt: "2024-03-01T10:00:00Z",
  },
  {
    id: "4",
    slug: "css-modern-layouts",
    title: "现代CSS布局技巧",
    description: "探索Flexbox、Grid、Container Queries等现代CSS布局技术，打造响应式和优雅的用户界面。",
    coverImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800&h=400",
    articleCount: 6,
    createdAt: "2024-02-10T08:00:00Z",
    updatedAt: "2024-02-28T16:00:00Z",
  },
  {
    id: "5",
    slug: "api-design-principles",
    title: "RESTful API 设计原则",
    description: "学习如何设计清晰、一致、易用的RESTful API，包括资源命名、状态码使用、版本控制等。",
    coverImage: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=800&h=400",
    articleCount: 10,
    createdAt: "2024-02-15T12:00:00Z",
    updatedAt: "2024-03-05T11:00:00Z",
  },
  {
    id: "6",
    slug: "testing-strategies",
    title: "前端测试策略",
    description: "从单元测试到端到端测试，建立完善的前端测试体系。使用Jest、Testing Library、Cypress等工具。",
    coverImage: "https://images.unsplash.com/photo-1576444356170-66073046b1bc?auto=format&fit=crop&q=80&w=800&h=400",
    articleCount: 7,
    createdAt: "2024-02-20T14:00:00Z",
    updatedAt: "2024-03-08T09:00:00Z",
  },
];

export const getTopicArticleSlugs = (topicSlug: string): string[] => {
  const topicArticleMap: Record<string, string[]> = {
    "getting-started-with-react": ["welcome-to-react", "react-component-basics", "state-management-101", "react-hooks-deep-dive", "performance-optimization-react"],
    "typescript-best-practices": ["typescript-for-beginners", "advanced-typescript-patterns"],
    "fullstack-development": ["building-a-fullstack-app", "nodejs-backend-basics", "rest-api-best-practices"],
    "css-modern-layouts": ["mastering-flexbox", "css-grid-in-depth"],
    "api-design-principles": ["rest-api-best-practices", "api-authentication"],
    "testing-strategies": ["unit-testing-react", "e2e-testing-with-cypress"],
  };
  return topicArticleMap[topicSlug] || [];
};
