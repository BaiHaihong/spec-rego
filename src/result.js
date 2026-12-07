// L006-result: The result set: rows of expressions and bindings, values as JSON, the canonical text, rows sorted. Its
// row is in DESIGN.md "Leaves". The seed's stub: what it exports throws this leaf's not-implemented RegoError; the
// leaf's pull request replaces it whole.

import { notImplemented } from './core/errors.js';

const LEAF = 'L006-result';

// resultSet(rows): the canonical JSON text of the result set of `rows`, each {expressions: [{text, value}],
// bindings}.
export function resultSet() {
  return notImplemented(LEAF);
}

// jsonOf(value): the canonical JSON text of the Rego value `value`.
export function jsonOf() {
  return notImplemented(LEAF);
}
