// The Rego text of a value (DESIGN.md "Values"): what OPA's ast.Value String() writes, the form a template string
// interpolates a non-string value in, sprintf's %v prints and messages quote. A string is Go-quoted (strconv.Quote),
// a number is its text, an array `[1, "a"]`, an object `{"a": 1}`, a set `{1, 2}` and the empty set `set()`, elements
// and keys in compare() order and separated by ", ".

import { InternalError } from './errors.js';
import { RegoNumber } from './number.js';
import { RegoObject, RegoSet } from './value.js';

const SHORT_ESCAPES = { 7: '\\a', 8: '\\b', 9: '\\t', 10: '\\n', 11: '\\v', 12: '\\f', 13: '\\r', 34: '\\"', 92: '\\\\' };
const PRINTABLE = /^[\p{L}\p{M}\p{N}\p{P}\p{S}]$/u;

const hex = (n, width) => n.toString(16).padStart(width, '0');

function quoteRune(ch) {
  const cp = ch.codePointAt(0);
  if (SHORT_ESCAPES[cp] !== undefined) return SHORT_ESCAPES[cp];
  if (cp === 0x20 || (cp > 0x20 && cp < 0x7f)) return ch;
  if (cp < 0x80) return `\\x${hex(cp, 2)}`;
  if (cp >= 0xd800 && cp <= 0xdfff) return '\ufffd';
  if (PRINTABLE.test(ch)) return ch;
  return cp > 0xffff ? `\\U${hex(cp, 8)}` : `\\u${hex(cp, 4)}`;
}

/**
 * `s` in double quotes as Go's strconv.Quote writes it: \a \b \t \n \v \f \r \" \\, other ASCII controls as \xNN,
 * a printable character (a letter, mark, number, punctuation or symbol, or the ASCII space) as itself, any other as
 * \uNNNN or \UNNNNNNNN. A lone surrogate (which no value read by core/json.js holds) is written as U+FFFD.
 */
export function quote(s) {
  let out = '"';
  for (const ch of s) out += quoteRune(ch);
  return `${out}"`;
}

/** The Rego text of `v`. */
export function textOf(v) {
  if (v === null) return 'null';
  if (v === true || v === false) return String(v);
  if (typeof v === 'string') return quote(v);
  if (v instanceof RegoNumber) return v.text;
  if (Array.isArray(v)) return `[${v.map(textOf).join(', ')}]`;
  if (v instanceof RegoObject) return `{${v.entries().map(([k, x]) => `${textOf(k)}: ${textOf(x)}`).join(', ')}}`;
  if (v instanceof RegoSet) return v.size === 0 ? 'set()' : `{${v.values().map(textOf).join(', ')}}`;
  throw new InternalError(`not a Rego value: ${String(v)}`);
}
