# Mixed Messages | Message Generator

A JavaScript CLI program that generates a new, randomized absurd motivational message every time you run it. Built as part of the [Codecademy](https://www.codecademy.com/) Full-Stack Engineer career path.

> **Status:** Project structure ready — application code coming in Phase 1 & 2.

## What This Is

A command-line message generator written in vanilla JavaScript. Each run picks random words from multiple data arrays and assembles them into a unique, nonsensical motivational quote — like a fortune cookie written by a sleep-deprived developer.

No browser, no UI, no external libraries. Just Node.js, arrays, functions, and `Math.random()`.

## GitHub Repository

View source code: [https://github.com/dmoehser/mixed-messages](https://github.com/dmoehser/mixed-messages)

## Features

- **Randomized output** — every `node` invocation produces a different message
- **Multi-part messages** — built from at least four independent word arrays (openers, actions, modifiers, closings)
- **CLI-first** — runs entirely in the terminal
- **Zero dependencies** — no npm packages required; uses only Node.js built-ins
- **Simple architecture** — separated data files and a single entry point

## Example Output

```
$ node src/message.js

🎲 Your message for today:

Dear developer, it is time to drink coffee
like a ninja — and never forget the semicolons!
```

## Technologies Used

- **JavaScript (ES6+)** — arrays, functions, template literals, `Math.random()`
- **Node.js** — runtime for CLI execution
- **Git / GitHub** — version control and remote repository

## Project Structure

```
mixed-messages/
├── .gitignore
├── README.md
├── package.json
└── src/
    ├── data/              # Word arrays (one file per category)
    │   ├── openers.js
    │   ├── actions.js
    │   ├── modifiers.js
    │   └── closings.js
    └── message.js         # Entry point — generator logic
```

## What I Learned

- **JavaScript fundamentals** — working with arrays, functions, and random selection
- **Program structure** — separating data from logic for readability and maintainability
- **CLI development** — building and running programs from the command line with Node.js
- **Git workflow** — local development, commits, and pushing to GitHub
- **Scope discipline** — shipping a focused MVP without unnecessary features or libraries

## Why I Built This

This project is part of my Codecademy learning path. I wanted to practice core JavaScript syntax — arrays, functions, randomization, and string composition — in a small, fun program that still meets real project requirements: version control, local development, and command-line execution.

The absurd motivational theme keeps it entertaining while forcing a clean design: at least three independent data sources combined into one coherent (or hilariously incoherent) output.

## Development Setup

If you want to run this locally or contribute:

### What You Need

- **Node.js** 18 or higher — [nodejs.org](https://nodejs.org/)
- **Git** — [git-scm.com](https://git-scm.com/)
- No npm packages to install

Check your versions:

```bash
node --version
git --version
```

### Getting It Running

```bash
# Clone the repository
git clone https://github.com/dmoehser/mixed-messages.git
cd mixed-messages

# No npm install needed — zero external dependencies

# Run the generator
node src/message.js

# Or use the npm script
npm start
```

Run the command multiple times — you should see a different message each time.

### Working with the Code

**Data arrays** live in `src/data/`. Each file exports one category of phrases. Add more entries to any array to increase variety.

**Generator logic** lives in `src/message.js`:
- `getRandomElement(array)` — picks a random item from an array
- `generateMessage()` — combines all parts into one string
- Main block — calls `generateMessage()` and prints to the console

## Project Requirements (Codecademy)

- [x] Build a message generator in JavaScript
- [x] Use Git for version control
- [x] Run from the command line
- [x] Develop locally
- [ ] Output composed of at least three different random data pieces *(implementation pending)*

## Contributing

Feel free to open issues or submit pull requests if you find bugs or have suggestions.

## License

MIT License — use it however you want.

---

Created with ❤️ by [danielmoehser.dev](https://danielmoehser.dev)
