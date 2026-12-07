// The evaluator's calling convention (DESIGN.md "Evaluation"), the one place it lives:
//
//   evaluate(term, env)          the values `term` takes under `env`: an iterable of [value, env] pairs, produced
//                                lazily, each env binding whatever unbound variables the term bound to give it (a ref
//                                with an unbound variable, `data.users[i]`, yields once per key). Undefined is no pair.
//   match(term, value, env)      the envs under which `term` equals the known `value`: a variable binds, a pattern
//                                destructures, anything else is evaluated and compared
//   evalLiteral(literal, env)    the envs under which a body literal holds (each `with` and `not` applied first)
//   evalBody(body, env)          the envs under which every literal holds, left to right (a conjunction)
//
// A term's or a literal's evaluator is the registry's `node` entry for its kind; an evaluator is normally a generator,
// and a consumer may stop early, so never rely on running to the end. An error OPA reports is a thrown RegoError.

import { InternalError } from './errors.js';
import { matchOf, nodeOf } from './registry.js';
import { equal } from './value.js';

function evaluatorOf(kind) {
  const run = nodeOf(kind);
  if (run === undefined) throw new InternalError(`no evaluator for ${kind}`);
  return run;
}

/** The [value, env] pairs of `term` under `env`. */
export function evaluate(term, env) {
  return evaluatorOf(term.kind)(term, env);
}

/** The envs under which `term` equals `value`. */
export function* match(term, value, env) {
  const m = matchOf(term.kind);
  if (m !== undefined) {
    yield* m(term, value, env);
    return;
  }
  for (const [v, e] of evaluate(term, env)) if (equal(v, value)) yield e;
}

/** The envs under which the body literal `literal` holds. */
export function evalLiteral(literal, env) {
  if (literal.with.length > 0) return evaluatorOf('With')(literal, env);
  if (literal.negated) return evaluatorOf('Not')(literal, env);
  return evaluatorOf(literal.kind)(literal, env);
}

/** The envs under which every literal of `body` from the `from`-th on holds. */
export function* evalBody(body, env, from = 0) {
  if (from === body.length) {
    yield env;
    return;
  }
  for (const e of evalLiteral(body[from], env)) yield* evalBody(body, e, from + 1);
}

/** The first [value, env] pair of `term` under `env`, or undefined when the term is undefined. */
export function first(term, env) {
  const it = evaluate(term, env)[Symbol.iterator]();
  const step = it.next();
  if (step.done) return undefined;
  it.return?.();
  return step.value;
}
