# Your creature here

Every file in this folder is a creature that somebody made, and all of them are alive on **[wobblekin.hritikkumar.me/community](https://wobblekin.hritikkumar.me/community/)**, each with the name of its maker.

## Send yours in

1. **Make it** with your coding agent: `npx skills add wobblekin/wobblekin --skill wobblekin-creature`, then ask for the creature you want.
2. **Ask your agent to share it**, or run it yourself:

   ```sh
   node .claude/skills/wobblekin-creature/scripts/creature.mjs share my-creature.json --by your-github-name --about "One sentence about it"
   ```

3. A form opens on GitHub with the file in it. Press **Commit changes**, **Propose changes** and **Create pull request**.

That is all: no clone and no build. You can also [add the file by hand](https://github.com/wobblekin/wobblekin/new/main/community). It is called after the creature, so "Snow leopard" is `snow-leopard.json`.

## What a file needs

```json
{
  "name": "Snow leopard",
  "by": "your-github-name",
  "about": "Has never been cold",
  "base": "cat"
}
```

and then whatever makes it different from its base: see [how a creature is written](../skills/wobblekin-creature/references/format.md). The checks on your pull request say what to mend, if anything.

- It is an animal of your own. No characters from films, games or brands, and nothing that is meant to hurt somebody.
- It looks right from all sides: `creature.mjs preview` shows you.
- One creature in one pull request.
- By sending it in you put it under the [MIT licence](../LICENSE), like the rest of Wobblekin, so that anybody can use it.
