// L005-eval: The evaluation core: scalars, variables, refs into input, base data and rules, calls with their output
// argument, builtin errors strict and not, plain expressions. Its row is in DESIGN.md "Leaves". The seed's stub:
// everything it registers and exports throws this leaf's not-implemented RegoError; the leaf's pull request replaces
// it whole.

import { notImplemented } from '../core/errors.js';
import { defineMatch, defineNode } from '../core/registry.js';

const LEAF = 'L005-eval';
const stub = () => notImplemented(LEAF);

defineNode('Scalar', stub);
defineNode('Var', stub);
defineNode('Ref', stub);
defineNode('Call', stub);
defineNode('Expr', stub);
defineMatch('Var', stub);

// evalArgs(terms, env): every [values, env] of the argument terms, left to right.
export function evalArgs() {
  return notImplemented(LEAF);
}

// dataAt(path, env): the value at the ground `data` path `path` (keys), rules evaluated, or undefined.
export function dataAt() {
  return notImplemented(LEAF);
}
