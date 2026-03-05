/**
 * Strip HTML tags and return plain text
 */
export const htmlToText = (html: string): string => {
  const div = document.createElement('div');
  div.innerHTML = html;
  return div.textContent ?? div.innerText ?? '';
};

/**
 * Truncate text to maxLength characters, appending ellipsis if truncated
 */
export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trimEnd() + '…';
};

/**
 * Count words in plain text
 */
export const countWords = (text: string): number => {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
};

/**
 * Estimate reading time in minutes
 */
export const estimateReadTime = (wordCount: number): string => {
  const minutes = wordCount / 200;
  if (minutes < 1) return '< 1 min read';
  return `${Math.ceil(minutes)} min read`;
};

/**
 * Get initials from a name or email
 */
export const getInitials = (name: string | null, email: string): string => {
  if (name && name.trim()) {
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  }
  return email.slice(0, 2).toUpperCase();
};

/**
 * Generate a preview excerpt from HTML content
 */
export const getExcerpt = (html: string, maxLength = 160): string => {
  const text = htmlToText(html);
  return truncateText(text, maxLength);
};
