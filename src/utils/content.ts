export interface ReadingStats {
  words: number;
  minutes: number;
  label: string;
}

/**
 * Compute CJK-aware word count and estimated reading time from raw Markdown.
 */
export function getReadingStats(raw: string): ReadingStats {
  const withoutFrontmatter = raw.replace(/^---[\s\S]*?---/, '');
  const withoutCodeBlocks = withoutFrontmatter.replace(/```[\s\S]*?```/g, ' ');
  const cleaned = withoutCodeBlocks
    .replace(/`[^`]*`/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*_~\-|]/g, ' ');

  const cjkMatches = cleaned.match(/[\u4e00-\u9fff\u3400-\u4dbf\uf900-\ufaff]/g) ?? [];
  const latinText = cleaned.replace(/[\u4e00-\u9fff\u3400-\u4dbf\uf900-\ufaff]/g, ' ');
  const latinWords = latinText
    .trim()
    .split(/\s+/)
    .filter((token) => /[a-zA-Z0-9]/.test(token));

  const words = cjkMatches.length + latinWords.length;
  // ~350 Chinese characters per minute, ~200 English words per minute
  const minutes = Math.max(1, Math.ceil(cjkMatches.length / 350 + latinWords.length / 200));

  return {
    words,
    minutes,
    label: `约 ${minutes} 分钟 · ${words.toLocaleString('zh-CN')} 字`,
  };
}

/**
 * Extract a plain-text excerpt from raw Markdown for search index and previews.
 */
export function getPlainExcerpt(raw: string, maxLength = 160): string {
  const text = raw
    .replace(/^---[\s\S]*?---/, '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/[>*_~]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength).trim()}…`;
}

const DISPLAY_TIMEZONE = 'Asia/Shanghai';

function getDateParts(date: Date) {
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: DISPLAY_TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  const parts = Object.fromEntries(formatter.formatToParts(date).map((p) => [p.type, p.value]));
  return {
    year: parts.year,
    month: parts.month,
    day: parts.day,
    hour: parts.hour === '24' ? '00' : parts.hour,
    minute: parts.minute,
  };
}

export function formatDate(date: Date): string {
  const { year, month, day } = getDateParts(date);
  return `${year}-${month}-${day}`;
}

export function formatMonthDay(date: Date): string {
  const { month, day } = getDateParts(date);
  return `${month}.${day}`;
}

export function formatYearMonth(date: Date): string {
  const { year, month } = getDateParts(date);
  return `${year} 年 ${month} 月`;
}

export function formatYearMonthKey(date: Date): string {
  const { year, month } = getDateParts(date);
  return `${year}-${month}`;
}

export function formatDateCN(date: Date): string {
  const { month, day } = getDateParts(date);
  return `${month}月${day}日`;
}

export function formatTimeHM(date: Date): string {
  const { hour, minute } = getDateParts(date);
  return `${hour}:${minute}`;
}

export function hasExplicitTime(date: Date): boolean {
  return !(date.getUTCHours() === 0 && date.getUTCMinutes() === 0 && date.getUTCSeconds() === 0);
}

/**
 * Build a safe URL href for a tag route while keeping raw tag text in params.
 */
export function getTagHref(tag: string): string {
  return `/tags/${encodeURIComponent(tag)}/`;
}
