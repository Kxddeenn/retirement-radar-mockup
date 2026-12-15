# Retirement Radar (mockup)

Hackathon idea: when an AI model or library is retired, instantly see every course and lab it breaks, and have Claude draft the replacement code and open a pull request for each one.

**This is a clickable mockup. Nothing is wired up and all data is made up.**

## Open it

Open `index.html` in a browser. No install, no build.

## The three screens

1. **Notices** (`#notices`): incoming retirement notices, with days left and how many labs each one breaks. Paste a notice and hit Scan.
2. **Impact** (`#impact`): the blast radius for one notice, one row per course and one square per broken lab.
3. **Fixes** (`#fixes`): the drafted fix for each lab: a diff, proof that the patched lab ran end to end, and Merge or Assign to owner.

## What the real build would be

1. Take one retirement notice (a model ID or library version).
2. Search every lab file and requirements file for it.
3. Have Claude write the replacement code and open a pull request for each hit.
4. Stretch goal: run each patched lab once and attach the result to the pull request.

`SPEC.md` is the contract the mockup was built from.
