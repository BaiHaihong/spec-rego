// L009-partial-set: Multi-value rules: `p contains x if …`, the set of every body's values. Its row is in DESIGN.md
// "Leaves". The seed's stub: everything it registers throws this leaf's not-implemented RegoError; the leaf's pull
// request replaces it whole.

import { notImplemented } from '../core/errors.js';
import { defineRule } from '../core/registry.js';

const LEAF = 'L009-partial-set';
const stub = () => notImplemented(LEAF);

defineRule('set', stub);
