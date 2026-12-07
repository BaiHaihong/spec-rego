// The public API (leaf L001-api, DESIGN.md "The public API"). rego({modules, data, input, query, strict}) answers
// what `opa eval --format json` answers for OPA v1.23.0: the result set as its canonical JSON text, or a thrown
// RegoError with OPA's code and message. The seed's stub: rego throws L001-api's not-implemented RegoError, and
// L001-api's pull request replaces this file whole.

import './modules.js';
import { notImplemented } from './core/errors.js';

export { RegoError } from './core/errors.js';

const LEAF = 'L001-api';

// rego({modules, data, input, query, strict}): the canonical JSON text of the result set of `query`.
export function rego() {
  return notImplemented(LEAF);
}
