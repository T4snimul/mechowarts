/**
 * Where the picture of a question is in the storage. A drawing is an SVG that
 * is gzipped, a photo is a WebP: the row in `question_figures` says which.
 */
export const figureKey = (hash: string) => `questions/${hash}`;
