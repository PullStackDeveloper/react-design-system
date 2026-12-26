# React design system

The code of the course **React: Build a Pizza Builder App**, by [Pull Stack Developer](https://github.com/PullStackDeveloper).

We start in an empty folder and build every component in Storybook, one video at a time.

## Run it

You need Node.js 22.12 or newer and [pnpm](https://pnpm.io/installation).

```bash
pnpm install
pnpm --filter @pullstack/storybook storybook
```

Storybook opens at http://localhost:6006.

## Lessons

Each step of a lesson is one commit, and each lesson ends in a tag.

| Lesson | Tag | What we build |
|---|---|---|
| 1 | `lesson-01` | pnpm workspace, Storybook 11, design tokens and the first Button |
| 2 | `lesson-02` | CSS variables as design tokens, and the pizza on the table, in three sizes |
| 3 | `lesson-03` | Storybook components: Icon, IconButton, Stamp, Header and the order button |

To see the code as it was at the end of a lesson:

```bash
git switch --detach lesson-01
```

To start from the empty folder, like the video, use the tag `lesson-00`.

## Folders

| Folder | What is in it |
|---|---|
| `packages/ui` | the components and the design tokens |
| `apps/storybook` | the Storybook that shows them |

## License

The code is under the [MIT license](LICENSE): use it, change it, sell it. Keep the copyright notice.

The Pull character, its drawings and the "Pull Stack Developer" name are not part of that license. Replace them with your own before you publish or sell the app.
