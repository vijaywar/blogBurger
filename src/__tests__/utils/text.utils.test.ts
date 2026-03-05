import { describe, it, expect } from 'vitest';
import {
  htmlToText,
  truncateText,
  countWords,
  estimateReadTime,
  getInitials,
  getExcerpt,
} from '../../utils/text.utils';

describe('htmlToText', () => {
  it('strips HTML tags', () => {
    expect(htmlToText('<p>Hello <strong>world</strong></p>')).toBe(
      'Hello world',
    );
  });

  it('handles empty string', () => {
    expect(htmlToText('')).toBe('');
  });

  it('handles nested tags', () => {
    expect(htmlToText('<div><ul><li>Item 1</li><li>Item 2</li></ul></div>')).toBe(
      'Item 1Item 2',
    );
  });
});

describe('truncateText', () => {
  it('returns text unchanged if shorter than maxLength', () => {
    expect(truncateText('Hello', 10)).toBe('Hello');
  });

  it('truncates and appends ellipsis', () => {
    const result = truncateText('Hello world this is a long text', 11);
    expect(result).toBe('Hello world…');
    expect(result.length).toBeLessThanOrEqual(12);
  });

  it('handles exact length', () => {
    expect(truncateText('Hello', 5)).toBe('Hello');
  });
});

describe('countWords', () => {
  it('counts words correctly', () => {
    expect(countWords('hello world foo')).toBe(3);
  });

  it('returns 0 for empty string', () => {
    expect(countWords('')).toBe(0);
  });

  it('returns 0 for whitespace only', () => {
    expect(countWords('   ')).toBe(0);
  });

  it('handles multiple spaces between words', () => {
    expect(countWords('hello  world')).toBe(2);
  });

  it('counts single word', () => {
    expect(countWords('hello')).toBe(1);
  });
});

describe('estimateReadTime', () => {
  it('returns < 1 min for very short content', () => {
    expect(estimateReadTime(50)).toBe('< 1 min read');
  });

  it('returns 1 min for ~200 words', () => {
    expect(estimateReadTime(200)).toBe('1 min read');
  });

  it('returns 2 min for ~400 words', () => {
    expect(estimateReadTime(400)).toBe('2 min read');
  });

  it('returns 5 min for 1000 words', () => {
    expect(estimateReadTime(1000)).toBe('5 min read');
  });
});

describe('getInitials', () => {
  it('returns initials from full name', () => {
    expect(getInitials('John Doe', 'john@test.com')).toBe('JD');
  });

  it('returns first two chars of single name', () => {
    expect(getInitials('Alice', 'alice@test.com')).toBe('AL');
  });

  it('falls back to email initials when name is null', () => {
    expect(getInitials(null, 'john@test.com')).toBe('JO');
  });

  it('falls back to email initials when name is empty', () => {
    expect(getInitials('', 'ab@test.com')).toBe('AB');
  });

  it('handles multi-word name with first and last', () => {
    expect(getInitials('Mary Jane Watson', 'mj@test.com')).toBe('MW');
  });
});

describe('getExcerpt', () => {
  it('strips HTML and truncates', () => {
    const html = '<p>' + 'a '.repeat(200) + '</p>';
    const result = getExcerpt(html, 100);
    expect(result.length).toBeLessThanOrEqual(101); // +1 for ellipsis char
  });

  it('returns full text if under limit', () => {
    expect(getExcerpt('<p>Short text</p>', 200)).toBe('Short text');
  });
});
