// L002-lexer: The lexer: every token of Rego v1, strings and raw strings with their escapes, numbers, comments kept
// aside, the newline flag. Its row is in DESIGN.md "Leaves". The seed's stub: what it exports throws this leaf's
// not-implemented RegoError; the leaf's pull request replaces it whole.

import { notImplemented } from '../core/errors.js';

const LEAF = 'L002-lexer';

// tokenize(text): the tokens of `text`, ending with one `eof` token, and its comments: {tokens, comments}; a text OPA
// cannot scan is a rego_parse_error.
export function tokenize() {
  return notImplemented(LEAF);
}
