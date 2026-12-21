# Changelog

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [2.0.0](https://github.com/TrigenSoftware/nanoviews/compare/v1.1.0...v2.0.0) (2026-12-21)

### ⚠ BREAKING CHANGES

* all `@nano_kit/*` packages of an app have to be updated to 6 together with
  Nanoviews. `ValueOrAccessor`, `AnyValueOrAccessor`, `ValueOrSignal`, `ValueOrWritableSignal` and
  `MaybeAccessorValue` are removed from `nanoviews/store`, use `Signalish`, `AnySignalish` and
  `SignalishValue`. `canGoBack` and `CanGoBack$` are removed from `@nanoviews/router`, read
  `navigation.$canGoBack()`.
* the hooks have the names of `@nano_kit/react-router`:
  - `syncHead$` is `useSyncHead`
  - `syncPageHead$` is `usePageSyncHead`
  - `titleAnnouncer$` is `useTitleAnnouncer`
  - `pageTitleAnnouncer$` is `usePageTitleAnnouncer`
  - `listenLinks$` is `useListenLinks`
  - `listenNavigationLinks$` is `useNavigationListenLinks`
  - `enableLinkComponentPreload$` is `useLinkComponentPreload`
  - `enableLinkComponentAriaCurrent$` is `useLinkComponentAriaCurrent`

### Features

* name the hooks as in React, `useSyncHead` in place of `syncHead$` ([#138](https://github.com/TrigenSoftware/nanoviews/issues/138)) ([d356a27](https://github.com/TrigenSoftware/nanoviews/commit/d356a27dd81d363b27b7aa27d18f5949733b42b6))

### Bug Fixes

* update nano_kit packages to 6 ([#128](https://github.com/TrigenSoftware/nanoviews/issues/128)) ([76b7f51](https://github.com/TrigenSoftware/nanoviews/commit/76b7f51c8e10bd2bc9ea45a1a052dc41b4254844))

## [1.1.0](https://github.com/TrigenSoftware/nanoviews/compare/v1.0.0...v1.1.0) (2026-10-28)

### Features

* read and announce the page title ([#88](https://github.com/TrigenSoftware/nanoviews/issues/88)) ([8c75c69](https://github.com/TrigenSoftware/nanoviews/commit/8c75c6912380ad2829e7f73bcd3ffe1f6ecc4a85))

## [1.0.0](https://github.com/TrigenSoftware/nanoviews/compare/v1.0.0-alpha.9...v1.0.0) (2026-10-21)

### Nanoviews 1.0 🎉

Nanoviews' first stable release is out, together with [Nano Kit 2.0](https://nano-kit.js.org/), whose signals it shares. A view is a tree of element calls, attributes first and children second, that builds real DOM once. The signals bound into it update their own nodes in place: no JSX, no virtual DOM, no re-render, in 3.5 to 7 kB minified and brotlied.

```ts
import { signal, length } from 'nanoviews/store'
import { form, input, ul, li, p, mount, component$, for_ } from 'nanoviews'

const Todos = component$(() => {
  const $todos = signal(['Release 1.0'])
  const $draft = signal('')

  return (
    form({
      onSubmit(event) {
        event.preventDefault()
        $todos(todos => [...todos, $draft()])
        $draft('')
      }
    })(
      input({
        placeholder: 'What next?',
        value: $draft
      }),
      ul()(
        for_($todos)(
          $todo => li()(
            $todo
          )
        )
      ),
      p()(
        'Total: ', length($todos)
      )
    )
  )
})

mount(Todos, document.querySelector('#app')!)
// <form><input placeholder="What next?"><ul><li>Release 1.0</li></ul><p>Total: 1</p></form>
```

Start with the [documentation](https://nanoviews.js.org/getting-started/).

### Features

* add the nanoviews integration of `@nano_kit/router` ([#53](https://github.com/TrigenSoftware/nanoviews/issues/53)) ([87fb7f6](https://github.com/TrigenSoftware/nanoviews/commit/87fb7f648fa02de430a7896ea8b677606383a3ab))
* rename `ValueOrAccessor` to `Signalish` ([#210](https://github.com/TrigenSoftware/nanoviews/issues/210)) ([c42723a](https://github.com/TrigenSoftware/nanoviews/commit/c42723a56944cea0f3935b1456a45b607924f0a9))

### Bug Fixes

* preserve `statusCode` of loadable `notFound` pages ([#166](https://github.com/TrigenSoftware/nanoviews/issues/166)) ([40da5a6](https://github.com/TrigenSoftware/nanoviews/commit/40da5a6c688e7406242267e1a973f974a0f3843c))
