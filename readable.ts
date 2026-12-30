// Swap the case of ASCII letters read from standard input.
//
// Spec:
// - Read the entire stdin as UTF-8 text.
// - For each ASCII letter (A-Z, a-z), flip its case.
// - Leave every other character unchanged (digits, punctuation,
//   whitespace, and non-ASCII characters).
// - Print the result followed by a single trailing newline.
// - Empty input produces empty output (no newline).
//
// This is the readable counterpart of the golfed entrypoint in
// main.ts; it intentionally favours clarity over brevity.
// Requires Node 22 (runs TypeScript-flavoured files directly, and
// this file uses only plain JavaScript syntax valid in .ts).

const fs = require("node:fs");

/**
 * Return `text` with the case of every ASCII letter flipped.
 *
 * The character class is deliberately limited to A-Z/a-z, so digits,
 * punctuation, whitespace, and non-ASCII letters (e.g. "é") pass
 * through untouched. Within a match, lowercase letters are exactly
 * those in the "a"-"z" range; everything else matched is uppercase.
 */
function swapAsciiCase(text) {
  return text.replace(/[A-Za-z]/g, (ch) =>
    ch >= "a" && ch <= "z" ? ch.toUpperCase() : ch.toLowerCase(),
  );
}

// Read all of stdin synchronously (file descriptor 0).
const input = fs.readFileSync(0, "utf8");

// Nothing in, nothing out: do not emit a stray newline.
// Note this checks the raw input, so input consisting only of
// newlines is non-empty and yields a single "\n" below, matching
// main.ts, rather than being treated as empty.
if (input.length > 0) {
  // Normalise the ending: strip any trailing newlines already in
  // the input, then add exactly one back. Interior newlines are
  // preserved as-is.
  const body = swapAsciiCase(input).replace(/\n+$/, "");
  process.stdout.write(body + "\n");
}
