// L015-compare: `==`, `!=`, `<`, `<=`, `>`, `>=` over OPA's total order. Its row is in DESIGN.md "Leaves". The seed's
// stub: everything it registers throws this leaf's not-implemented RegoError; the leaf's pull request replaces it
// whole.

import { notImplemented } from '../core/errors.js';
import { defineBuiltin } from '../core/registry.js';

const LEAF = 'L015-compare';
const stub = () => notImplemented(LEAF);

defineBuiltin('equal', { fn: stub });
defineBuiltin('neq', { fn: stub });
defineBuiltin('lt', { fn: stub });
defineBuiltin('lte', { fn: stub });
defineBuiltin('gt', { fn: stub });
defineBuiltin('gte', { fn: stub });
