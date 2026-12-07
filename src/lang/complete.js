// L007-complete: Complete rules: `p := v`, `p = v`, `p if {…}`, `p := v if …`, ground multi-key heads, several
// definitions, the conflict error. Its row is in DESIGN.md "Leaves". The seed's stub: everything it registers throws
// this leaf's not-implemented RegoError; the leaf's pull request replaces it whole.

import { notImplemented } from '../core/errors.js';
import { defineRule } from '../core/registry.js';

const LEAF = 'L007-complete';
const stub = () => notImplemented(LEAF);

defineRule('complete', stub);
