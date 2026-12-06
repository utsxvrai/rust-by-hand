# rust-by-hand 🦀

Learning Rust from zero by **writing every line by hand**: no AI autocomplete, no copy-paste. Just me and the compiler.

A day-wise public log of what I read, which sources I used, the LeetCode problems I solved (my own code), the compiler errors I hit, and what I learned.

Follow along on X: [@utsxvrai](https://x.com/utsxvrai)

## Structure

```
content/days/day-NN/
  index.md        # frontmatter: read, sources, problems, errors, learnings, tweets + notes
  <id>-<name>.rs  # my solutions, exactly as I typed them
```

## Run locally

```sh
npm install
npm run dev     # http://localhost:3000
npm test        # validates every day's content
npm run build
```

Built with Next.js, Tailwind, shiki and react-tweet. Deployed on Vercel.
