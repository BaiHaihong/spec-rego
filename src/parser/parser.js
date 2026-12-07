// L003-parser: The parser core: modules (package, imports, every rule head form, `default`, `else` chains), bodies
// and their separators, terms and the operator precedence, refs, calls, `=` and `:=`, `with`, keywords as ref
// segments, parse errors. Its row is in DESIGN.md "Leaves". The seed's stub: what it exports throws this leaf's
// not-implemented RegoError; the leaf's pull request replaces it whole.

import { notImplemented } from '../core/errors.js';

const LEAF = 'L003-parser';

// parseModule(text, index): the Module node of the Rego source `text`, the module at `index` of `modules` (its rules
// carry it as `module`, and a located message names it module-<index>.rego); a text OPA refuses is a rego_parse_error.
export function parseModule() {
  return notImplemented(LEAF);
}

// parseQuery(text): the body (an array of literals) of the query `text`.
export function parseQuery() {
  return notImplemented(LEAF);
}
