// L010-partial-object: Partial object rules: `p[k] := v if …`, `p[k] if …`, the key conflict. Its row is in DESIGN.md
// "Leaves". The seed's stub: everything it registers throws this leaf's not-implemented RegoError; the leaf's pull
// request replaces it whole.

import { notImplemented } from '../core/errors.js';
import { defineRule } from '../core/registry.js';

const LEAF = 'L010-partial-object';
const stub = () => notImplemented(LEAF);

defineRule('object', stub);
