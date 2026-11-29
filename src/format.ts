import type { Mode } from './types.js';

export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function formatPlain(mode: Mode, items: readonly string[]): string {
  return mode === 'paragraphs' ? items.join('\n\n') : items.join(' ');
}

export function formatHtml(mode: Mode, items: readonly string[]): string {
  if (mode === 'paragraphs') {
    return items.map((item) => `<p>${escapeHtml(item)}</p>`).join('\n');
  }
  return `<p>${escapeHtml(items.join(' '))}</p>`;
}

export function formatJson(items: readonly string[]): string {
  return JSON.stringify(items, null, 2);
}
