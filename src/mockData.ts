import type { Post } from './types';

export const initialPosts: Post[] = [
  {
    id: '1',
    title: 'Getting Started with React and TypeScript',
    author: 'John Doe',
    content: 'A deep dive into building React apps with TypeScript.',
    status: 'Published',
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Material-UI v5 Best Practices',
    author: 'Jane Smith',
    content: 'Tips and tricks for using Material-UI effectively.',
    status: 'Draft',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
];