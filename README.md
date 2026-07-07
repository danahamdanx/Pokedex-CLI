# 🧭 Pokedex CLI

A command-line Pokédex built with **TypeScript** and **Node.js** using the **PokeAPI**.

This project started as the Boot.dev Pokedex project and was extended with additional gameplay features such as a persistent save system, Pokémon party management, and a leveling system.

---

## ✨ Features

* Interactive REPL (Read-Eval-Print Loop)
* Fetch data from the PokeAPI
* In-memory caching for API requests
* Explore Pokémon locations
* Catch Pokémon
* Inspect caught Pokémon
* Personal Pokédex
* Party system (up to 6 Pokémon)
* Add, remove, and swap party members
* Persistent save/load system
* Pokémon training
* Level and experience system
* Unit tests with Vitest

---

## 🛠️ Tech Stack

* TypeScript
* Node.js
* Vitest
* PokeAPI

---

## 📂 Project Structure



```text

src/

├── api/

│   └── pokeapi.ts

├── cache/

│   └── pokecache.ts

├── commands/

│   ├── command_battle.ts

│   ├── command_catch.ts

│   ├── command_exit.ts

│   ├── command_explore.ts

│   ├── command_heal.ts

│   ├── command_help.ts

│   ├── command_inspect.ts

│   ├── command_map.ts

│   ├── command_mapb.ts

│   ├── command_pokedex.ts

│   ├── command_train.ts

│   └── party/

│       ├── command_party.ts

│       ├── command_party_add.ts

│       ├── command_party_inspect.ts

│       ├── command_party_remove.ts

│       └── command_party_swap.ts

├── repl/

│   └── repl.ts

├── storage/

│   └── game_storage.ts

├── tests/

│   ├── game_storage.test.ts

│   ├── pokecache.test.ts

│   └── repl.test.ts

├── types/

│   ├── pokemon.ts

│   └── state.ts

└── main.ts

```

---

## 🚀 Installation

Clone the repository:

```bash
git clone https://github.com/danahamdanx/Pokedex-CLI.git
cd pokedex
```

Install dependencies:

```bash
npm install
```

Compile the project:

```bash
npm run build
```

Run the application:

```bash
npm run dev
```

Run the tests:

```bash
npm test
```
Run the application:

```bash
npm run dev
```

Run the tests:

```bash
npm test
```

---

## 📖 Available Commands

| Command                      | Description                         |
| ---------------------------- | ----------------------------------- |
| `help`                       | Display all commands                |
| `map`                        | Show the next 20 location areas     |
| `mapb`                       | Show the previous 20 location areas |
| `explore <area>`             | Explore a location area             |
| `catch <pokemon>`            | Attempt to catch a Pokémon          |
| `inspect <pokemon>`          | Inspect a caught Pokémon            |
| `pokedex`                    | Display all caught Pokémon          |
| `party`                      | Show your current party             |
| `party add <pokemon>`        | Add a Pokémon to your party         |
| `party remove <pokemon>`     | Remove a Pokémon from your party    |
| `party swap <slot1> <slot2>` | Swap two party members              |
| `train <pokemon>`            | Train a Pokémon and gain experience |
| `heal`                       | Heal all Pokémon in your party      |
| `exit`                       | Exit the application                |

---

## 💾 Save System

The game automatically saves:

* Caught Pokémon
* Party members
* Pokémon levels
* Experience points

Data is stored locally in:

```text
save.json
```

The save file is automatically loaded the next time the application starts.

---

## 🧪 Testing

Run all tests:

```bash
npm test
```

---

## 🌍 API

This project uses the public **PokeAPI**.

https://pokeapi.co/

---

## 📸 Example

```text
Pokedex > catch pikachu

Throwing a Pokeball at pikachu...

pikachu was caught!

Pokedex > train pikachu

Training pikachu...

+25 XP

Current XP: 25/100

Pokedex > party

1. pikachu
   Lv. 1
   HP: 35/35
   Type: electric
```

---

## 📄 License

This project is licensed under the MIT License.
