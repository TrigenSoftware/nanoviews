# Changelog

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [2.1.8](https://github.com/TrigenSoftware/nanoviews/compare/v2.1.7...v2.1.8) (2027-01-02)

### Bug Fixes

* **nanoviews:** set `ref` once the element has all its attributes, whatever the order of the keys ([#161](https://github.com/TrigenSoftware/nanoviews/issues/161)) ([c82b881](https://github.com/TrigenSoftware/nanoviews/commit/c82b8811ded797348643c8207809345bf9c32987))
* **nanoviews:** set `srcSet` and `src` of an `img` last, so that Safari heeds its `loading`, `sizes` and `referrerPolicy` in any order of the keys ([#160](https://github.com/TrigenSoftware/nanoviews/issues/160)) ([4aae774](https://github.com/TrigenSoftware/nanoviews/commit/4aae77435e6c90ffa9d8c0099bd1fdf7c8bbb2a9))

## [2.1.7](https://github.com/TrigenSoftware/nanoviews/compare/v2.1.6...v2.1.7) (2026-12-31)

### Bug Fixes

* **nanoviews:** keep the element in a `ref` while `show_` hides it ([#157](https://github.com/TrigenSoftware/nanoviews/issues/157)) ([c577b9e](https://github.com/TrigenSoftware/nanoviews/commit/c577b9e1c0bd6f96b164f2bd7e24495371307d5d))

## [2.1.6](https://github.com/TrigenSoftware/nanoviews/compare/v2.1.5...v2.1.6) (2026-12-30)

### Bug Fixes

* **nanoviews:** type the events of `onSubmit`, `onBeforeInput` and `onEncrypted` by their own interfaces ([#155](https://github.com/TrigenSoftware/nanoviews/issues/155)) ([b883242](https://github.com/TrigenSoftware/nanoviews/commit/b88324238d9b5c8ad8968d8771c645b5c76c883e))

## [2.1.5](https://github.com/TrigenSoftware/nanoviews/compare/v2.1.4...v2.1.5) (2026-12-26)

### Bug Fixes

* **nanoviews:** keep the caret at the end when the value of a focused control is rewritten ([#153](https://github.com/TrigenSoftware/nanoviews/issues/153)) ([dc11ac9](https://github.com/TrigenSoftware/nanoviews/commit/dc11ac935d867e63bd119246979b80967a775831))
* **nanoviews:** type `currentTarget` by the element, and pass the type check of TypeScript 5 ([#152](https://github.com/TrigenSoftware/nanoviews/issues/152)) ([b5c194b](https://github.com/TrigenSoftware/nanoviews/commit/b5c194b4981ee87ecef0ff33f6dacadeaf10fff4))

## [2.1.4](https://github.com/TrigenSoftware/nanoviews/compare/v2.1.3...v2.1.4) (2026-12-26)

### Bug Fixes

* **nanoviews:** let a polymorphic component be the default target of another one ([#150](https://github.com/TrigenSoftware/nanoviews/issues/150)) ([c3619b3](https://github.com/TrigenSoftware/nanoviews/commit/c3619b392590ccd1bd58dc50f102f5c2ca8e4b62))

## [2.1.3](https://github.com/TrigenSoftware/nanoviews/compare/v2.1.2...v2.1.3) (2026-12-26)

### Bug Fixes

* **nanoviews:** require `as` in a `polymorphic$` component whose render has no default for it ([#148](https://github.com/TrigenSoftware/nanoviews/issues/148)) ([0db01b9](https://github.com/TrigenSoftware/nanoviews/commit/0db01b963634f230dca0e41406fdecee1e08ba69))

## [2.1.2](https://github.com/TrigenSoftware/nanoviews/compare/v2.1.1...v2.1.2) (2026-12-25)

### Bug Fixes

* **nanoviews:** let a bigint be a child, and take the `Primitive` type from `kida` ([#144](https://github.com/TrigenSoftware/nanoviews/issues/144)) ([aae9283](https://github.com/TrigenSoftware/nanoviews/commit/aae9283e8236a78c7257de2085351cc57b83407e))
* **nanoviews:** put the value of a range back when a bound that has cut it changes ([#147](https://github.com/TrigenSoftware/nanoviews/issues/147)) ([ac80082](https://github.com/TrigenSoftware/nanoviews/commit/ac800823f6bc0d8cf78afa01ab251a5de8d20598))
* **nanoviews:** write an attribute or a text only when its value changes ([#146](https://github.com/TrigenSoftware/nanoviews/issues/146)) ([77ed774](https://github.com/TrigenSoftware/nanoviews/commit/77ed774153c58a7132a4f543584074bfcb5f54e1))

## [2.1.1](https://github.com/TrigenSoftware/nanoviews/compare/v2.1.0...v2.1.1) (2026-12-24)

### Bug Fixes

* **nanoviews:** keep the types of the events of an element in `defineCustomEvent` ([#142](https://github.com/TrigenSoftware/nanoviews/issues/142)) ([2a7acc2](https://github.com/TrigenSoftware/nanoviews/commit/2a7acc24c9686526f80426c12f12523c025efbbd))

## [2.1.0](https://github.com/TrigenSoftware/nanoviews/compare/v2.0.0...v2.1.0) (2026-12-24)

### Features

* **nanoviews:** add `defineCustomEvent` to give elements handler props of their own ([#140](https://github.com/TrigenSoftware/nanoviews/issues/140)) ([19ecfd1](https://github.com/TrigenSoftware/nanoviews/commit/19ecfd1961c9eeae02bebcbe862eb38060fe89cd))

## [2.0.0](https://github.com/TrigenSoftware/nanoviews/compare/v1.2.2...v2.0.0) (2026-12-21)

### ⚠ BREAKING CHANGES

* **storybook,storybook-vite:** `@nanoviews/storybook` and `@nanoviews/storybook-vite` need Storybook 11 and
  Vite 6.3 or later. Storybook 10 and Vite 5 are not supported any more.
* **testing-library:** `container` of the `render` result is the element the
  view is mounted into, and `document.body` is `baseElement`. The `target`
  option is `container` now, the `container` option is `baseElement`, and
  the result has no `target`.
* **deps:** all `@nano_kit/*` packages of an app have to be updated to 6 together with
  Nanoviews. `ValueOrAccessor`, `AnyValueOrAccessor`, `ValueOrSignal`, `ValueOrWritableSignal` and
  `MaybeAccessorValue` are removed from `nanoviews/store`, use `Signalish`, `AnySignalish` and
  `SignalishValue`. `canGoBack` and `CanGoBack$` are removed from `@nanoviews/router`, read
  `navigation.$canGoBack()`.
* **testing-library:** the `render` result has `unmount` in place of `destroy`.
* **router:** the hooks have the names of `@nano_kit/react-router`:
  - `syncHead$` is `useSyncHead`
  - `syncPageHead$` is `usePageSyncHead`
  - `titleAnnouncer$` is `useTitleAnnouncer`
  - `pageTitleAnnouncer$` is `usePageTitleAnnouncer`
  - `listenLinks$` is `useListenLinks`
  - `listenNavigationLinks$` is `useNavigationListenLinks`
  - `enableLinkComponentPreload$` is `useLinkComponentPreload`
  - `enableLinkComponentAriaCurrent$` is `useLinkComponentAriaCurrent`
* **nanoviews:** the type of `ref` includes a list, so a component that calls the `ref` it received,
  `ref?.(element)`, puts it into the list of its element instead: `ref: [$own, ref]`.

### Features

* **nanoviews:** add `useId` for the ids that wire the elements of a component ([#125](https://github.com/TrigenSoftware/nanoviews/issues/125)) ([3a85300](https://github.com/TrigenSoftware/nanoviews/commit/3a85300f886ff540cb23642e6ec8bfa6f3d471a1))
* **nanoviews:** let `ref` take a list, as `class` does ([#139](https://github.com/TrigenSoftware/nanoviews/issues/139)) ([76470af](https://github.com/TrigenSoftware/nanoviews/commit/76470af8495d17a633c6746616e10d1e5f5529a0)), closes [#126](https://github.com/TrigenSoftware/nanoviews/issues/126)
* **router:** name the hooks as in React, `useSyncHead` in place of `syncHead$` ([#138](https://github.com/TrigenSoftware/nanoviews/issues/138)) ([d356a27](https://github.com/TrigenSoftware/nanoviews/commit/d356a27dd81d363b27b7aa27d18f5949733b42b6))
* **storybook,storybook-vite:** require Storybook 11 ([#136](https://github.com/TrigenSoftware/nanoviews/issues/136)) ([a3a3436](https://github.com/TrigenSoftware/nanoviews/commit/a3a34361958bb8b687f26f8b5ba2c7f7b2eccd3b))
* **testing-library:** rename `destroy` of the `render` result to `unmount` ([#131](https://github.com/TrigenSoftware/nanoviews/issues/131)) ([c84e6a6](https://github.com/TrigenSoftware/nanoviews/commit/c84e6a6745fecdc92ceb4c8b49748dfba243d4da))
* **testing-library:** return the mount node as `container` and the body as `baseElement` ([#112](https://github.com/TrigenSoftware/nanoviews/issues/112)) ([d383021](https://github.com/TrigenSoftware/nanoviews/commit/d383021fd7c4ee90adfc34405960aeea7a0c0957))

### Bug Fixes

* **deps:** update dependency @astrojs/starlight to ^0.43.0 ([#93](https://github.com/TrigenSoftware/nanoviews/issues/93)) ([ff7657f](https://github.com/TrigenSoftware/nanoviews/commit/ff7657fa66000b75396eb048baa730c92f2573de))
* **deps:** update nano_kit packages to 6 ([#128](https://github.com/TrigenSoftware/nanoviews/issues/128)) ([76b7f51](https://github.com/TrigenSoftware/nanoviews/commit/76b7f51c8e10bd2bc9ea45a1a052dc41b4254844))
* **storybook:** drop the `type-fest` dependency ([#135](https://github.com/TrigenSoftware/nanoviews/issues/135)) ([674ab41](https://github.com/TrigenSoftware/nanoviews/commit/674ab41a8a6883d2c7188f3da211d565d10276fd))

## [1.2.2](https://github.com/TrigenSoftware/nanoviews/compare/v1.2.1...v1.2.2) (2026-12-20)

### Bug Fixes

* **nanoviews:** check the props of a polymorphic component given in `as` of another ([#122](https://github.com/TrigenSoftware/nanoviews/issues/122)) ([de660ee](https://github.com/TrigenSoftware/nanoviews/commit/de660ee800cbe9380620f20e3b0beb79098782b4))

## [1.2.1](https://github.com/TrigenSoftware/nanoviews/compare/v1.2.0...v1.2.1) (2026-12-20)

### Bug Fixes

* **nanoviews:** check the box by a click on the `Indeterminate` state ([#119](https://github.com/TrigenSoftware/nanoviews/issues/119)) ([8b0b5f4](https://github.com/TrigenSoftware/nanoviews/commit/8b0b5f4ae110f3081a458e5bdf38fa3f94370556))
* **nanoviews:** put a control back to its signal when a capture handler stops the event ([#121](https://github.com/TrigenSoftware/nanoviews/issues/121)) ([abc5887](https://github.com/TrigenSoftware/nanoviews/commit/abc5887bded698642a6118a4cc591c99505ea736))

## [1.2.0](https://github.com/TrigenSoftware/nanoviews/compare/v1.1.2...v1.2.0) (2026-12-06)

### Features

* **testing-library:** return the mount target from `render` ([#111](https://github.com/TrigenSoftware/nanoviews/issues/111)) ([6e61918](https://github.com/TrigenSoftware/nanoviews/commit/6e6191809a156ee2589274981fc47bcc1d045767))

## [1.1.2](https://github.com/TrigenSoftware/nanoviews/compare/v1.1.1...v1.1.2) (2026-12-04)

### Bug Fixes

* **nanoviews:** let `img` and `link` take an empty `fetchPriority` ([#108](https://github.com/TrigenSoftware/nanoviews/issues/108)) ([fd71eaa](https://github.com/TrigenSoftware/nanoviews/commit/fd71eaa432b4824061339554c27090dda03ea077))

## [1.1.1](https://github.com/TrigenSoftware/nanoviews/compare/v1.1.0...v1.1.1) (2026-10-28)

### Bug Fixes

* **nanoviews:** build the child of a block with a plain value where the block is placed ([#90](https://github.com/TrigenSoftware/nanoviews/issues/90)) ([17454d3](https://github.com/TrigenSoftware/nanoviews/commit/17454d3f38010a2fdbedbcb2bcd42bba33398e04))

## [1.1.0](https://github.com/TrigenSoftware/nanoviews/compare/v1.0.1...v1.1.0) (2026-10-28)

### Features

* **router:** read and announce the page title ([#88](https://github.com/TrigenSoftware/nanoviews/issues/88)) ([8c75c69](https://github.com/TrigenSoftware/nanoviews/commit/8c75c6912380ad2829e7f73bcd3ffe1f6ecc4a85))

## [1.0.1](https://github.com/TrigenSoftware/nanoviews/compare/v1.0.0...v1.0.1) (2026-10-25)

### Bug Fixes

* **nanoviews:** reject an accessor of a list, `true` and `0` as the whole `class` ([#86](https://github.com/TrigenSoftware/nanoviews/issues/86)) ([57b5a9e](https://github.com/TrigenSoftware/nanoviews/commit/57b5a9e19d385727a20ed7d0ec7ca786e545b4d2))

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

### ⚠ BREAKING CHANGES

* **nanoviews:** `classList` returns a plain string when there is no accessor among the parts.
  Its result type says which of the two comes back.
* **nanoviews:** `createEffectAttribute`, `value$`, `checked$`, `selected$`, `files$`, `ref$`,
  `style$` and `autoFocus$` are gone, along with the `EffectAttributeValues` and
  `EffectAttributeTargets` augmentations. `style` takes an object, `textarea` takes no
  children, and a plain `value` or `checked` sets the DOM property. Files are read from the
  `onChange` event.

  * feat(nanoviews): bind muted on media elements and settle the control bindings

  `audio` and `video` are factories of their own: `muted` is bound through the DOM property,
  two-way with a writable signal. The controls after a review: a signal of a number is no `value`,
  the shape of a select's `value` follows `multiple`, a value is always written outside the focus
  so a default set later cannot replace it, `defaultChecked` leaves the indeterminate state alone,
  the selection keeps its direction, `checked` takes the `Indeterminate` symbol only, and a
  select also follows the text of its options. The key order is documented where it matters.
* **nanoviews:** `props$` and the `Props$` type are no longer exported from `nanoviews`.
  Destructure the props in the render and pass them on as they came, reading a value with `$get`
  where an expression needs it.
* **storybook,testing-library:** `render` of `@nanoviews/testing-library` no longer takes a `[component, ...args]`
* **nanoviews:** a boolean child, or an accessor that returns a boolean, renders nothing
  instead of the text `true` or `false`. Turn the value into a string to show it.
* **nanoviews:** children passed to a component or a slot whose render has no `children`
  parameter are a type error.
* **nanoviews:** element and block calls return descriptions instead
  of nodes, `div()('x')` describes the element and `div()('x')()` builds
  it, and a view is built only under `mount`, since bindings and
  `effect$` need its scope. `children$` is removed in favour of
  `component$`; `context` and `isolate` are `context$` and `isolate$`
  and take one child; `effect` and `effectScope` are no longer exported
  from `nanoviews`, use `effect$` in components and `effect` from
  `nanoviews/store` in stores. kida 2.0.0-prerelease.20260913103613 is
  required.
* **nanoviews:** import `provide`, `inject`, `getContext` and `run` from `nanoviews/store`
  instead of `nanoviews`.
* **nanoviews:** the `classList$` effect attribute is removed.
  Pass the parts to `class` instead: `class: ['button', () => $primary() && 'primary']`.
* the packages require Node.js 24 or newer.

### Features

* **agera,intl,kida,nanoviews,query,router,svelte-kit:** rename `ValueOrAccessor` to `Signalish` ([#210](https://github.com/TrigenSoftware/nanoviews/issues/210)) ([c42723a](https://github.com/TrigenSoftware/nanoviews/commit/c42723a56944cea0f3935b1456a45b607924f0a9))
* **agera,kida,nanoviews:** bottom-up deferred effect scopes ([#189](https://github.com/TrigenSoftware/nanoviews/issues/189)) ([dd3169f](https://github.com/TrigenSoftware/nanoviews/commit/dd3169fbddcffbb3d8000f1f6127e40c37ec2386))
* **agera,nanoviews:** add `show_` with pausable effect scopes ([#225](https://github.com/TrigenSoftware/nanoviews/issues/225)) ([4c2490d](https://github.com/TrigenSoftware/nanoviews/commit/4c2490d58a22f83337496b8e5bb8a896873abc93))
* **agera:** add `selector` to wake only the keys whose answer changed ([#200](https://github.com/TrigenSoftware/nanoviews/issues/200)) ([ac6b35f](https://github.com/TrigenSoftware/nanoviews/commit/ac6b35f8a18c1e6eb04541d7b8838fe3b712a12f))
* **agera:** derive mounted state from the graph instead of counting subscribers ([#191](https://github.com/TrigenSoftware/nanoviews/issues/191)) ([9c43fce](https://github.com/TrigenSoftware/nanoviews/commit/9c43fcedac7b7a46ac3ce3106bb89ea00f2233f9))
* **agera:** keep the source cold when observing through a derivation ([#199](https://github.com/TrigenSoftware/nanoviews/issues/199)) ([ecc0434](https://github.com/TrigenSoftware/nanoviews/commit/ecc043449ed9d1ee3f5f5b91e6acb8ca95b1c39f))
* **intl:** pass unique index to rich tag handlers to use as framework key ([#187](https://github.com/TrigenSoftware/nanoviews/issues/187)) ([5b4008b](https://github.com/TrigenSoftware/nanoviews/commit/5b4008b2bba8196a66aa5e30e49bde84783cc2a6))
* **intl:** support self-closing tags in rich-text formatter ([#185](https://github.com/TrigenSoftware/nanoviews/issues/185)) ([fa4fcb8](https://github.com/TrigenSoftware/nanoviews/commit/fa4fcb8e64b5afafd1f407328f72f7bf32c3d384))
* **kida,store:** move tasks from `@nano_kit/store` to `kida` ([#220](https://github.com/TrigenSoftware/nanoviews/issues/220)) ([2e5c07c](https://github.com/TrigenSoftware/nanoviews/commit/2e5c07c9ed377856699f33b1ce1deb23d30beba5))
* **nanoviews:** accept an `InjectionContext` instance in `context$` ([#42](https://github.com/TrigenSoftware/nanoviews/issues/42)) ([c3a07d8](https://github.com/TrigenSoftware/nanoviews/commit/c3a07d8ab078abfd795e7d91d07350ebb04d2c0c))
* **nanoviews:** accept read-only accessors in `value$`, `checked$` and `selected$` ([#32](https://github.com/TrigenSoftware/nanoviews/issues/32)) ([e902e6a](https://github.com/TrigenSoftware/nanoviews/commit/e902e6a165afe12d2fba42a4e2b435647f24c9d4))
* **nanoviews:** add `as_` to hand a row through a transform ([#207](https://github.com/TrigenSoftware/nanoviews/issues/207)) ([2891ec4](https://github.com/TrigenSoftware/nanoviews/commit/2891ec4987cb2358c235739b430d6445b0325615))
* **nanoviews:** add `match_` for a cascade of conditions ([#219](https://github.com/TrigenSoftware/nanoviews/issues/219)) ([1065b20](https://github.com/TrigenSoftware/nanoviews/commit/1065b204d8e09b1b1cf82353ac7a34d6b1d33e1a))
* **nanoviews:** add `polymorphic$` for components that render the target given in `as` ([#76](https://github.com/TrigenSoftware/nanoviews/issues/76)) ([3a72092](https://github.com/TrigenSoftware/nanoviews/commit/3a720924c982b58e707d1c1d2867a8fc2fd533b7))
* **nanoviews:** add `props$` to read any prop in accessor form ([#212](https://github.com/TrigenSoftware/nanoviews/issues/212)) ([3cd1d77](https://github.com/TrigenSoftware/nanoviews/commit/3cd1d7709fc721ae2ff87ccfda648e9d4313758c))
* **nanoviews:** add `show_switch_` and `show_match_` that keep every case alive ([#51](https://github.com/TrigenSoftware/nanoviews/issues/51)) ([2898695](https://github.com/TrigenSoftware/nanoviews/commit/28986958fed09735cd3d8e7ca3b0647434245022))
* **nanoviews:** add the `nanoviews/svg` entry point ([#21](https://github.com/TrigenSoftware/nanoviews/issues/21)) ([a0ecfe9](https://github.com/TrigenSoftware/nanoviews/commit/a0ecfe9662623cc1567a2dbf8941fc3a387220ed))
* **nanoviews:** bind ref, style, autoFocus and the form controls through attributes ([#40](https://github.com/TrigenSoftware/nanoviews/issues/40)) ([98c2690](https://github.com/TrigenSoftware/nanoviews/commit/98c2690a8e83c04b1d211cfa8035b6448f96e563))
* **nanoviews:** expose `swap_`, the block `if_` and `switch_` are built on ([#203](https://github.com/TrigenSoftware/nanoviews/issues/203)) ([9fc639f](https://github.com/TrigenSoftware/nanoviews/commit/9fc639f339b97e3518ce0f8e60e12a1628eb9900))
* **nanoviews:** hand the tracking key to the row ([#217](https://github.com/TrigenSoftware/nanoviews/issues/217)) ([34948cd](https://github.com/TrigenSoftware/nanoviews/commit/34948cdc1b30a15a6400008b77522746f5fa0685))
* **nanoviews:** infer from the render whether a component takes children ([#44](https://github.com/TrigenSoftware/nanoviews/issues/44)) ([6553633](https://github.com/TrigenSoftware/nanoviews/commit/65536333a40b87fa6d2812e0777b529675bb6432))
* **nanoviews:** lazy descriptions, `component$` and slots ([#22](https://github.com/TrigenSoftware/nanoviews/issues/22)) ([68bbe84](https://github.com/TrigenSoftware/nanoviews/commit/68bbe849f2c2dc153d7b9b8d9745a9fa1058573b))
* **nanoviews:** let an effect attribute name the element it sits on ([#206](https://github.com/TrigenSoftware/nanoviews/issues/206)) ([215f157](https://github.com/TrigenSoftware/nanoviews/commit/215f157c4070484e0aa2ab00f09add9b0e73d0e4))
* **nanoviews:** remove `props$` from the main entry ([#52](https://github.com/TrigenSoftware/nanoviews/issues/52)) ([d7929da](https://github.com/TrigenSoftware/nanoviews/commit/d7929da16cecafa804842907440d320fd7474537)), closes [#30](https://github.com/TrigenSoftware/nanoviews/issues/30)
* **nanoviews:** remove `provide`, `inject`, `getContext` and `run` from the main entry ([#45](https://github.com/TrigenSoftware/nanoviews/issues/45)) ([47cca5a](https://github.com/TrigenSoftware/nanoviews/commit/47cca5a26ea214608a8c5651147cc6ca6a5c3864))
* **nanoviews:** rename `$$children`, `$$slot` and `$$slots` to a trailing `$` ([#209](https://github.com/TrigenSoftware/nanoviews/issues/209)) ([47f794b](https://github.com/TrigenSoftware/nanoviews/commit/47f794b518b53090cd1645dfd1bb2eb981da9c43)), references [#188](https://github.com/TrigenSoftware/nanoviews/issues/188)
* **nanoviews:** rename effect attributes from `$$name` to `name$` ([#188](https://github.com/TrigenSoftware/nanoviews/issues/188)) ([468a293](https://github.com/TrigenSoftware/nanoviews/commit/468a293e6f39ff032618ecc302e21d0b755cbe21))
* **nanoviews:** rename the truthy and falsy narrowing types ([#211](https://github.com/TrigenSoftware/nanoviews/issues/211)) ([577c49d](https://github.com/TrigenSoftware/nanoviews/commit/577c49d059ff400ac3c8673d4bf414faa739739a))
* **nanoviews:** render nothing for `true` and `false` children ([#43](https://github.com/TrigenSoftware/nanoviews/issues/43)) ([fc3b714](https://github.com/TrigenSoftware/nanoviews/commit/fc3b714e1455bebefd24244eed15f45bdfd51d2e))
* **nanoviews:** support `classList$` on SVG elements ([#35](https://github.com/TrigenSoftware/nanoviews/issues/35)) ([6db45a3](https://github.com/TrigenSoftware/nanoviews/commit/6db45a3980bec845d548a44f8b671cc7e4397d09)), closes [#29](https://github.com/TrigenSoftware/nanoviews/issues/29)
* **nanoviews:** take class lists in the `class` attribute ([#38](https://github.com/TrigenSoftware/nanoviews/issues/38)) ([36fc036](https://github.com/TrigenSoftware/nanoviews/commit/36fc0365863ecb43345c80997ec9780853c480d9))
* **nanoviews:** type modern HTML attributes and events ([#34](https://github.com/TrigenSoftware/nanoviews/issues/34)) ([7df71c2](https://github.com/TrigenSoftware/nanoviews/commit/7df71c2ea9222d156e67676f41ef73b5661e54d7))
* require Node.js 24 ([#47](https://github.com/TrigenSoftware/nanoviews/issues/47)) ([617cdd7](https://github.com/TrigenSoftware/nanoviews/commit/617cdd720143cf0c2877b10dc157157b0b8a5ca8))
* **router:** add the nanoviews integration of `@nano_kit/router` ([#53](https://github.com/TrigenSoftware/nanoviews/issues/53)) ([87fb7f6](https://github.com/TrigenSoftware/nanoviews/commit/87fb7f648fa02de430a7896ea8b677606383a3ab))
* **ssr:** add server entrypoint ([#164](https://github.com/TrigenSoftware/nanoviews/issues/164)) ([eefd560](https://github.com/TrigenSoftware/nanoviews/commit/eefd5606bfdb477409f649be3b34e67d3da7dd91))
* **storybook,storybook-vite,testing-library:** publish the packages and rework the story API ([#5](https://github.com/TrigenSoftware/nanoviews/issues/5)) ([6d72f43](https://github.com/TrigenSoftware/nanoviews/commit/6d72f4354f6ccf206115c14e7d748d4c014d9e65))
* **storybook,testing-library:** return a composed story unbuilt, like a component instance ([#77](https://github.com/TrigenSoftware/nanoviews/issues/77)) ([786d0b9](https://github.com/TrigenSoftware/nanoviews/commit/786d0b91cff0392180f0c56618912b163dc2f668))

### Bug Fixes

* **agera,kida,nanoviews,query:** run user reducers and event handlers untracked ([#193](https://github.com/TrigenSoftware/nanoviews/issues/193)) ([03c78db](https://github.com/TrigenSoftware/nanoviews/commit/03c78db4332524c25393098980731c222a938647))
* **deps:** update dependency magic-string to v1 ([#175](https://github.com/TrigenSoftware/nanoviews/issues/175)) ([fbf537c](https://github.com/TrigenSoftware/nanoviews/commit/fbf537c7d8d77bf99eb05b891fe2ba334de8455f))
* **deps:** update dependency starlight-llms-txt to ^0.11.0 ([#85](https://github.com/TrigenSoftware/nanoviews/issues/85)) ([4ff267b](https://github.com/TrigenSoftware/nanoviews/commit/4ff267bcb05ea354dbf225ae7302518ed818be46))
* **deps:** update nano_kit packages to 2.0.0 ([#81](https://github.com/TrigenSoftware/nanoviews/issues/81)) ([0e2da00](https://github.com/TrigenSoftware/nanoviews/commit/0e2da00d15d36ab3a08a4d07b554a234659ded83))
* **deps:** update nano_kit packages to 2.0.0-prerelease.20260919114914 ([71ed3a4](https://github.com/TrigenSoftware/nanoviews/commit/71ed3a410e6481e1213416b75ff53201ddbc0b51))
* **deps:** update nano_kit packages to 2.0.0-prerelease.20260927130800 ([#50](https://github.com/TrigenSoftware/nanoviews/issues/50)) ([ed214f9](https://github.com/TrigenSoftware/nanoviews/commit/ed214f97b73efb3149185d83119312abf000b0f4))
* **deps:** update nano_kit packages to 2.0.0-prerelease.20261008124401 ([#71](https://github.com/TrigenSoftware/nanoviews/issues/71)) ([1378608](https://github.com/TrigenSoftware/nanoviews/commit/1378608d9dcb7efd507774b0298b1079fce592d4))
* **deps:** update nano_kit packages to 2.0.0-prerelease.20261014204046 ([#73](https://github.com/TrigenSoftware/nanoviews/issues/73)) ([3eb3bc3](https://github.com/TrigenSoftware/nanoviews/commit/3eb3bc39880a27a94b9aac81e0a77d1d352371f4))
* **kida:** keep a `resolved` factory unstarted until the first read ([#221](https://github.com/TrigenSoftware/nanoviews/issues/221)) ([bc13a53](https://github.com/TrigenSoftware/nanoviews/commit/bc13a53dc9652b27606a3a0acae5aa319a34d27a))
* **kida:** keep a child write in the caller's context ([#198](https://github.com/TrigenSoftware/nanoviews/issues/198)) ([0816533](https://github.com/TrigenSoftware/nanoviews/commit/0816533769ca523e64fcca760546b22716c89847))
* **kida:** type `toAccessor` by what it actually returns ([#208](https://github.com/TrigenSoftware/nanoviews/issues/208)) ([024e812](https://github.com/TrigenSoftware/nanoviews/commit/024e81231b894245199c1a8962eb709b36513b86))
* **nanoviews:** apply multi-word and custom style properties ([#195](https://github.com/TrigenSoftware/nanoviews/issues/195)) ([3270183](https://github.com/TrigenSoftware/nanoviews/commit/3270183ca2b2afe591c2ef5d8af3e8ce0a2ee873))
* **nanoviews:** drop the React-only attribute keys ([#19](https://github.com/TrigenSoftware/nanoviews/issues/19)) ([58b8ffd](https://github.com/TrigenSoftware/nanoviews/commit/58b8ffd957fe88b98c35a3c5494f055d23e78e1c))
* **nanoviews:** fire every `on*` prop, not just the bubbling ones ([#204](https://github.com/TrigenSoftware/nanoviews/issues/204)) ([42e613b](https://github.com/TrigenSoftware/nanoviews/commit/42e613b08b72bbabe0c7766780980d452bd1546a))
* **nanoviews:** keep the `uninspected` mark on the rows of a read-only `for_` ([#46](https://github.com/TrigenSoftware/nanoviews/issues/46)) ([f02d052](https://github.com/TrigenSoftware/nanoviews/commit/f02d0522cd15c8100e1f9e317b55aebf7b61a16a))
* **nanoviews:** let `false` remove a boolean attribute ([#18](https://github.com/TrigenSoftware/nanoviews/issues/18)) ([7739fcb](https://github.com/TrigenSoftware/nanoviews/commit/7739fcbc2fdcb5963162fbd033c5c2f225aa0663))
* **nanoviews:** let a slot reach `children$` and fail loudly when undeclared ([#10](https://github.com/TrigenSoftware/nanoviews/issues/10)) ([eea8827](https://github.com/TrigenSoftware/nanoviews/commit/eea88271456fd57186fe48fef2fbd77098471474))
* **nanoviews:** show the `for_` placeholder when there is no array at all ([#205](https://github.com/TrigenSoftware/nanoviews/issues/205)) ([6e6568b](https://github.com/TrigenSoftware/nanoviews/commit/6e6568bc0afc53838752284937f3b6d74d06e16c))
* **nanoviews:** type `style` objects without installing `csstype` separately ([#63](https://github.com/TrigenSoftware/nanoviews/issues/63)) ([89c7879](https://github.com/TrigenSoftware/nanoviews/commit/89c7879dcbc8e710a9b9dd59ff348266882a001d))
* **nanoviews:** type `throw_` as `never` ([#11](https://github.com/TrigenSoftware/nanoviews/issues/11)) ([79a85da](https://github.com/TrigenSoftware/nanoviews/commit/79a85da7be4df3cbc110db287d61ed7d2e85c36f))
* **nanoviews:** type the value of a `when_` child inside `match_` ([#65](https://github.com/TrigenSoftware/nanoviews/issues/65)) ([a10b537](https://github.com/TrigenSoftware/nanoviews/commit/a10b537a455926eb529208be126af55657634679))
* **nanoviews:** unmount a fragment whose children render nothing ([#64](https://github.com/TrigenSoftware/nanoviews/issues/64)) ([26b05fd](https://github.com/TrigenSoftware/nanoviews/commit/26b05fdcaf35a99e836434e4a30a13dfd3429587))
* **router:** preserve `statusCode` of loadable `notFound` pages ([#166](https://github.com/TrigenSoftware/nanoviews/issues/166)) ([40da5a6](https://github.com/TrigenSoftware/nanoviews/commit/40da5a6c688e7406242267e1a973f974a0f3843c))
* **storybook:** apply the annotations of `setProjectAnnotations` to composed stories ([#66](https://github.com/TrigenSoftware/nanoviews/issues/66)) ([8d91e4c](https://github.com/TrigenSoftware/nanoviews/commit/8d91e4cc76c6302c2713732afebb6ae2398900b8))
* **storybook:** derive plain args from the `Signalish` props of a component ([#36](https://github.com/TrigenSoftware/nanoviews/issues/36)) ([307ece7](https://github.com/TrigenSoftware/nanoviews/commit/307ece7cc4b609a4fcaa1e96fb91b21fc5b61009)), closes [#28](https://github.com/TrigenSoftware/nanoviews/issues/28)
* **storybook:** render a story inside the `context$` of its decorator ([#72](https://github.com/TrigenSoftware/nanoviews/issues/72)) ([53b8f48](https://github.com/TrigenSoftware/nanoviews/commit/53b8f48801e40c0cc49c52abe25ef83fddd5a873))

### Performance Improvements

* **agera,kida,store:** replace `morph` with the signal constructor protocol ([#197](https://github.com/TrigenSoftware/nanoviews/issues/197)) ([23b3370](https://github.com/TrigenSoftware/nanoviews/commit/23b337007b4898d5e0d2fc0e4e127a2df71d392e))
* **agera,nanoviews:** cut allocations and graph work on the binding paths ([#196](https://github.com/TrigenSoftware/nanoviews/issues/196)) ([3d1c93b](https://github.com/TrigenSoftware/nanoviews/commit/3d1c93b987f5ee8e161c42005b07b9ab11a2a63f))
* **agera:** speed up effect runs by splitting warmup and rerun paths ([#178](https://github.com/TrigenSoftware/nanoviews/issues/178)) ([f550458](https://github.com/TrigenSoftware/nanoviews/commit/f5504584815c8fe2df16fef44001bccb32ed7574))
* **benchmark-nanoviews:** take the row key and drop `record` ([#218](https://github.com/TrigenSoftware/nanoviews/issues/218)) ([66e9ee3](https://github.com/TrigenSoftware/nanoviews/commit/66e9ee32eac096ffc09d849414bbeb3f7e1abe02))
* **nanoviews:** clear a row range with `replaceChildren` ([#216](https://github.com/TrigenSoftware/nanoviews/issues/216)) ([5942baf](https://github.com/TrigenSoftware/nanoviews/commit/5942baf23c5f9d1b0ade019ea87c7e71cc62d2fe))
* **nanoviews:** create the effect attribute registry on first use ([#213](https://github.com/TrigenSoftware/nanoviews/issues/213)) ([4113217](https://github.com/TrigenSoftware/nanoviews/commit/4113217ab64965346616169fef84176a65a7105e))
* **nanoviews:** inline the property and event names in the control effect attributes ([#33](https://github.com/TrigenSoftware/nanoviews/issues/33)) ([ca9d009](https://github.com/TrigenSoftware/nanoviews/commit/ca9d0093d39c9beac1623963745c34c9f937f6ee))
* **nanoviews:** join a class list with no accessors once, without an effect ([#41](https://github.com/TrigenSoftware/nanoviews/issues/41)) ([d1038cf](https://github.com/TrigenSoftware/nanoviews/commit/d1038cfcb515ced73feba5d87ae1d27a57125aed))
* **nanoviews:** wake only the rows whose value changed ([#202](https://github.com/TrigenSoftware/nanoviews/issues/202)) ([c71cc9c](https://github.com/TrigenSoftware/nanoviews/commit/c71cc9cfb6e28c4620aa8706be21941ab835b9ce))
