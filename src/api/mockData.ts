import { Card } from '../types';

export const MOCK_USERS = {
  admin: {
    username: 'admin',
    password: 'admin123',
    role: 'admin' as const,
  },
  owner: {
    username: 'owner',
    password: 'owner123',
    role: 'owner' as const,
  },
};

export const MOCK_CARDS: Card[] = [
  { id: 1, title: 'Project Alpha', description: 'Main development project', status: 'In Progress' },
  { id: 2, title: 'Bug Fix #234', description: 'Critical bug in payment system', status: 'Urgent' },
  { id: 3, title: 'UI Redesign', description: 'Dashboard redesign task', status: 'Planning' },
  { id: 4, title: 'Database Migration', description: 'Migrate to PostgreSQL', status: 'Completed' },
  { id: 5, title: 'API Integration', description: 'Third-party API setup', status: 'In Progress' },
  { id: 6, title: 'Testing Suite', description: 'Implement unit tests', status: 'In Progress' },
  { id: 7, title: 'Documentation', description: 'Update technical docs', status: 'Planning' },
  { id: 8, title: 'Performance Optimization', description: 'Improve load times', status: 'In Progress' },
  { id: 9, title: 'Security Audit', description: 'Review security measures', status: 'Completed' },
  { id: 10, title: 'Mobile App', description: 'Develop mobile version', status: 'Planning' },
];

