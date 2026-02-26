import DOMPurify from 'dompurify';

export const sanitizeText = (text: string) => DOMPurify.sanitize(text, { ALLOWED_TAGS: [] });
