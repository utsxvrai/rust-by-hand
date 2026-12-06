---
day: 2
date: "2026-12-06"
title: "Nested Vecs, strings and the semicolon trap"
summary: "Two more problems. Wrote each the long way first, then rewrote them the Rust way."
read:
  - "2D vectors: Vec<Vec<i32>>"
  - "Looping with `&` (borrowing) and `&i32` vs `i32`"
  - "`.max()`, `.iter().sum()` and type inference"
  - "String vs &str, `.chars()`, `push` vs `push_str`"
  - "char ('a') vs string slice (\"a\")"
sources:
  - title: "The Rust Book, ch 4.2: References and Borrowing"
    url: "https://doc.rust-lang.org/book/ch04-02-references-and-borrowing.html"
  - title: "The Rust Book, ch 8.1: Vectors"
    url: "https://doc.rust-lang.org/book/ch08-01-vectors.html"
  - title: "The Rust Book, ch 8.2: Strings"
    url: "https://doc.rust-lang.org/book/ch08-02-strings.html"
  - title: "The Rust Book, ch 13.2: Iterators"
    url: "https://doc.rust-lang.org/book/ch13-02-iterators.html"
problems:
  - id: 1672
    title: "Richest Customer Wealth"
    slug: "richest-customer-wealth"
    difficulty: easy
    solutions:
      - file: "1672-richest-customer-wealth.rs"
        label: "v1: nested loops"
      - file: "1672-richest-customer-wealth-v2.rs"
        label: "v2: iter().sum()"
  - id: 1108
    title: "Defanging an IP Address"
    slug: "defanging-an-ip-address"
    difficulty: easy
    solutions:
      - file: "1108-defanging-ip.rs"
        label: "v1: loop over chars"
errors:
  - kind: error
    message: "can't reassign to an uninitialized variable"
    file: "1672-richest-customer-wealth.rs"
    line: 9
    snippet: "let mut temp += v;"
    caret: "+="
    note: "Tried to create a variable and add to it in one go. It needs a starting value first. Also `v` was a whole row, not a number."
  - code: "E0277"
    kind: error
    message: "`usize` is not an iterator"
    file: "1672-richest-customer-wealth.rs"
    line: 10
    snippet: "for i in v.len(){"
    caret: "v.len()"
    note: "`v.len()` is just a number. A loop needs a range: `0..v.len()`."
  - code: "E0308"
    kind: error
    message: "mismatched types"
    file: "1672-richest-customer-wealth.rs"
    line: 2
    snippet: "pub fn maximum_wealth(accounts: Vec<Vec<i32>>) -> i32 {"
    caret: "{"
    note: "Promised `-> i32` but returned nothing. Forgot `ans` as the last line."
  - kind: bug
    message: "returned the original string unchanged"
    file: "1108-defanging-ip.rs"
    line: 4
    snippet: "s.replace(\".\",\"[.]\");"
    caret: "s.replace(\".\",\"[.]\")"
    note: "`replace()` doesn't modify the string, it returns a NEW one. I threw it away. Compiles fine, wrong answer. LeetCode doesn't show warnings, local `cargo` would have."
  - code: "E0308"
    kind: error
    message: "mismatched types"
    file: "1108-defanging-ip.rs"
    line: 4
    snippet: "s.replace(\".\",\"[.]\");"
    caret: ";"
    note: "The trailing `;` turned the String into `()`. Same semicolon mistake twice in one day."
learnings:
  - "`for i in v.len()` doesn't work, a number isn't an iterator. Need `0..v.len()`"
  - "`.iter().sum()` turned 4 lines into 1"
  - "'a' ≠ \"a\" in Rust: char vs &str"
  - "`.replace()` returns a NEW String; my code silently returned the original 💀"
  - "The compiler guessed my types from how I used them (type inference)"
tweets: []
---

## Notes

`for x in &v` gives `&i32` (a reference), not `i32`. When the compiler says `expected i32, found &i32`, a `*` dereferences it.

```rust
let v = vec![10, 20];
for x in &v {
    let y: i32 = *x;
}
```

Strings come in two flavours:

| Type | What it is |
|---|---|
| `String` | owned, growable, mutable |
| `&str` | borrowed, read-only view |

```rust
let mut s = String::new();
s.push('a');        // char, single quotes
s.push_str("bcd");  // &str, double quotes
```

No `word[0]` on strings in Rust (UTF-8). Use `.chars()`.

Use `return` only for early exits. On the last line just write the value.
