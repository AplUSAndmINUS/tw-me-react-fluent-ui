import {
  getAuthorInfo,
  getAuthorDisplayName,
  resolveAuthorName,
  testAuthorSlugs,
} from '../authorUtils';

describe('Author Utilities', () => {
  describe('getAuthorInfo', () => {
    it('should return null for undefined slug', () => {
      expect(getAuthorInfo(undefined)).toBeNull();
    });

    it('should return author information from mapping', () => {
      const author = getAuthorInfo('jane-smith');
      expect(author).not.toBeNull();
      expect(author?.displayName).toBe('Jane Smith');
    });

    it('should format unknown author slugs correctly', () => {
      const author = getAuthorInfo('alex-johnson');
      expect(author).not.toBeNull();
      expect(author?.displayName).toBe('Alex Johnson');
    });

    it('should handle special name patterns correctly', () => {
      expect(getAuthorInfo('robert-smith-jr')?.displayName).toBe(
        'Robert Smith Jr.'
      );
      expect(getAuthorInfo('james-o-brien')?.displayName).toBe("James O'Brien");
      expect(getAuthorInfo('von-miller')?.displayName).toBe('Von Miller');
    });

    it('should handle multi-word names', () => {
      expect(getAuthorInfo('mary-jane-watson')?.displayName).toBe(
        'Mary Jane Watson'
      );
    });
  });

  describe('getAuthorDisplayName', () => {
    it('should return empty string for undefined slug', () => {
      expect(getAuthorDisplayName(undefined)).toBe('');
    });

    it('should return display name for known authors', () => {
      expect(getAuthorDisplayName('john-doe')).toBe('John Doe');
    });

    it('should format unknown author names', () => {
      expect(getAuthorDisplayName('david-johnson')).toBe('David Johnson');
    });
  });

  describe('resolveAuthorName', () => {
    it('should use displayName if available', () => {
      const post = { displayName: 'Display Author', authorSlug: 'author-slug' };
      expect(resolveAuthorName(post)).toBe('Display Author');
    });

    it('should use authorDisplayName if displayName not available', () => {
      const post = {
        authorDisplayName: 'Author Display',
        authorSlug: 'author-slug',
      };
      expect(resolveAuthorName(post)).toBe('Author Display');
    });

    it('should use author string if no other name available', () => {
      const post = { author: 'Post Author', authorSlug: 'author-slug' };
      expect(resolveAuthorName(post)).toBe('Post Author');
    });

    it('should resolve from authorSlug if no direct name property available', () => {
      const post = { authorSlug: 'jane-smith' };
      expect(resolveAuthorName(post)).toBe('Jane Smith');
    });

    it('should use default author if no info available', () => {
      const post = {};
      expect(resolveAuthorName(post)).toBe('Terence Waters');
    });
  });

  describe('testAuthorSlugs', () => {
    it('should correctly format multiple author slugs', () => {
      const results = testAuthorSlugs([
        'jane-smith',
        'unknown-author',
        'robert-smith-jr',
        'mary-anne-johnson',
        'van-johnson',
        'de-la-cruz',
      ]);

      expect(results['jane-smith']).toBe('Jane Smith');
      expect(results['unknown-author']).toBe('Unknown Author');
      expect(results['robert-smith-jr']).toBe('Robert Smith Jr.');
      expect(results['mary-anne-johnson']).toBe('Mary Anne Johnson');
      expect(results['van-johnson']).toBe('Van Johnson');
      expect(results['de-la-cruz']).toBe('de La Cruz');
    });
  });
});
