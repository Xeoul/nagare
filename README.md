<div align="center">

# Nagare <sub>流れ</sub>

**A Japanese reader that teaches as you read.**

[![Deploy](https://github.com/Xeoul/nagare/actions/workflows/pages.yml/badge.svg)](https://github.com/Xeoul/nagare/actions/workflows/pages.yml)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Runs in the browser](https://img.shields.io/badge/backend-none-2ea44f)

[**Live demo**](https://xeoul.github.io/nagare/) · [Case study](https://xeoul.github.io/projects/nagare/) · [Product plan](docs/PLAN.md)

<img src="https://xeoul.github.io/images/projects/nagare.webp" alt="Nagare reader with furigana and a word lookup" width="760">

</div>

Import a book or pick a story, turn on furigana, and tap any word for its reading, meaning and JLPT level. The reader is
the product: study tools exist only to reinforce what you've read, so there are no streaks, hearts or leaderboards.
Everything runs in your browser, with no backend and no account.

## Features

- **A library from N5 to N1.** Original graded readings at every level, Wikibooks graded readers, a shelf linking all
  141 free Tadoku graded readers, and about 30 Aozora Bunko classics, from short stories to novels like 坊っちゃん and
  こころ, each tagged with a level.
- **Search Aozora Bunko.** About 10,500 public-domain works, searchable by title or author in kanji or kana, fetched
  when you open one.
- **Import your own.** `.txt`, `.epub` or `.pdf`; long books are split into chapters.
- **A paged reader like an e-reader.** Tap the edges, swipe or use the arrow keys, in horizontal or vertical text, with
  the page number and minutes left in the chapter. An **Aa** panel sets text size, spacing and page color, or switches
  to scrolling.
- **Tap any word** for its reading, meaning, part of speech and JLPT level, and add it to your word list.
- **Furigana on or off**, remembered per browser.
- **On-device translation** of any sentence.
- **Listen** to any sentence or word in the device's built-in Japanese voice.
- **Sentence feed.** Swipe through sentences filtered by level (N5, N4, N3+), save the ones you like, and answer a quick
  quiz card every few swipes.
- **Flashcards.** Review saved words with spaced repetition (Again, Hard, Good, Easy) and see when each comes back.
- **Pick up where you left off**, down to the chapter and page.
- **Phone and desktop layouts.** App-style on phones; a sidebar, wide shelves and a lookup panel beside the text on
  desktop.

## Getting started

```bash
npm install   # also copies the kuromoji dictionary into public/dict
npm run dev   # http://localhost:3000
```

Every push to `main` builds a static export and publishes it to GitHub Pages
([`pages.yml`](.github/workflows/pages.yml)).

## How it works

| Piece | How |
|---|---|
| **Word splitting** | [kuromoji.js](https://github.com/takuyaa/kuromoji.js), entirely in the browser. A server-side Sudachi service is planned once accuracy, or accounts and sync, need a backend. |
| **Dictionary** | ~22k common words from JMdict (`public/dictionary/jmdict-common.json`, built by `scripts/build-dictionary.mjs`), tagged with JLPT levels from the MIT-licensed [elzup/jlpt-word-list](https://github.com/elzup/jlpt-word-list). See [`NOTICE.md`](NOTICE.md) for licensing. |
| **Furigana** | Generated from the tokenizer's readings, not the source text. Matching trailing kana is split off, so in 食べる only 食 gets た. |
| **Translation** | The opus-mt-ja-en model through transformers.js, in a Web Worker that can be shut down if a call hangs. |
| **Books** | EPUBs are unzipped with JSZip and read in spine order; PDFs go through pdf.js, which drops furigana by font size and splits two-page spreads. Novels are processed one chapter at a time. |
| **Storage** | Library, progress, word list and saved sentences live in IndexedDB. |
| **Read-aloud** | The browser's Web Speech API, so there are no audio files to ship. |

<details>
<summary><b>How the classics are leveled</b></summary>

<br>

Aozora Bunko has no JLPT grading (it's not learner material), so `scripts/score-difficulty.mjs` tokenizes each work,
looks up every content word's JLPT level and assigns the lowest level that covers 80% of the words it could classify.
It also reports how much of the text falls outside every JLPT list (names, archaic forms, rare compounds), because that
makes a text harder too. Native literature almost never reads as N5 or N4, so the classics start at N3.

</details>

<details>
<summary><b>Regenerating the dictionary</b></summary>

<br>

```bash
npm run build:jlpt-levels /path/to/jlpt-word-list/src
npm run build:dictionary /path/to/JMdict_e   # http://ftp.edrdg.org/pub/Nihongo/JMdict_e.gz
```

Rarer and archaic words (common in the classics) still fall through to a "not in the dictionary" message; full JMdict
is on the roadmap.

</details>

## What's next

- Vocabulary pulled from each text when it's imported, ready to review
- Kanji and grammar decks, fill-in-the-blank practice and an N5 to N1 progress view
- Manga: import comic archives and use OCR, so tapping a speech bubble works like tapping text
- Accounts and sync across devices

See [`docs/PLAN.md`](docs/PLAN.md) for the full product and technical plan.
