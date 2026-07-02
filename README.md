# codequicker

Monkeytype-style typing practice for Kotlin interview solutions. You already
know the solutions — this trains producing them fast and accurately in a plain,
no-autocomplete editor, like the one you get in an Amazon or Google interview.

## Run

```sh
npm install
npm run dev
```

Open the printed URL (default `http://localhost:5173`) and start typing.

## Controls

| Key | Action |
| --- | --- |
| `tab` | restart the current problem |
| `esc` | open/close the problem list & settings |
| `enter` (on results) | next random problem |
| `tab` (on results) | retry the same problem |

## Settings (in the `esc` menu)

- **auto-indent** — `on`: pressing Enter lands on the next line's indentation,
  you never type leading spaces. `off`: every space must be typed, Google-Docs
  style.
- **errors** — `strict`: a wrong key doesn't advance; you're stuck until you
  hit the right one. `relaxed`: wrong chars are marked red and you keep going
  (fix with backspace).

Toggling a setting restarts the current run.

## Adding your own solutions

Drop a `.kt` file into `src/solutions/`. The first comment lines are metadata:

```kotlin
// title: Two Sum
// category: arrays & hashing

fun twoSum(nums: IntArray, target: Int): IntArray {
    ...
}
```

The dev server picks it up automatically. Helper classes like `ListNode` /
`TreeNode` are assumed given (as on LeetCode) — only define them in a file if
you want to practice typing them.

## Stats

Every finished run stores wpm / raw wpm / accuracy / time per problem in
`localStorage` (`codequicker.results.v1`). The results screen shows your last
runs on the problem, the delta vs your best, plus your slowest and most-missed
keys. WPM counts correctly typed characters / 5 per minute; auto-indented
whitespace is excluded.
