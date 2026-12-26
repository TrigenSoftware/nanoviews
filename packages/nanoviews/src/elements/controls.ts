import {
  type Accessor,
  $get,
  deferEffect,
  isAccessor,
  isEmpty,
  isWritable,
  untracked
} from 'kida'
import {
  type AttributeRecord,
  type Attributes,
  Indeterminate,
  createVoidElement,
  createElement,
  setAttribute
} from '../internals/index.js'

type InputElement = HTMLInputElement | HTMLTextAreaElement

type InputProperty = 'checked' | 'defaultChecked' | 'value' | 'defaultValue'

// The attributes that the browser holds the value of a range to
const BOUNDS = ['min', 'max', 'step']

function setInput(
  input: InputElement,
  property: InputProperty,
  next: unknown
) {
  if (property === 'checked') {
    // The third state is a flag of its own: the check underneath is cleared,
    // so a click always checks the box, whatever it was before
    (input as HTMLInputElement).checked = next === true;
    (input as HTMLInputElement).indeterminate = next === Indeterminate
  } else if (property === 'defaultChecked') {
    (input as HTMLInputElement).defaultChecked = next as boolean
  } else if (property === 'defaultValue') {
    input.defaultValue = next as string
  } else if (input.matches(':focus')) {
    // The user is in the control: the value it already shows is left alone,
    // for the caret and an IME composition. A different one moves the caret
    // to the end: one that stood there stays, as the user types on from it,
    // and any other is put back. The selection is `null` on the types without
    // one, `number` or `email` say
    if (input.value !== next) {
      const { value, selectionStart, selectionEnd, selectionDirection } = input

      input.value = next as string

      if (selectionStart !== null && selectionStart < value.length) {
        input.setSelectionRange(selectionStart, selectionEnd, selectionDirection!)
      }
    }
  } else {
    // Written even when equal: the write sets the dirty flag, which keeps a
    // default set later from replacing the value
    input.value = next as string
  }
}

function setInputAttribute(
  input: InputElement,
  name: string,
  value: unknown,
  attributes: AttributeRecord
) {
  const isLive = name === 'checked' || name === 'value'

  // The state of a control and its default are properties, bound through an
  // accessor or set once by a plain value; every other attribute stays an
  // attribute
  if (isLive || name === 'defaultChecked' || name === 'defaultValue') {
    // The accessor is typed as one of `unknown`: the writer casts the value
    // to the property it writes
    if (isAccessor<Accessor<unknown>>(value)) {
      // An empty value is an empty text, and no check either
      const apply = () => setInput(input, name, value() ?? '')

      deferEffect(apply, true)

      // The browser cuts the value of a range to its bounds and does not keep
      // what it was given, so it is written again after each of them. Deferred
      // to stand after the bound itself, whatever the order of the keys
      for (const bound of BOUNDS) {
        if (bound in attributes) {
          deferEffect(() => {
            $get(attributes[bound])

            // Asked here, as the type may be a signal. The other types keep
            // their value, and a write would wipe what the user is typing, a
            // `1e` in a number say
            if (input.type === 'range') {
              untracked(apply)
            }
          })
        }
      }

      // The state, and the state only, is two-way: the user's input goes to
      // a writable signal. A read-only accessor, a computed say, only drives
      // the control
      if (isLive) {
        const listener = (event: Event) => {
          // Stopped by a capture handler of the control: the input is refused,
          // and the control goes back to what the accessor holds. Neither
          // `input` nor `change` can be prevented, so this is the only sign
          // oxlint-disable-next-line typescript/no-deprecated
          if (event.cancelBubble) {
            apply()
          } else if (isWritable(value)) {
            value((input as HTMLInputElement)[name])
          }
        }

        // In the capture phase to hear a stopped event too, and deferred to
        // stand after every capture handler, whatever the order of the keys
        deferEffect(() => input.addEventListener(
          name === 'checked' ? 'change' : 'input',
          listener,
          true
        ))
      }
    } else if (!isEmpty(value)) {
      setInput(input, name, value)
    }
  } else {
    setAttribute(input, name, value)
  }
}

/* @__NO_SIDE_EFFECTS__ */
export function input(attributes?: Attributes<'input'>) {
  return createVoidElement('input', attributes, setInputAttribute)
}

/* @__NO_SIDE_EFFECTS__ */
export function textarea(attributes?: Attributes<'textarea'>) {
  return createVoidElement('textarea', attributes, setInputAttribute)
}

type SelectedProperty = 'selected' | 'defaultSelected'

// Every option gets the property written: `selected` for the value,
// `defaultSelected` for the default
function selectOptions(
  select: HTMLSelectElement,
  property: SelectedProperty,
  values: unknown
) {
  const options = select.options
  const isList = Array.isArray(values)

  for (let i = 0, len = options.length, option: HTMLOptionElement; i < len; i++) {
    option = options[i]
    option[property] = isList
      ? values.includes(option.value)
      : values === option.value
  }
}

function setSelectAttribute(
  select: HTMLSelectElement,
  name: string,
  value: unknown
) {
  const isLive = name === 'value'

  if (isLive || name === 'defaultValue') {
    // A plain empty value has nothing to select
    if (!isEmpty(value)) {
      const property: SelectedProperty = isLive ? 'selected' : 'defaultSelected'
      const apply = () => selectOptions(select, property, $get(value))

      // The options come after the attributes, so a plain value is applied
      // by the observer, once the children are in. The options built later,
      // by a `for_` or async data, and an option whose `value` attribute or
      // text changes come the same way, a microtask later, as in Svelte. The
      // read is untracked there, the callback runs outside any effect.
      // `attributeFilter` implies `attributes`
      new MutationObserver(apply).observe(select, {
        childList: true,
        subtree: true,
        characterData: true,
        attributeFilter: ['value']
      })

      if (isAccessor(value)) {
        // Deferred on purpose: the first run lands at the scope start, once
        // the tree is in. Tracked, so it follows the accessor
        deferEffect(apply)

        // The signal is written by the user only, on a change, and a refused
        // one is put back, as in an input
        if (isLive) {
          const listener = (event: Event) => {
            // oxlint-disable-next-line typescript/no-deprecated
            if (event.cancelBubble) {
              apply()
            } else if (isWritable(value)) {
              // What the user picked: one value, or the list of them under
              // `multiple`
              value(
                select.multiple
                  ? Array.from(select.selectedOptions, option => option.value)
                  : select.value
              )
            }
          }

          deferEffect(() => select.addEventListener('change', listener, true))
        }
      }
    }
  } else {
    setAttribute(select, name, value)
  }
}

/* @__NO_SIDE_EFFECTS__ */
export function select(attributes?: Attributes<'select'>) {
  return createElement('select', attributes, setSelectAttribute)
}
