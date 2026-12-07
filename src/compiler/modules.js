// L004-modules: Modules into a program: packages, the rule tree, rule names resolved to their refs, calls resolved to
// builtins and functions, the module-level compile errors. Its row is in DESIGN.md "Leaves". The seed's stub:
// everything it registers and exports throws this leaf's not-implemented RegoError; the leaf's pull request replaces
// it whole.

import { notImplemented } from '../core/errors.js';
import { defineStage } from '../core/registry.js';

const LEAF = 'L004-modules';
const stub = () => notImplemented(LEAF);

defineStage('modules', stub);

// treeNodeAt(tree, path): the rule tree node at `path` (an array of key values), or undefined.
export function treeNodeAt() {
  return notImplemented(LEAF);
}
