# Changelog

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [2.1.8](https://github.com/TrigenSoftware/nanoviews/compare/v2.1.7...v2.1.8) (2027-01-02)

### Bug Fixes

* set `ref` once the element has all its attributes, whatever the order of the keys ([#161](https://github.com/TrigenSoftware/nanoviews/issues/161)) ([c82b881](https://github.com/TrigenSoftware/nanoviews/commit/c82b8811ded797348643c8207809345bf9c32987))
* set `srcSet` and `src` of an `img` last, so that Safari heeds its `loading`, `sizes` and `referrerPolicy` in any order of the keys ([#160](https://github.com/TrigenSoftware/nanoviews/issues/160)) ([4aae774](https://github.com/TrigenSoftware/nanoviews/commit/4aae77435e6c90ffa9d8c0099bd1fdf7c8bbb2a9))

## [2.1.7](https://github.com/TrigenSoftware/nanoviews/compare/v2.1.6...v2.1.7) (2026-12-31)

### Bug Fixes

* keep the element in a `ref` while `show_` hides it ([#157](https://github.com/TrigenSoftware/nanoviews/issues/157)) ([c577b9e](https://github.com/TrigenSoftware/nanoviews/commit/c577b9e1c0bd6f96b164f2bd7e24495371307d5d))

## [2.1.6](https://github.com/TrigenSoftware/nanoviews/compare/v2.1.5...v2.1.6) (2026-12-30)

### Bug Fixes

* type the events of `onSubmit`, `onBeforeInput` and `onEncrypted` by their own interfaces ([#155](https://github.com/TrigenSoftware/nanoviews/issues/155)) ([b883242](https://github.com/TrigenSoftware/nanoviews/commit/b88324238d9b5c8ad8968d8771c645b5c76c883e))

## [2.1.5](https://github.com/TrigenSoftware/nanoviews/compare/v2.1.4...v2.1.5) (2026-12-26)

### Bug Fixes

* keep the caret at the end when the value of a focused control is rewritten ([#153](https://github.com/TrigenSoftware/nanoviews/issues/153)) ([dc11ac9](https://github.com/TrigenSoftware/nanoviews/commit/dc11ac935d867e63bd119246979b80967a775831))
* type `currentTarget` by the element, and pass the type check of TypeScript 5 ([#152](https://github.com/TrigenSoftware/nanoviews/issues/152)) ([b5c194b](https://github.com/TrigenSoftware/nanoviews/commit/b5c194b4981ee87ecef0ff33f6dacadeaf10fff4))

## [2.1.4](https://github.com/TrigenSoftware/nanoviews/compare/v2.1.3...v2.1.4) (2026-12-26)

### Bug Fixes

* let a polymorphic component be the default target of another one ([#150](https://github.com/TrigenSoftware/nanoviews/issues/150)) ([c3619b3](https://github.com/TrigenSoftware/nanoviews/commit/c3619b392590ccd1bd58dc50f102f5c2ca8e4b62))

## [2.1.3](https://github.com/TrigenSoftware/nanoviews/compare/v2.1.2...v2.1.3) (2026-12-26)

### Bug Fixes

* require `as` in a `polymorphic$` component whose render has no default for it ([#148](https://github.com/TrigenSoftware/nanoviews/issues/148)) ([0db01b9](https://github.com/TrigenSoftware/nanoviews/commit/0db01b963634f230dca0e41406fdecee1e08ba69))

## [2.1.2](https://github.com/TrigenSoftware/nanoviews/compare/v2.1.1...v2.1.2) (2026-12-25)

### Bug Fixes

* let a bigint be a child, and take the `Primitive` type from `kida` ([#144](https://github.com/TrigenSoftware/nanoviews/issues/144)) ([aae9283](https://github.com/TrigenSoftware/nanoviews/commit/aae9283e8236a78c7257de2085351cc57b83407e))
* put the value of a range back when a bound that has cut it changes ([#147](https://github.com/TrigenSoftware/nanoviews/issues/147)) ([ac80082](https://github.com/TrigenSoftware/nanoviews/commit/ac800823f6bc0d8cf78afa01ab251a5de8d20598))
* write an attribute or a text only when its value changes ([#146](https://github.com/TrigenSoftware/nanoviews/issues/146)) ([77ed774](https://github.com/TrigenSoftware/nanoviews/commit/77ed774153c58a7132a4f543584074bfcb5f54e1))

## [2.1.1](https://github.com/TrigenSoftware/nanoviews/compare/v2.1.0...v2.1.1) (2026-12-24)

### Bug Fixes

* keep the types of the events of an element in `defineCustomEvent` ([#142](https://github.com/TrigenSoftware/nanoviews/issues/142)) ([2a7acc2](https://github.com/TrigenSoftware/nanoviews/commit/2a7acc24c9686526f80426c12f12523c025efbbd))

## [2.1.0](https://github.com/TrigenSoftware/nanoviews/compare/v2.0.0...v2.1.0) (2026-12-24)

### Features

* add `defineCustomEvent` to give elements handler props of their own ([#140](https://github.com/TrigenSoftware/nanoviews/issues/140)) ([19ecfd1](https://github.com/TrigenSoftware/nanoviews/commit/19ecfd1961c9eeae02bebcbe862eb38060fe89cd))

## [2.0.0](https://github.com/TrigenSoftware/nanoviews/compare/v1.2.2...v2.0.0) (2026-12-21)

### ⚠ BREAKING CHANGES

* all `@nano_kit/*` packages of an app have to be updated to 6 together with
  Nanoviews. `ValueOrAccessor`, `AnyValueOrAccessor`, `ValueOrSignal`, `ValueOrWritableSignal` and
  `MaybeAccessorValue` are removed from `nanoviews/store`, use `Signalish`, `AnySignalish` and
  `SignalishValue`. `canGoBack` and `CanGoBack$` are removed from `@nanoviews/router`, read
  `navigation.$canGoBack()`.
* the type of `ref` includes a list, so a component that calls the `ref` it received,
  `ref?.(element)`, puts it into the list of its element instead: `ref: [$own, ref]`.

### Features

* add `useId` for the ids that wire the elements of a component ([#125](https://github.com/TrigenSoftware/nanoviews/issues/125)) ([3a85300](https://github.com/TrigenSoftware/nanoviews/commit/3a85300f886ff540cb23642e6ec8bfa6f3d471a1))
* let `ref` take a list, as `class` does ([#139](https://github.com/TrigenSoftware/nanoviews/issues/139)) ([76470af](https://github.com/TrigenSoftware/nanoviews/commit/76470af8495d17a633c6746616e10d1e5f5529a0)), closes [#126](https://github.com/TrigenSoftware/nanoviews/issues/126)

### Bug Fixes

* update nano_kit packages to 6 ([#128](https://github.com/TrigenSoftware/nanoviews/issues/128)) ([76b7f51](https://github.com/TrigenSoftware/nanoviews/commit/76b7f51c8e10bd2bc9ea45a1a052dc41b4254844))

## [1.2.2](https://github.com/TrigenSoftware/nanoviews/compare/v1.2.1...v1.2.2) (2026-12-20)

### Bug Fixes

* check the props of a polymorphic component given in `as` of another ([#122](https://github.com/TrigenSoftware/nanoviews/issues/122)) ([de660ee](https://github.com/TrigenSoftware/nanoviews/commit/de660ee800cbe9380620f20e3b0beb79098782b4))

## [1.2.1](https://github.com/TrigenSoftware/nanoviews/compare/v1.1.2...v1.2.1) (2026-12-20)

### Bug Fixes

* check the box by a click on the `Indeterminate` state ([#119](https://github.com/TrigenSoftware/nanoviews/issues/119)) ([8b0b5f4](https://github.com/TrigenSoftware/nanoviews/commit/8b0b5f4ae110f3081a458e5bdf38fa3f94370556))
* put a control back to its signal when a capture handler stops the event ([#121](https://github.com/TrigenSoftware/nanoviews/issues/121)) ([abc5887](https://github.com/TrigenSoftware/nanoviews/commit/abc5887bded698642a6118a4cc591c99505ea736))

## [1.1.2](https://github.com/TrigenSoftware/nanoviews/compare/v1.1.1...v1.1.2) (2026-12-04)

### Bug Fixes

* let `img` and `link` take an empty `fetchPriority` ([#108](https://github.com/TrigenSoftware/nanoviews/issues/108)) ([fd71eaa](https://github.com/TrigenSoftware/nanoviews/commit/fd71eaa432b4824061339554c27090dda03ea077))

## [1.1.1](https://github.com/TrigenSoftware/nanoviews/compare/v1.0.1...v1.1.1) (2026-10-28)

### Bug Fixes

* build the child of a block with a plain value where the block is placed ([#90](https://github.com/TrigenSoftware/nanoviews/issues/90)) ([17454d3](https://github.com/TrigenSoftware/nanoviews/commit/17454d3f38010a2fdbedbcb2bcd42bba33398e04))

## [1.0.1](https://github.com/TrigenSoftware/nanoviews/compare/v1.0.0...v1.0.1) (2026-10-25)

### Bug Fixes

* reject an accessor of a list, `true` and `0` as the whole `class` ([#86](https://github.com/TrigenSoftware/nanoviews/issues/86)) ([57b5a9e](https://github.com/TrigenSoftware/nanoviews/commit/57b5a9e19d385727a20ed7d0ec7ca786e545b4d2))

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

* `classList` returns a plain string when there is no accessor among the parts.
  Its result type says which of the two comes back.
* `createEffectAttribute`, `value$`, `checked$`, `selected$`, `files$`, `ref$`,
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
* `props$` and the `Props$` type are no longer exported from `nanoviews`.
  Destructure the props in the render and pass them on as they came, reading a value with `$get`
  where an expression needs it.
* a boolean child, or an accessor that returns a boolean, renders nothing
  instead of the text `true` or `false`. Turn the value into a string to show it.
* children passed to a component or a slot whose render has no `children`
  parameter are a type error.
* element and block calls return descriptions instead
  of nodes, `div()('x')` describes the element and `div()('x')()` builds
  it, and a view is built only under `mount`, since bindings and
  `effect$` need its scope. `children$` is removed in favour of
  `component$`; `context` and `isolate` are `context$` and `isolate$`
  and take one child; `effect` and `effectScope` are no longer exported
  from `nanoviews`, use `effect$` in components and `effect` from
  `nanoviews/store` in stores. kida 2.0.0-prerelease.20260913103613 is
  required.
* import `provide`, `inject`, `getContext` and `run` from `nanoviews/store`
  instead of `nanoviews`.
* the `classList$` effect attribute is removed.
  Pass the parts to `class` instead: `class: ['button', () => $primary() && 'primary']`.
* the packages require Node.js 24 or newer.

### Features

* accept an `InjectionContext` instance in `context$` ([#42](https://github.com/TrigenSoftware/nanoviews/issues/42)) ([c3a07d8](https://github.com/TrigenSoftware/nanoviews/commit/c3a07d8ab078abfd795e7d91d07350ebb04d2c0c))
* accept read-only accessors in `value$`, `checked$` and `selected$` ([#32](https://github.com/TrigenSoftware/nanoviews/issues/32)) ([e902e6a](https://github.com/TrigenSoftware/nanoviews/commit/e902e6a165afe12d2fba42a4e2b435647f24c9d4))
* add `as_` to hand a row through a transform ([#207](https://github.com/TrigenSoftware/nanoviews/issues/207)) ([2891ec4](https://github.com/TrigenSoftware/nanoviews/commit/2891ec4987cb2358c235739b430d6445b0325615))
* add `match_` for a cascade of conditions ([#219](https://github.com/TrigenSoftware/nanoviews/issues/219)) ([1065b20](https://github.com/TrigenSoftware/nanoviews/commit/1065b204d8e09b1b1cf82353ac7a34d6b1d33e1a))
* add `polymorphic$` for components that render the target given in `as` ([#76](https://github.com/TrigenSoftware/nanoviews/issues/76)) ([3a72092](https://github.com/TrigenSoftware/nanoviews/commit/3a720924c982b58e707d1c1d2867a8fc2fd533b7))
* add `props$` to read any prop in accessor form ([#212](https://github.com/TrigenSoftware/nanoviews/issues/212)) ([3cd1d77](https://github.com/TrigenSoftware/nanoviews/commit/3cd1d7709fc721ae2ff87ccfda648e9d4313758c))
* add `show_` with pausable effect scopes ([#225](https://github.com/TrigenSoftware/nanoviews/issues/225)) ([4c2490d](https://github.com/TrigenSoftware/nanoviews/commit/4c2490d58a22f83337496b8e5bb8a896873abc93))
* add `show_switch_` and `show_match_` that keep every case alive ([#51](https://github.com/TrigenSoftware/nanoviews/issues/51)) ([2898695](https://github.com/TrigenSoftware/nanoviews/commit/28986958fed09735cd3d8e7ca3b0647434245022))
* add the `nanoviews/svg` entry point ([#21](https://github.com/TrigenSoftware/nanoviews/issues/21)) ([a0ecfe9](https://github.com/TrigenSoftware/nanoviews/commit/a0ecfe9662623cc1567a2dbf8941fc3a387220ed))
* bind ref, style, autoFocus and the form controls through attributes ([#40](https://github.com/TrigenSoftware/nanoviews/issues/40)) ([98c2690](https://github.com/TrigenSoftware/nanoviews/commit/98c2690a8e83c04b1d211cfa8035b6448f96e563))
* bottom-up deferred effect scopes ([#189](https://github.com/TrigenSoftware/nanoviews/issues/189)) ([dd3169f](https://github.com/TrigenSoftware/nanoviews/commit/dd3169fbddcffbb3d8000f1f6127e40c37ec2386))
* expose `swap_`, the block `if_` and `switch_` are built on ([#203](https://github.com/TrigenSoftware/nanoviews/issues/203)) ([9fc639f](https://github.com/TrigenSoftware/nanoviews/commit/9fc639f339b97e3518ce0f8e60e12a1628eb9900))
* hand the tracking key to the row ([#217](https://github.com/TrigenSoftware/nanoviews/issues/217)) ([34948cd](https://github.com/TrigenSoftware/nanoviews/commit/34948cdc1b30a15a6400008b77522746f5fa0685))
* infer from the render whether a component takes children ([#44](https://github.com/TrigenSoftware/nanoviews/issues/44)) ([6553633](https://github.com/TrigenSoftware/nanoviews/commit/65536333a40b87fa6d2812e0777b529675bb6432))
* lazy descriptions, `component$` and slots ([#22](https://github.com/TrigenSoftware/nanoviews/issues/22)) ([68bbe84](https://github.com/TrigenSoftware/nanoviews/commit/68bbe849f2c2dc153d7b9b8d9745a9fa1058573b))
* let an effect attribute name the element it sits on ([#206](https://github.com/TrigenSoftware/nanoviews/issues/206)) ([215f157](https://github.com/TrigenSoftware/nanoviews/commit/215f157c4070484e0aa2ab00f09add9b0e73d0e4))
* remove `props$` from the main entry ([#52](https://github.com/TrigenSoftware/nanoviews/issues/52)) ([d7929da](https://github.com/TrigenSoftware/nanoviews/commit/d7929da16cecafa804842907440d320fd7474537)), closes [#30](https://github.com/TrigenSoftware/nanoviews/issues/30)
* remove `provide`, `inject`, `getContext` and `run` from the main entry ([#45](https://github.com/TrigenSoftware/nanoviews/issues/45)) ([47cca5a](https://github.com/TrigenSoftware/nanoviews/commit/47cca5a26ea214608a8c5651147cc6ca6a5c3864))
* rename `$$children`, `$$slot` and `$$slots` to a trailing `$` ([#209](https://github.com/TrigenSoftware/nanoviews/issues/209)) ([47f794b](https://github.com/TrigenSoftware/nanoviews/commit/47f794b518b53090cd1645dfd1bb2eb981da9c43)), references [#188](https://github.com/TrigenSoftware/nanoviews/issues/188)
* rename `ValueOrAccessor` to `Signalish` ([#210](https://github.com/TrigenSoftware/nanoviews/issues/210)) ([c42723a](https://github.com/TrigenSoftware/nanoviews/commit/c42723a56944cea0f3935b1456a45b607924f0a9))
* rename effect attributes from `$$name` to `name$` ([#188](https://github.com/TrigenSoftware/nanoviews/issues/188)) ([468a293](https://github.com/TrigenSoftware/nanoviews/commit/468a293e6f39ff032618ecc302e21d0b755cbe21))
* rename the truthy and falsy narrowing types ([#211](https://github.com/TrigenSoftware/nanoviews/issues/211)) ([577c49d](https://github.com/TrigenSoftware/nanoviews/commit/577c49d059ff400ac3c8673d4bf414faa739739a))
* render nothing for `true` and `false` children ([#43](https://github.com/TrigenSoftware/nanoviews/issues/43)) ([fc3b714](https://github.com/TrigenSoftware/nanoviews/commit/fc3b714e1455bebefd24244eed15f45bdfd51d2e))
* require Node.js 24 ([#47](https://github.com/TrigenSoftware/nanoviews/issues/47)) ([617cdd7](https://github.com/TrigenSoftware/nanoviews/commit/617cdd720143cf0c2877b10dc157157b0b8a5ca8))
* support `classList$` on SVG elements ([#35](https://github.com/TrigenSoftware/nanoviews/issues/35)) ([6db45a3](https://github.com/TrigenSoftware/nanoviews/commit/6db45a3980bec845d548a44f8b671cc7e4397d09)), closes [#29](https://github.com/TrigenSoftware/nanoviews/issues/29)
* take class lists in the `class` attribute ([#38](https://github.com/TrigenSoftware/nanoviews/issues/38)) ([36fc036](https://github.com/TrigenSoftware/nanoviews/commit/36fc0365863ecb43345c80997ec9780853c480d9))
* type modern HTML attributes and events ([#34](https://github.com/TrigenSoftware/nanoviews/issues/34)) ([7df71c2](https://github.com/TrigenSoftware/nanoviews/commit/7df71c2ea9222d156e67676f41ef73b5661e54d7))

### Bug Fixes

* apply multi-word and custom style properties ([#195](https://github.com/TrigenSoftware/nanoviews/issues/195)) ([3270183](https://github.com/TrigenSoftware/nanoviews/commit/3270183ca2b2afe591c2ef5d8af3e8ce0a2ee873))
* drop the React-only attribute keys ([#19](https://github.com/TrigenSoftware/nanoviews/issues/19)) ([58b8ffd](https://github.com/TrigenSoftware/nanoviews/commit/58b8ffd957fe88b98c35a3c5494f055d23e78e1c))
* fire every `on*` prop, not just the bubbling ones ([#204](https://github.com/TrigenSoftware/nanoviews/issues/204)) ([42e613b](https://github.com/TrigenSoftware/nanoviews/commit/42e613b08b72bbabe0c7766780980d452bd1546a))
* keep the `uninspected` mark on the rows of a read-only `for_` ([#46](https://github.com/TrigenSoftware/nanoviews/issues/46)) ([f02d052](https://github.com/TrigenSoftware/nanoviews/commit/f02d0522cd15c8100e1f9e317b55aebf7b61a16a))
* let `false` remove a boolean attribute ([#18](https://github.com/TrigenSoftware/nanoviews/issues/18)) ([7739fcb](https://github.com/TrigenSoftware/nanoviews/commit/7739fcbc2fdcb5963162fbd033c5c2f225aa0663))
* let a slot reach `children$` and fail loudly when undeclared ([#10](https://github.com/TrigenSoftware/nanoviews/issues/10)) ([eea8827](https://github.com/TrigenSoftware/nanoviews/commit/eea88271456fd57186fe48fef2fbd77098471474))
* run user reducers and event handlers untracked ([#193](https://github.com/TrigenSoftware/nanoviews/issues/193)) ([03c78db](https://github.com/TrigenSoftware/nanoviews/commit/03c78db4332524c25393098980731c222a938647))
* show the `for_` placeholder when there is no array at all ([#205](https://github.com/TrigenSoftware/nanoviews/issues/205)) ([6e6568b](https://github.com/TrigenSoftware/nanoviews/commit/6e6568bc0afc53838752284937f3b6d74d06e16c))
* type `style` objects without installing `csstype` separately ([#63](https://github.com/TrigenSoftware/nanoviews/issues/63)) ([89c7879](https://github.com/TrigenSoftware/nanoviews/commit/89c7879dcbc8e710a9b9dd59ff348266882a001d))
* type `throw_` as `never` ([#11](https://github.com/TrigenSoftware/nanoviews/issues/11)) ([79a85da](https://github.com/TrigenSoftware/nanoviews/commit/79a85da7be4df3cbc110db287d61ed7d2e85c36f))
* type the value of a `when_` child inside `match_` ([#65](https://github.com/TrigenSoftware/nanoviews/issues/65)) ([a10b537](https://github.com/TrigenSoftware/nanoviews/commit/a10b537a455926eb529208be126af55657634679))
* unmount a fragment whose children render nothing ([#64](https://github.com/TrigenSoftware/nanoviews/issues/64)) ([26b05fd](https://github.com/TrigenSoftware/nanoviews/commit/26b05fdcaf35a99e836434e4a30a13dfd3429587))

### Performance Improvements

* clear a row range with `replaceChildren` ([#216](https://github.com/TrigenSoftware/nanoviews/issues/216)) ([5942baf](https://github.com/TrigenSoftware/nanoviews/commit/5942baf23c5f9d1b0ade019ea87c7e71cc62d2fe))
* create the effect attribute registry on first use ([#213](https://github.com/TrigenSoftware/nanoviews/issues/213)) ([4113217](https://github.com/TrigenSoftware/nanoviews/commit/4113217ab64965346616169fef84176a65a7105e))
* cut allocations and graph work on the binding paths ([#196](https://github.com/TrigenSoftware/nanoviews/issues/196)) ([3d1c93b](https://github.com/TrigenSoftware/nanoviews/commit/3d1c93b987f5ee8e161c42005b07b9ab11a2a63f))
* inline the property and event names in the control effect attributes ([#33](https://github.com/TrigenSoftware/nanoviews/issues/33)) ([ca9d009](https://github.com/TrigenSoftware/nanoviews/commit/ca9d0093d39c9beac1623963745c34c9f937f6ee))
* join a class list with no accessors once, without an effect ([#41](https://github.com/TrigenSoftware/nanoviews/issues/41)) ([d1038cf](https://github.com/TrigenSoftware/nanoviews/commit/d1038cfcb515ced73feba5d87ae1d27a57125aed))
* wake only the rows whose value changed ([#202](https://github.com/TrigenSoftware/nanoviews/issues/202)) ([c71cc9c](https://github.com/TrigenSoftware/nanoviews/commit/c71cc9cfb6e28c4620aa8706be21941ab835b9ce))

## [1.0.0-alpha.9](https://github.com/TrigenSoftware/nano_kit/compare/nanoviews%401.0.0-alpha.8...nanoviews%401.0.0-alpha.9) (2026-07-12)

### Bug Fixes

* support TypeScript 7 ([#156](https://github.com/TrigenSoftware/nano_kit/issues/156)) ([6d9edce](https://github.com/TrigenSoftware/nano_kit/commit/6d9edce57bd709859deb9cf86d9a982ab7cf4a11))

## [1.0.0-alpha.8](https://github.com/TrigenSoftware/nano_kit/compare/nanoviews@1.0.0-alpha.7...nanoviews@1.0.0-alpha.8) (2026-06-09)

### Bug Fixes

* use oxlint ([#135](https://github.com/TrigenSoftware/nano_kit/issues/135)) ([e16f28a](https://github.com/TrigenSoftware/nano_kit/commit/e16f28a22549f911a8c133e83d46a945b05aac85))

## [1.0.0-alpha.7](https://github.com/TrigenSoftware/nano_kit/compare/nanoviews@1.0.0-alpha.6...nanoviews@1.0.0-alpha.7) (2026-05-09)

### Bug Fixes

* fix generated sourcemaps ([cd3457f](https://github.com/TrigenSoftware/nano_kit/commit/cd3457f3c5550266f8b233d35f672febf8dbaa7b))

## [1.0.0-alpha.6](https://github.com/TrigenSoftware/nano_kit/compare/nanoviews@1.0.0-alpha.5...nanoviews@1.0.0-alpha.6) (2026-04-12)

### Features

* move `FalsyValue` type to kida ([52bb15c](https://github.com/TrigenSoftware/nano_kit/commit/52bb15cc82a1759a9219142b62a75a54b1d2b023))
* move `isEmpty` and `subscribeAny` to kida ([3470bbe](https://github.com/TrigenSoftware/nano_kit/commit/3470bbe77908e0438f016fc01f4528cbd5c1f526))

## [1.0.0-alpha.5](https://github.com/TrigenSoftware/nano_kit/compare/nanoviews@1.0.0-alpha.4...nanoviews@1.0.0-alpha.5) (2026-02-15)

### Features

* new naming convention ([d57dde0](https://github.com/TrigenSoftware/nano_kit/commit/d57dde09aaff6069ce17ba4c3b668a87c157f51d))
* sync with updated agera ([f258bdf](https://github.com/TrigenSoftware/nano_kit/commit/f258bdf12e9dcc149873e8badf49f8dcea35490e))

### Bug Fixes

* use new batch and observer apis ([b270a2b](https://github.com/TrigenSoftware/nano_kit/commit/b270a2b468eb1ee3e3c173229b114aff27381c03))

### Performance Improvements

* disable minification ([3d6ad47](https://github.com/TrigenSoftware/nano_kit/commit/3d6ad47eb8cca42002d71f865cd6d136f9eada5a))

## [1.0.0-alpha.4](https://github.com/TrigenSoftware/nano_kit/compare/nanoviews@1.0.0-alpha.3...nanoviews@1.0.0-alpha.4) (2025-11-17)

### Bug Fixes

* use esbuild for minification ([2e48553](https://github.com/TrigenSoftware/nano_kit/commit/2e48553b567e56cc88f68c4a14936b715b1c0577))

## 1.0.0-alpha.3 (2025-11-15)

### Features

* add classList$ effect attribute ([c2b5328](https://github.com/TrigenSoftware/nano_kit/commit/c2b5328c47f320562ceae7d5368cd682e5152dbb))
* migrate kida and nanoviews to agera ([#52](https://github.com/TrigenSoftware/nano_kit/issues/52)) ([382d526](https://github.com/TrigenSoftware/nano_kit/commit/382d526dd3a4d4f1bad2fa29e4fefcf5fd9cab47))
* migrate to @nanoviews/stores ([1dfc895](https://github.com/TrigenSoftware/nano_kit/commit/1dfc8955ed5b7b120d8b47da58b2a8dd3fd9fc64))
* migrate to Kida and major refactoring ([40af9a1](https://github.com/TrigenSoftware/nano_kit/commit/40af9a1615c314d17b9757ccc22b7a383c54026d))
* predefined loop trackers ([823860c](https://github.com/TrigenSoftware/nano_kit/commit/823860cc477353ac0a729d286267934b6af3b3c9))
* remove static values support from controls effect attributes ([c6988d1](https://github.com/TrigenSoftware/nano_kit/commit/c6988d1b9d9e34952939b9b8fab149820c9e43e4))
* support accessors ([6a264ef](https://github.com/TrigenSoftware/nano_kit/commit/6a264efcd17707fa627887fbd08459f7c0ffb21f))

### Bug Fixes

* effect attribute tree-shaking fix ([4fbd3a3](https://github.com/TrigenSoftware/nano_kit/commit/4fbd3a3a7145c5fd3e03137172fd8c56c0f9c1f7))
* remove useless `run` call ([0658340](https://github.com/TrigenSoftware/nano_kit/commit/0658340b8794240f9330f44b477340e97d22a4d0))
