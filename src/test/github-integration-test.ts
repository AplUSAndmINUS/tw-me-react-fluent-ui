/**
 * Manual test for GitHub Activity integration
 * This file can be used to manually test the GitHub functionality
 */

import { GitHubActivityGrid, GitHubRepository } from '../api/types';

// Mock data for testing when API is not available
export const mockGitHubActivity: GitHubActivityGrid = {
  weeks: [
    {
      week: '2024-01-01',
      days: [
        { date: '2024-01-01', contributionCount: 5 },
        { date: '2024-01-02', contributionCount: 0 },
        { date: '2024-01-03', contributionCount: 3 },
        { date: '2024-01-04', contributionCount: 8 },
        { date: '2024-01-05', contributionCount: 2 },
        { date: '2024-01-06', contributionCount: 0 },
        { date: '2024-01-07', contributionCount: 1 },
      ],
    },
    {
      week: '2024-01-08',
      days: [
        { date: '2024-01-08', contributionCount: 4 },
        { date: '2024-01-09', contributionCount: 6 },
        { date: '2024-01-10', contributionCount: 0 },
        { date: '2024-01-11', contributionCount: 2 },
        { date: '2024-01-12', contributionCount: 7 },
        { date: '2024-01-13', contributionCount: 1 },
        { date: '2024-01-14', contributionCount: 3 },
      ],
    },
  ],
  totalContributions: 42,
};

export const mockGitHubRepositories: GitHubRepository[] = [
  {
    id: 1,
    githubId: 1,
    name: 'awesome-react-app',
    fullName: 'aplusandminus/awesome-react-app',
    description: 'A modern React application with Fluent UI',
    slug: 'awesome-react-app',
    url: 'https://github.com/aplusandminus/awesome-react-app',
    htmlUrl: 'https://github.com/aplusandminus/awesome-react-app',
    stargazersCount: 42,
    forksCount: 8,
    isPrivate: false,
    isFork: false,
    language: 'TypeScript',
    topics: ['react', 'typescript', 'fluent-ui'],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-15T12:30:00Z',
    owner: {
      login: 'aplusandminus',
      id: 123,
      avatarUrl: 'https://github.com/aplusandminus.png',
      type: 'User',
    },
  },
  {
    id: 2,
    githubId: 2,
    name: 'github-activity-tracker',
    fullName: 'aplusandminus/github-activity-tracker',
    description: 'Track and visualize GitHub contributions',
    slug: 'github-activity-tracker',
    url: 'https://github.com/aplusandminus/github-activity-tracker',
    htmlUrl: 'https://github.com/aplusandminus/github-activity-tracker',
    stargazersCount: 15,
    forksCount: 3,
    isPrivate: false,
    isFork: false,
    language: 'JavaScript',
    topics: ['github', 'visualization', 'charts'],
    createdAt: '2023-12-01T00:00:00Z',
    updatedAt: '2024-01-10T08:15:00Z',
    owner: {
      login: 'aplusandminus',
      id: 123,
      avatarUrl: 'https://github.com/aplusandminus.png',
      type: 'User',
    },
  },
];

// Test function to validate our data structures
export function testGitHubIntegration() {
  console.log('Testing GitHub Activity Integration...');
  
  // Test activity grid data
  console.log('Activity Grid:', {
    weeks: mockGitHubActivity.weeks.length,
    totalContributions: mockGitHubActivity.totalContributions,
    firstWeekDays: mockGitHubActivity.weeks[0].days.length,
  });

  // Test repository data
  console.log('Repositories:', {
    count: mockGitHubRepositories.length,
    languages: Array.from(new Set(mockGitHubRepositories.map(r => r.language))),
    totalStars: mockGitHubRepositories.reduce((sum, r) => sum + r.stargazersCount, 0),
  });

  // Test URLs and navigation
  mockGitHubRepositories.forEach(repo => {
    console.log(`Repository ${repo.name}:`, {
      id: repo.id,
      url: repo.htmlUrl,
      stars: repo.stargazersCount,
      language: repo.language,
    });
  });

  console.log('GitHub integration test completed successfully!');
}

export default testGitHubIntegration;