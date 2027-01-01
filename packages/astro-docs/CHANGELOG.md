# CHANGELOG

## 0.0.2

### Added

- **Constants section** — `ConstantsSection.astro` renders `ConstantDeclaration[]` with a public/private split, `<h3 id={name}>` anchors for `{@link}` fragments, `JsDocBlock` descriptions/tags, and signature-only `CodeBlock` code. Exported from the components barrel.

### Changed

- **Dependency pins** — `@purrtrait/astro-components` `0.0.2`; devDependency `@purrception/lang-ts` `0.2.0`.

## 0.0.1

### Added

- **Scaffold** — `@noodlestan/astro-docs` package skeleton modeled on `@noodlestan/astro-components`.
- **Purrtrait Consumer Styles** — Copy of the `.shiki` light/dark mapping, `.code-block`, `.jsdoc-*`, and `.tags` rules in `src/styles/global.css`.
