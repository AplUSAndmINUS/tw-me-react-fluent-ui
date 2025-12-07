/**
 * Tests for Portfolio Content Loader
 * Tests the loading, parsing, and filtering of portfolio MDX files
 */

import {
  loadAllPortfolioPieces,
  loadPortfolioPiece,
  filterPortfolioPiecesByStatus,
  filterPortfolioPiecesByCategory,
  filterPortfolioPiecesByTags,
  searchPortfolioPieces,
} from '../utils/portfolioContentLoader';
import { PortfolioPieceDTO } from '../api/types';

// Mock fetch for testing
global.fetch = jest.fn();

describe('Portfolio Content Loader', () => {
  const mockPortfolioContent = `---
title: "Test Project"
slug: "test-project"
description: "A test project description"
author: "Test Author"
authorSlug: "test-author"
category: "Web Development"
status: "Published"
publishDate: "2024-01-15T00:00:00Z"
lastModified: "2024-01-15T00:00:00Z"
tags:
  - React
  - TypeScript
featuredImage: "/test-image.jpg"
---

# Test Project

This is test content for the portfolio.`;

  const mockDraftContent = `---
title: "Draft Project"
slug: "draft-project"
description: "A draft project"
authorSlug: "test-author"
category: "Mobile Development"
status: "Draft"
publishDate: "2024-02-15T00:00:00Z"
lastModified: "2024-02-15T00:00:00Z"
tags:
  - Mobile
  - React Native
---

# Draft Project

This is draft content.`;

  beforeEach(() => {
    (fetch as jest.Mock).mockClear();
  });

  describe('loadPortfolioPiece', () => {
    it('should load and parse a single portfolio piece', async () => {
      (fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        text: async () => mockPortfolioContent,
      });

      // Use a slug that exists in PORTFOLIO_FILES
      const result = await loadPortfolioPiece('sample-project-1');

      expect(result).toBeTruthy();
      expect(result).not.toBeNull();
      expect(result!.slug).toBe('test-project');
      expect(result!.title).toBe('Test Project');
      expect(result!.description).toBe('A test project description');
      expect(result!.category).toBe('Web Development');
      expect(result!.status).toBe('Published');
      expect(result!.tagsList).toEqual(['React', 'TypeScript']);
      expect(result!.content).toContain('This is test content');
    });

    it('should return null for non-existent portfolio piece', async () => {
      const result = await loadPortfolioPiece('non-existent-slug');
      expect(result).toBeNull();
    });

    it('should handle fetch errors gracefully', async () => {
      (fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        status: 404,
      });

      const result = await loadPortfolioPiece('sample-project-1');
      expect(result).toBeNull();
    });
  });

  describe('loadAllPortfolioPieces', () => {
    it('should load multiple portfolio pieces', async () => {
      (fetch as jest.Mock)
        .mockResolvedValueOnce({
          ok: true,
          text: async () => mockPortfolioContent,
        })
        .mockResolvedValueOnce({
          ok: true,
          text: async () => mockDraftContent,
        })
        .mockResolvedValueOnce({
          ok: true,
          text: async () => mockPortfolioContent,
        });

      const results = await loadAllPortfolioPieces();

      expect(results.length).toBeGreaterThan(0);
      expect(Array.isArray(results)).toBe(true);
    });

    it('should handle partial failures gracefully', async () => {
      (fetch as jest.Mock)
        .mockResolvedValueOnce({
          ok: true,
          text: async () => mockPortfolioContent,
        })
        .mockResolvedValueOnce({
          ok: false,
          status: 404,
        })
        .mockResolvedValueOnce({
          ok: true,
          text: async () => mockDraftContent,
        });

      const results = await loadAllPortfolioPieces();

      // Should return the successfully loaded pieces
      expect(Array.isArray(results)).toBe(true);
    });
  });

  describe('filterPortfolioPiecesByStatus', () => {
    const mockPieces: PortfolioPieceDTO[] = [
      {
        id: '1',
        slug: 'published-1',
        title: 'Published 1',
        status: 'Published',
        partitionKey: 'portfolio',
        rowKey: '1',
        authorSlug: 'author',
        description: 'desc',
        content: 'content',
        category: 'cat',
        mediaReferencesJson: '[]',
        publishDate: '2024-01-01',
        lastModified: '2024-01-01',
        tagsList: [],
      },
      {
        id: '2',
        slug: 'draft-1',
        title: 'Draft 1',
        status: 'Draft',
        partitionKey: 'portfolio',
        rowKey: '2',
        authorSlug: 'author',
        description: 'desc',
        content: 'content',
        category: 'cat',
        mediaReferencesJson: '[]',
        publishDate: '2024-01-01',
        lastModified: '2024-01-01',
        tagsList: [],
      },
      {
        id: '3',
        slug: 'published-2',
        title: 'Published 2',
        status: 'Published',
        partitionKey: 'portfolio',
        rowKey: '3',
        authorSlug: 'author',
        description: 'desc',
        content: 'content',
        category: 'cat',
        mediaReferencesJson: '[]',
        publishDate: '2024-01-01',
        lastModified: '2024-01-01',
        tagsList: [],
      },
    ];

    it('should filter published pieces', () => {
      const results = filterPortfolioPiecesByStatus(mockPieces, 'Published');
      expect(results.length).toBe(2);
      expect(results.every(p => p.status === 'Published')).toBe(true);
    });

    it('should filter draft pieces', () => {
      const results = filterPortfolioPiecesByStatus(mockPieces, 'Draft');
      expect(results.length).toBe(1);
      expect(results[0].status).toBe('Draft');
    });
  });

  describe('filterPortfolioPiecesByCategory', () => {
    const mockPieces: PortfolioPieceDTO[] = [
      {
        id: '1',
        slug: 'web-1',
        title: 'Web Project',
        category: 'Web Development',
        status: 'Published',
        partitionKey: 'portfolio',
        rowKey: '1',
        authorSlug: 'author',
        description: 'desc',
        content: 'content',
        mediaReferencesJson: '[]',
        publishDate: '2024-01-01',
        lastModified: '2024-01-01',
        tagsList: [],
      },
      {
        id: '2',
        slug: 'mobile-1',
        title: 'Mobile Project',
        category: 'Mobile Development',
        status: 'Published',
        partitionKey: 'portfolio',
        rowKey: '2',
        authorSlug: 'author',
        description: 'desc',
        content: 'content',
        mediaReferencesJson: '[]',
        publishDate: '2024-01-01',
        lastModified: '2024-01-01',
        tagsList: [],
      },
    ];

    it('should filter by category', () => {
      const results = filterPortfolioPiecesByCategory(mockPieces, 'Web Development');
      expect(results.length).toBe(1);
      expect(results[0].category).toBe('Web Development');
    });

    it('should be case-insensitive', () => {
      const results = filterPortfolioPiecesByCategory(mockPieces, 'web development');
      expect(results.length).toBe(1);
    });
  });

  describe('filterPortfolioPiecesByTags', () => {
    const mockPieces: PortfolioPieceDTO[] = [
      {
        id: '1',
        slug: 'react-project',
        title: 'React Project',
        tagsList: ['React', 'TypeScript'],
        status: 'Published',
        partitionKey: 'portfolio',
        rowKey: '1',
        authorSlug: 'author',
        description: 'desc',
        content: 'content',
        category: 'cat',
        mediaReferencesJson: '[]',
        publishDate: '2024-01-01',
        lastModified: '2024-01-01',
      },
      {
        id: '2',
        slug: 'vue-project',
        title: 'Vue Project',
        tagsList: ['Vue', 'JavaScript'],
        status: 'Published',
        partitionKey: 'portfolio',
        rowKey: '2',
        authorSlug: 'author',
        description: 'desc',
        content: 'content',
        category: 'cat',
        mediaReferencesJson: '[]',
        publishDate: '2024-01-01',
        lastModified: '2024-01-01',
      },
    ];

    it('should filter by tags', () => {
      const results = filterPortfolioPiecesByTags(mockPieces, ['React']);
      expect(results.length).toBe(1);
      expect(results[0].tagsList).toContain('React');
    });

    it('should match any of the provided tags', () => {
      const results = filterPortfolioPiecesByTags(mockPieces, ['React', 'Vue']);
      expect(results.length).toBe(2);
    });
  });

  describe('searchPortfolioPieces', () => {
    const mockPieces: PortfolioPieceDTO[] = [
      {
        id: '1',
        slug: 'ecommerce',
        title: 'E-Commerce Platform',
        description: 'Online shopping solution',
        content: 'Built with React and Node.js',
        tagsList: ['React', 'E-Commerce'],
        status: 'Published',
        partitionKey: 'portfolio',
        rowKey: '1',
        authorSlug: 'author',
        category: 'cat',
        mediaReferencesJson: '[]',
        publishDate: '2024-01-01',
        lastModified: '2024-01-01',
      },
      {
        id: '2',
        slug: 'mobile-app',
        title: 'Fitness Tracker',
        description: 'Mobile health app',
        content: 'Cross-platform with React Native',
        tagsList: ['Mobile', 'Health'],
        status: 'Published',
        partitionKey: 'portfolio',
        rowKey: '2',
        authorSlug: 'author',
        category: 'cat',
        mediaReferencesJson: '[]',
        publishDate: '2024-01-01',
        lastModified: '2024-01-01',
      },
    ];

    it('should search by title', () => {
      const results = searchPortfolioPieces(mockPieces, 'E-Commerce');
      expect(results.length).toBe(1);
      expect(results[0].title).toContain('E-Commerce');
    });

    it('should search by description', () => {
      const results = searchPortfolioPieces(mockPieces, 'health');
      expect(results.length).toBe(1);
      expect(results[0].description).toContain('health');
    });

    it('should search by content', () => {
      const results = searchPortfolioPieces(mockPieces, 'React Native');
      expect(results.length).toBe(1);
      expect(results[0].content).toContain('React Native');
    });

    it('should search by tags', () => {
      const results = searchPortfolioPieces(mockPieces, 'Mobile');
      expect(results.length).toBe(1);
      expect(results[0].tagsList).toContain('Mobile');
    });

    it('should be case-insensitive', () => {
      const results = searchPortfolioPieces(mockPieces, 'react');
      expect(results.length).toBeGreaterThan(0);
    });
  });
});
