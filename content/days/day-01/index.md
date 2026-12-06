---
day: 1
date: "2026-12-06"
title: "First blood: mut, types and Vec"
summary: "Zero Rust knowledge. First LeetCode problem in Rust, two compiler errors, one accepted solution."
read:
  - "Variables and mutability: let vs let mut"
  - "Data types: i32, usize, bool"
  - "Functions and returning a value without `;`"
  - "Control flow: for loops and ranges"
  - "Vec basics: new, push, indexing, len"
sources:
  - title: "The Rust Book, ch 3.1: Variables and Mutability"
    url: "https://doc.rust-lang.org/book/ch03-01-variables-and-mutability.html"
  - title: "The Rust Book, ch 3.2: Data Types"
    url: "https://doc.rust-lang.org/book/ch03-02-data-types.html"
  - title: "The Rust Book, ch 3.3: Functions"
    url: "https://doc.rust-lang.org/book/ch03-03-how-functions-work.html"
  - title: "The Rust Book, ch 3.5: Control Flow"
    url: "https://doc.rust-lang.org/book/ch03-05-control-flow.html"
  - title: "The Rust Book, ch 8.1: Vectors"
    url: "https://doc.rust-lang.org/book/ch08-01-vectors.html"
problems:
  - id: 1480
    title: "Running Sum of 1d Array"
    slug: "running-sum-of-1d-array"
    difficulty: easy
    solutions:
      - file: "1480-running-sum.rs"
        label: "accepted"
errors:
  - code: "E0747"
    kind: error
    message: "constant provided when a type was expected"
    file: "1480-running-sum.rs"
    line: 3
    snippet: "let mut v : Vec<132> = Vec::new();"
    caret: "132"
    note: "Typed 132 (one-three-two) instead of i32. Rust reads `Vec<132>` as a number where a type should go."
  - code: "E0384"
    kind: error
    message: "cannot assign twice to immutable variable `k`"
    file: "1480-running-sum.rs"
    line: 7
    snippet: "k += nums[i];"
    caret: "k += nums[i]"
    note: "`let k` is locked by default, like JS `const`. It needed `let mut k`."
learnings:
  - "Variables are immutable by default, you need `mut` to change them"
  - "Types are strict: Vec<i32> ≠ Vec<132> 💀"
  - "The last line without `;` is the return value"
  - "Indices and lengths are `usize`, not i32"
  - "Rust compiler errors actually teach you: read the `^^^`"
tweets:
  - label: "post"
    text: "Day 1: Writing code by hand in Rust 🦀"
  - label: "learnings"
    text: "Learnings:\n→ Variables are immutable by default, need `mut` to change\n→ Last line without `;` = return value\n→ Indices are `usize`, not i32"
---

## Why by hand?

AI writes most of the code around me now. I want to actually *know* how to write it, so every line of Rust here is typed by me. No autocomplete, no copy-paste. A tutor explains concepts and points at my mistakes, but never writes the solution.

## Notes

Rust feels like JS with a strict teacher standing behind you.

```rust
let x = 5;
x = 6;          // error: cannot assign twice to immutable variable

let mut y = 5;  // `mut` = allowed to change
y += 1;         // fine
```

Types don't mix silently. `i32 + usize` won't compile, you have to convert with `as`:

```rust
let a: i32 = 10;
let b: usize = 3;
let c = a + b as i32;
```

A function returns its last expression, as long as there's **no semicolon**:

```rust
fn add(a: i32, b: i32) -> i32 {
    a + b
}
```
