import {
  type Accessor,
  isAccessor,
  isFunction,
  deferEffect,
  untracked,
  $get
} from 'kida'
import type {
  ClassPart,
  Primitive,
  CustomEventWatcher,
  CustomEvents,
  ElementRef,
  StyleValue,
  TargetEventHandler,
  AttributeSetter,
  AttributeRecord
} from '../types/index.js'
import { isEmpty } from '../utils.js'
import { cx } from './classList.js'
import { setStyle } from './style.js'

// Born at the first definition: with `defineCustomEvent` shaken out nothing
// assigns the binding, and the lookup folds away
let customEvents: Map<string, CustomEventWatcher> | undefined

// A boolean attribute is switched off by its absence, so `false` leaves it
// out, the way a React reader expects. The enumerated attributes and the
// `aria-*` and `data-*` families carry the literal string instead
function isEmptyAttribute(name: string, value: unknown) {
  return isEmpty(value) || value === false && !/^(?:aria-|data-|draggable$|contentEditable$|spellCheck$)/.test(name)
}

export function setAttribute(element: Element, name: string, $value: unknown) {
  if (name === 'autoFocus') {
    if ($get($value)) {
      deferEffect(() => (element as HTMLElement).focus())
    }
  } else if (name === 'style') {
    setStyle(element as HTMLElement | SVGElement, $value as StyleValue)
  } else {
    if (name === 'class' && Array.isArray($value)) {
      $value = cx($value as readonly ClassPart[])
    }

    if (isAccessor($value)) {
      let value: Primitive

      deferEffect(() => {
        const prev = value

        value = ($value as Accessor<Primitive>)()

        // A function, those of `is` and `when` too, runs on every change of
        // what it reads and often comes to the same value. Writing that again
        // costs a write, and in Chromium a write of `min`, `max` or `step`
        // wipes a half-typed date, even with the same value
        if (value !== prev) {
          if (isEmptyAttribute(name, value)) {
            element.removeAttribute(name)
          } else {
            element.setAttribute(name, value as string)
          }
        }
      }, true)
    } else if (!isEmptyAttribute(name, $value)) {
      element.setAttribute(name, $value as string)
    }
  }
}

// Called once the loop over the attributes is done, so that a callback gets the
// element with all of them, whatever the order of the keys
export function setRef(element: Element, ref: ElementRef<Element>) {
  if (isFunction(ref)) {
    ref(element)

    // `show_` hides the element and keeps it, so a pause does not let go of it
    deferEffect(() => () => ref(null), true)
  } else if (ref) {
    for (const item of ref) {
      setRef(element, item)
    }
  }
}

export function isEventHandler(key: string, value: unknown): value is TargetEventHandler {
  return key.startsWith('on') && isFunction(value)
}

// Building the event name allocates a string the browser has to atomize on
// every `addEventListener`; keyed by the prop name, the same string object is
// handed over every time
const eventNames: Record<string, string> = {}

export function setEventListener(element: Element, name: string, value: TargetEventHandler) {
  const watch = customEvents?.get(name)

  if (watch) {
    watch(
      element as HTMLElement,
      (...args: unknown[]) => untracked(() => (value as (...args: unknown[]) => unknown).apply(element, args))
    )

    return
  }

  // `onGotPointerCapture` and `onLostPointerCapture` end with `Capture`
  // themselves, and are ordinary bubbling events
  const capture = name.endsWith('Capture') && !name.endsWith('PointerCapture')

  element.addEventListener(
    eventNames[name] ??= name.slice(2, capture ? -7 : undefined).toLowerCase(),
    // A handler is user code: it must not subscribe whatever effect happens to
    // be running when the event is dispatched synchronously from inside one -
    // `autoFocus` calls `focus()` from an effect, and that is not exotic
    event => untracked(() => (value as EventListener).call(element, event)),
    capture
  )
}

/**
 * Set reactive attributes to element
 * @todo Maybe we can implement validation for dev build
 *       https://github.com/facebook/react/blob/2f8f7760223241665f472a2a9be16650473bce39/packages/react-dom-bindings/src/shared/ReactDOMUnknownPropertyHook.js
 *       https://github.com/facebook/react/blob/2f8f7760223241665f472a2a9be16650473bce39/packages/react-dom-bindings/src/client/ReactDOMComponent.js
 * @param element - Target element
 * @param attributes - Target attributes
 */
export function setAttributes<E extends Element, A extends object>(
  element: E,
  attributes: A,
  attributeSetter: AttributeSetter<E> = setAttribute
) {
  for (const key in attributes) {
    const value = (attributes as AttributeRecord)[key]

    if (isEventHandler(key, value)) {
      setEventListener(element, key, value)
    } else if (key !== 'ref') {
      attributeSetter(element, key, value, attributes as AttributeRecord)
    }
  }

  setRef(element, (attributes as { ref?: ElementRef<Element> }).ref)
}

/**
 * Define a custom event: a handler prop that every HTML and SVG element takes
 * beside `onClick`.
 *
 * The prop is typed by an augmentation of `CustomEvents`. An event is defined
 * before the elements that listen to it are built, and a second definition of
 * the same name takes the place of the first.
 * @param name - Name of the prop, `on` plus the PascalCase name of the event
 * @param watch - Called with each element that takes the handler, as it is
 *   built: listens to the element and calls the handler. What has to be undone
 *   goes into an `effect$`, as in a component
 * @example
 * ```ts
 * declare module 'nanoviews' {
 *   interface CustomEvents {
 *     onVisible: () => void
 *   }
 * }
 *
 * defineCustomEvent('onVisible', (element, handler) => {
 *   effect$(() => {
 *     const observer = new IntersectionObserver(([entry]) => {
 *       if (entry.isIntersecting) {
 *         handler()
 *       }
 *     })
 *
 *     observer.observe(element)
 *
 *     return () => observer.disconnect()
 *   })
 * })
 *
 * div({ onVisible: () => console.log('In view') })
 * ```
 */
export function defineCustomEvent<N extends keyof CustomEvents & `on${string}`>(
  name: N,
  watch: CustomEventWatcher<CustomEvents[N]>
) {
  (customEvents ??= new Map()).set(name, watch as CustomEventWatcher)
}
