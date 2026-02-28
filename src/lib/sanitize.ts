/**
 * HTML Sanitization Utility
 * 
 * SECURITY: All user-generated or external HTML content MUST be sanitized
 * before rendering with dangerouslySetInnerHTML to prevent XSS attacks.
 * 
 * This utility uses DOMPurify for client-side sanitization.
 * For server-side rendering, consider using isomorphic-dompurify.
 */

import DOMPurify from 'isomorphic-dompurify';

/**
 * Decodes HTML entities
 * @param html - HTML string with encoded entities
 * @returns Decoded HTML string
 */
function decodeHtmlEntities(html: string): string {
  if (typeof window === 'undefined') {
    // Server-side: use a simple regex-based decoder
    return html
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&#x27;/g, "'");
  }
  // Client-side: use textarea element for decoding
  const textarea = document.createElement('textarea');
  textarea.innerHTML = html;
  return textarea.value;
}

/**
 * Sanitizes HTML content to prevent XSS attacks
 * @param dirty - The potentially unsafe HTML string
 * @returns Sanitized HTML string safe for rendering
 */
export function sanitizeHtml(dirty: string): string {
  if (!dirty || typeof dirty !== 'string') {
    return '';
  }

  // Decode HTML entities first (in case content is double-encoded)
  let decoded = decodeHtmlEntities(dirty);
  
  // Convert \n and \r\n to <br> tags
  decoded = decoded.replace(/\r\n/g, '<br>').replace(/\n/g, '<br>');

  // Configure DOMPurify to allow common HTML elements used in rich text editors
  const config = {
    ALLOWED_TAGS: [
      'p', 'br', 'strong', 'b', 'em', 'i', 'u', 's', 'del', 'ins',
      'mark', 'sub', 'sup', 'hr', 'code', 'pre', 'blockquote',
      'font', 'span',
      'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div',
      'ul', 'ol', 'li',
      'a', 'img',
      'table', 'thead', 'tbody', 'tr', 'th', 'td'
    ],
    ALLOWED_ATTR: [
      'href', 'target', 'rel',
      'src', 'alt', 'title', 'width', 'height', 'align', 'colspan', 'rowspan',
      'style', 'class',
      'color', 'size', 'face'
    ],
    ALLOWED_URI_REGEXP: /^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i,
    ALLOW_DATA_ATTR: false,
    ALLOW_UNKNOWN_PROTOCOLS: false,
    SAFE_FOR_TEMPLATES: true,
  };

  return DOMPurify.sanitize(decoded, config);
}

/**
 * Sanitizes HTML content with stricter rules (for untrusted sources)
 * @param dirty - The potentially unsafe HTML string
 * @returns Sanitized HTML string with minimal allowed tags
 */
export function sanitizeHtmlStrict(dirty: string): string {
  if (!dirty || typeof dirty !== 'string') {
    return '';
  }

  const config = {
    ALLOWED_TAGS: ['p', 'br', 'strong', 'em', 'u', 'a', 'ul', 'ol', 'li'],
    ALLOWED_ATTR: ['href', 'target', 'rel'],
    ALLOW_DATA_ATTR: false,
    ALLOW_UNKNOWN_PROTOCOLS: false,
  };

  return DOMPurify.sanitize(dirty, config);
}

/**
 * Strips all HTML tags and returns plain text
 * @param html - HTML string
 * @returns Plain text without HTML tags
 */
export function stripHtml(html: string): string {
  if (!html || typeof html !== 'string') {
    return '';
  }
  
  return DOMPurify.sanitize(html, { ALLOWED_TAGS: [] });
}

