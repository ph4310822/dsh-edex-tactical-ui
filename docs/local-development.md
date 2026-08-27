# TACTICAL — Local Development

The variant is a pnpm workspace under `packages/` with the same structure as
the base `dsh-edex-ui`.

## Build

```sh
DSH_HARNESS=../deepseek-harness pnpm build
```

The build runs the harness `tsdown` pipeline and emits each package's
`lib/` artifacts (`client.js`, `index.js`, types).

## Install into a DSH profile (development)

```sh
pnpm dsh plugin --profile web-edex-scratch add file:/abs/path/to/dsh-edex-ui-tactical/packages/bundle
```

Force-refresh the copied bundle after a rebuild (pnpm skips same-version
copies):

```sh
rm -rf ~/.dsh/profiles/web-edex-scratch/node_modules/@danielng23
cd ~/.dsh/profiles/web-edex-scratch && pnpm install
```

Verify the installed `lib/client.js` matches the variant build (byte
compare).

## Boot + review

```sh
pnpm dsh --profile web-edex-scratch --port 3084
node scripts/probe-review.mjs 3084 <variant-dir>
node scripts/probe-animation.mjs 3084 <variant-dir>
node scripts/record-gif.mjs 3084 <variant-dir> 4 12
```

See `docs/review-process.md` for the full review flow.
