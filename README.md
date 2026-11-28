# Wren

本项目积极参与并认可 [LINUX DO](https://linux.do) 社区。 · Proudly part of the [LINUX DO](https://linux.do) community.

**Wren by Osian Enterprise.** Fully open source under [AGPL-3.0 with attribution terms](NOTICE): use it, study it, change it, host it, but the credit stays with Osian Enterprise and changed versions must say so. What you build with Wren is 100% yours.

Try it: [wren.osian.tech](https://wren.osian.tech) (invite-only early access · 邀请制内测).

<img src="assets/brand/png/icon-256.png" width="96" alt="Wren icon" />

Build anything. Ship everywhere.

Build websites and apps without code. React by default, any language later, real native mobile via React Native, export real code anytime.

## What's here

- `packages/core` Project Tree schema, design tokens, 16-language table + mobile lock + conversion, Block Registry (27 types), validator, immutable ops + undo/redo.
- `packages/compiler-react` Project Tree -> standalone React + TypeScript + Vite app.
- `apps/studio` the visual builder (React). Builds into one self-contained `dist/index.html`.
- `desktop` Electron shell -> Windows portable `.exe` + installer.
- `mobile` Capacitor shell -> Android `.apk`.
- `.github/workflows/build-apps.yml` builds everything in the cloud and publishes downloads to Releases.

## Local commands (Node 22.18+)

```bash
npm install
npm test              # core rules + compiler unit tests
npm run build:studio  # apps/studio/dist/index.html
```

## Studio features

Templates (Blank + Meridian Studio, a 4-page matte studio site with full motion), live canvas in desktop/tablet/phone frames, tap-to-add or drag-and-drop blocks, layers with drag reordering, auto-generated inspector (text, lists, images, actions, data bindings, layout + style tokens), theme presets + color/type/shape editor, pages, interactive preview (cart, links, forms work), undo/redo + shortcuts, validation issues, language switcher with mobile lock + Convert to React Native, one-click React code export (.zip), light/dark mode, autosave.


## Self-hosting

Wren Connect (`apps/connect`) is the server: accounts (email + password, Google, LINUX DO), invites, Wren Cloud,
one-click integrations, hosting and Wren AI. Build it with `node apps/connect/build.mjs` and follow
[`apps/connect/deploy/GUIDE.md`](apps/connect/deploy/GUIDE.md). If you run a changed copy for other people, the AGPL
means you share your changes, and [NOTICE](NOTICE) means your users see "Based on Wren by Osian Enterprise".

## License

AGPL-3.0-only with additional terms under section 7 (attribution, no misrepresentation, no trademark rights). See
[LICENSE](LICENSE) and [NOTICE](NOTICE). Copyright © 2026 Osian Enterprise.

## 友情链接

[LINUX DO](https://linux.do)
