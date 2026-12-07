// L008-default: `default` rules and functions: the value when every definition is undefined. Its row is in DESIGN.md
// "Leaves". The seed's stub: everything it registers throws this leaf's not-implemented RegoError; the leaf's pull
// request replaces it whole.

import { notImplemented } from '../core/errors.js';
import { defineRule } from '../core/registry.js';

const LEAF = 'L008-default';
const stub = () => notImplemented(LEAF);

defineRule('default', stub);
