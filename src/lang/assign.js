// L012-assign: `:=` in bodies and queries: local declaration, destructuring, shadowing in nested bodies. Its row is
// in DESIGN.md "Leaves". The seed's stub: everything it registers and exports throws this leaf's not-implemented
// RegoError; the leaf's pull request replaces it whole. It registers nothing: a compile stage is registered by its
// leaf's implementation, never by a stub, so the seed compiles without it (DESIGN.md "Compile stages").

import { notImplemented } from '../core/errors.js';
import { defineSpecial } from '../core/registry.js';

const LEAF = 'L012-assign';
const stub = () => notImplemented(LEAF);

defineSpecial('assign', stub);

// rewriteLocals(program): the `locals` stage: each declared local renamed apart, source names kept for messages.
export function rewriteLocals() {
  return notImplemented(LEAF);
}
