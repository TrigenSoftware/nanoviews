import {
  vi,
  describe,
  it,
  expect
} from 'vitest'
import { composeStories } from '@nanoviews/storybook'
import {
  render,
  screen,
  fireEvent
} from '@nanoviews/testing-library'
import { signal } from 'kida'
import {
  Indeterminate,
  form,
  input,
  textarea,
  select,
  option,
  fragment
} from '../index.js'
import * as Stories from './controls.stories.js'

const {
  TextInput,
  Textarea,
  TextareaDefaultValue,
  Checkbox,
  Select,
  MultipleSelect,
  SelectDefaultValue,
  DynamicOptions
} = composeStories(Stories)
// The observer of a select delivers a microtask later
const tick = () => Promise.resolve()

describe('nanoviews', () => {
  describe('elements', () => {
    describe('controls', () => {
      describe('input', () => {
        describe('value', () => {
          it('should bind the value both ways', () => {
            const value = signal('Hello, world!')

            render(TextInput({
              value
            }))

            const textbox = screen.getByRole<HTMLInputElement>('textbox')

            expect(textbox.value).toBe('Hello, world!')

            value('Hello, nanoviews!')

            expect(textbox.value).toBe('Hello, nanoviews!')

            fireEvent.input(textbox, {
              target: {
                value: 'user input'
              }
            })

            expect(textbox.value).toBe('user input')
            expect(value()).toBe('user input')
          })

          it('should run alongside a handler for the same event, in either order', () => {
            const seen: string[] = []
            const $bound = signal('')
            const $reversed = signal('')
            const { container } = render(() => fragment(
              input({
                value: $bound,
                onInput: () => seen.push(`bound:${$bound()}`)
              }),
              input({
                onInput: () => seen.push(`reversed:${$reversed()}`),
                value: $reversed
              })
            ))
            const [bound, reversed] = Array.from(container.querySelectorAll('input'))

            fireEvent.input(bound, {
              target: {
                value: 'a'
              }
            })
            fireEvent.input(reversed, {
              target: {
                value: 'b'
              }
            })

            // the binding runs before the handler whatever the key order was
            expect($bound()).toBe('a')
            expect($reversed()).toBe('b')
            expect(seen).toEqual([
              'bound:a',
              'reversed:b'
            ])
          })

          it('should put the value back when a capture handler stops the event', () => {
            const $value = signal('initial')
            const $reversed = signal('initial')
            const onInput = vi.fn()
            const onInputCapture = (event: Event) => event.stopPropagation()
            const { container } = render(() => fragment(
              input({
                value: $value,
                onInput,
                onInputCapture
              }),
              input({
                onInputCapture,
                onInput,
                value: $reversed
              }),
              input({
                value: () => 'read-only',
                onInputCapture
              })
            ))
            const [bound, reversed, readOnly] = Array.from(container.querySelectorAll('input'))

            for (const textbox of [bound, reversed, readOnly]) {
              fireEvent.input(textbox, {
                target: {
                  value: 'user input'
                }
              })
            }

            expect(bound.value).toBe('initial')
            expect($value()).toBe('initial')
            expect(reversed.value).toBe('initial')
            expect($reversed()).toBe('initial')
            expect(readOnly.value).toBe('read-only')
            expect(onInput).not.toHaveBeenCalled()
          })

          it('should follow a read-only accessor without writing back', () => {
            const $value = vi.fn(() => 'Hello, world!')
            const { container } = render(() => input({
              value: $value
            }))
            const textbox = container.querySelector('input')!

            expect(textbox.value).toBe('Hello, world!')

            fireEvent.input(textbox, {
              target: {
                value: 'user input'
              }
            })

            expect(textbox.value).toBe('user input')
            expect($value).not.toHaveBeenCalledWith('user input')
          })

          it('should take an empty value as an empty text', () => {
            const { container } = render(() => input({
              value: () => undefined
            }))

            expect(container.querySelector('input')!.value).toBe('')
          })

          it('should keep an empty value from a default set later', () => {
            const { container } = render(() => fragment(
              input({
                value: signal(''),
                defaultValue: 'fallback'
              }),
              textarea({
                value: '',
                defaultValue: 'fallback'
              })
            ))
            const textbox = container.querySelector('input')!
            const textarea_ = container.querySelector('textarea')!

            expect(textbox.value).toBe('')
            expect(textbox.defaultValue).toBe('fallback')
            expect(textarea_.value).toBe('')
            expect(textarea_.defaultValue).toBe('fallback')
          })

          it('should keep the caret in place when the value is rewritten', () => {
            const $value = signal('abc')
            const { container } = render(() => input({
              value: $value,
              onInput: () => $value(text => text.toUpperCase())
            }))
            const textbox = container.querySelector('input')!

            textbox.focus()
            textbox.value = 'abxc'
            textbox.setSelectionRange(1, 3, 'backward')
            fireEvent.input(textbox)

            expect($value()).toBe('ABXC')
            expect(textbox.value).toBe('ABXC')
            expect(textbox.selectionStart).toBe(1)
            expect(textbox.selectionEnd).toBe(3)
            expect(textbox.selectionDirection).toBe('backward')
          })

          it('should keep the caret at the end when the value is rewritten into a longer one', () => {
            const $value = signal('')
            const { container } = render(() => input({
              value: $value,
              onInput: () => $value(text => text.replace(/\d{4}(?=\d)/, '$& '))
            }))
            const textbox = container.querySelector('input')!

            textbox.focus()
            textbox.value = '12345'
            fireEvent.input(textbox)

            expect(textbox.value).toBe('1234 5')
            expect(textbox.selectionStart).toBe(6)
            expect(textbox.selectionEnd).toBe(6)
          })

          it('should set a plain value', () => {
            const { container } = render(() => input({
              value: 'Hello, world!'
            }))
            const textbox = container.querySelector('input')!

            expect(textbox.value).toBe('Hello, world!')
            expect(textbox.hasAttribute('value')).toBe(false)

            fireEvent.input(textbox, {
              target: {
                value: 'user input'
              }
            })

            expect(textbox.value).toBe('user input')
          })

          it('should put the value of a range back when a bound that has cut it changes', () => {
            const $max = signal(100)
            const $volume = signal('150')
            const { container } = render(() => input({
              type: 'range',
              max: $max,
              value: $volume
            }))
            const range = container.querySelector('input')!

            expect(range.value).toBe('100')

            $max(200)

            expect(range.value).toBe('150')
            expect($volume()).toBe('150')
          })

          it('should put the value of a range back when its type is an accessor', () => {
            const $max = signal(100)
            const { container } = render(() => input({
              type: () => 'range',
              max: $max,
              value: signal('150')
            }))

            $max(200)

            expect(container.querySelector('input')!.value).toBe('150')
          })

          it('should take the value of a range before its bounds', () => {
            const { container } = render(() => input({
              type: 'range',
              value: signal('150'),
              max: 200
            }))

            expect(container.querySelector('input')!.value).toBe('150')
          })

          it('should leave a plain value where the user has moved it when a bound changes', () => {
            const $max = signal(100)
            const { container } = render(() => input({
              type: 'range',
              max: $max,
              value: 20
            }))
            const range = container.querySelector('input')!

            fireEvent.input(range, {
              target: {
                value: '60'
              }
            })
            $max(200)

            expect(range.value).toBe('60')
          })

          it('should leave the text of another type when its bounds change', () => {
            const $max = signal(100)
            const { container } = render(() => input({
              type: 'number',
              max: $max,
              value: () => '1'
            }))
            const field = container.querySelector('input')!

            fireEvent.input(field, {
              target: {
                value: '15'
              }
            })
            $max(200)

            expect(field.value).toBe('15')
          })

          it('should follow a default value one way', () => {
            const $default = signal('a')
            const { container } = render(() => input({
              defaultValue: $default
            }))
            const textbox = container.querySelector('input')!

            expect(textbox.value).toBe('a')
            expect(textbox.defaultValue).toBe('a')

            $default('b')

            expect(textbox.defaultValue).toBe('b')

            fireEvent.input(textbox, {
              target: {
                value: 'typed'
              }
            })

            expect($default()).toBe('b')
          })

          it('should reset a form to the default values', () => {
            const { container } = render(() => form()(
              input({
                defaultValue: 'static'
              }),
              input({
                type: 'checkbox',
                defaultChecked: true
              })
            ))
            const [textbox, checkbox] = Array.from(container.querySelectorAll('input'))

            expect(textbox.value).toBe('static')
            expect(checkbox.checked).toBe(true)

            fireEvent.input(textbox, {
              target: {
                value: 'typed'
              }
            })
            fireEvent.change(checkbox, {
              target: {
                checked: false
              }
            })

            container.querySelector('form')!.reset()

            expect(textbox.value).toBe('static')
            expect(checkbox.checked).toBe(true)
          })
        })

        describe('checked', () => {
          it('should bind the checked state both ways', () => {
            const checked = signal<boolean | typeof Indeterminate>(true)

            render(Checkbox({
              checked
            }))

            const checkbox = screen.getByRole<HTMLInputElement>('checkbox')

            expect(checkbox.checked).toBe(true)

            checked(false)

            expect(checkbox.checked).toBe(false)

            fireEvent.change(checkbox, {
              target: {
                checked: true
              }
            })

            expect(checkbox.checked).toBe(true)
            expect(checked()).toBe(true)
          })

          it('should set the indeterminate state', () => {
            const checked = signal<boolean | typeof Indeterminate>(Indeterminate)

            render(Checkbox({
              checked
            }))

            const checkbox = screen.getByRole<HTMLInputElement>('checkbox')

            expect(checkbox.indeterminate).toBe(true)

            checked(false)

            expect(checkbox.indeterminate).toBe(false)
            expect(checkbox.checked).toBe(false)
          })

          it('should be checked by a click on the indeterminate state', () => {
            const checked = signal<boolean | typeof Indeterminate>(true)

            render(Checkbox({
              checked
            }))

            const checkbox = screen.getByRole<HTMLInputElement>('checkbox')

            checked(Indeterminate)

            expect(checkbox.indeterminate).toBe(true)

            fireEvent.click(checkbox)

            expect(checkbox.indeterminate).toBe(false)
            expect(checkbox.checked).toBe(true)
            expect(checked()).toBe(true)
          })

          it('should put the check back when a capture handler stops the event', () => {
            const $checked = signal(true)

            render(() => input({
              type: 'checkbox',
              checked: $checked,
              onChangeCapture: event => event.stopPropagation()
            }))

            const checkbox = screen.getByRole<HTMLInputElement>('checkbox')

            fireEvent.click(checkbox)

            expect(checkbox.checked).toBe(true)
            expect($checked()).toBe(true)
          })

          it('should follow a read-only accessor without writing back', () => {
            const $checked = vi.fn(() => true)
            const { container } = render(() => input({
              type: 'checkbox',
              checked: $checked
            }))
            const checkbox = container.querySelector('input')!

            expect(checkbox.checked).toBe(true)

            fireEvent.change(checkbox, {
              target: {
                checked: false
              }
            })

            expect(checkbox.checked).toBe(false)
            expect($checked).not.toHaveBeenCalledWith(false)
          })

          it('should keep the indeterminate state under a default', () => {
            const $default = signal(true)
            const { container } = render(() => input({
              type: 'checkbox',
              checked: Indeterminate,
              defaultChecked: $default
            }))
            const checkbox = container.querySelector('input')!

            expect(checkbox.indeterminate).toBe(true)
            expect(checkbox.checked).toBe(false)
            expect(checkbox.defaultChecked).toBe(true)

            $default(false)

            expect(checkbox.indeterminate).toBe(true)
            expect(checkbox.defaultChecked).toBe(false)
          })

          it('should set the indeterminate state by a plain value', () => {
            const { container } = render(() => input({
              type: 'checkbox',
              checked: Indeterminate
            }))
            const checkbox = container.querySelector('input')!

            expect(checkbox.indeterminate).toBe(true)
            expect(checkbox.checked).toBe(false)
          })

          it('should set a plain value', () => {
            const { container } = render(() => input({
              type: 'checkbox',
              checked: true
            }))
            const checkbox = container.querySelector('input')!

            expect(checkbox.checked).toBe(true)
            expect(checkbox.hasAttribute('checked')).toBe(false)
          })
        })

        describe('other attributes', () => {
          it('should keep the other reactive attributes bound', () => {
            const $placeholder = signal('Name')
            const $disabled = signal(false)
            const { container } = render(() => input({
              placeholder: $placeholder,
              disabled: $disabled,
              class: ['field', () => $disabled() && 'field_disabled']
            }))
            const textbox = container.querySelector('input')!

            expect(textbox.placeholder).toBe('Name')
            expect(textbox.disabled).toBe(false)
            expect(textbox.className).toBe('field')

            $placeholder('Full name')
            $disabled(true)

            expect(textbox.placeholder).toBe('Full name')
            expect(textbox.disabled).toBe(true)
            expect(textbox.className).toBe('field field_disabled')
          })
        })
      })

      describe('select', () => {
        it('should bind the value both ways', () => {
          const value = signal('green')

          render(Select({
            value
          }))

          const combobox = screen.getByRole<HTMLSelectElement>('combobox')

          expect(combobox.value).toBe('green')

          value('red')

          expect(combobox.value).toBe('red')

          fireEvent.change(combobox, {
            target: {
              value: 'blue'
            }
          })

          expect(combobox.value).toBe('blue')
          expect(value()).toBe('blue')
        })

        it('should bind the values of a multiple select both ways', () => {
          const values = signal(['green', 'blue'])

          render(MultipleSelect({
            values
          }))

          expect(screen.getAllByRole<HTMLOptionElement>('option', {
            selected: true
          })).toHaveLength(2)

          const listbox = screen.getByRole<HTMLSelectElement>('listbox')

          fireEvent.change(listbox, {
            target: {
              value: 'blue'
            }
          })

          expect(screen.getAllByRole<HTMLOptionElement>('option', {
            selected: true
          })).toHaveLength(1)
          expect(values()).toEqual(['blue'])
        })

        it('should put the value back when a capture handler stops the event', () => {
          const $value = signal<string | undefined>('2')
          const { container } = render(() => select({
            value: $value,
            onChangeCapture: event => event.stopPropagation()
          })(
            option({
              value: '1'
            })('One'),
            option({
              value: '2'
            })('Two'),
            option({
              value: '3'
            })('Three')
          ))
          const control = container.querySelector('select')!
          const pick = () => fireEvent.change(control, {
            target: {
              value: '3'
            }
          })

          pick()

          expect(control.value).toBe('2')
          expect($value()).toBe('2')

          // No option of the value: the first one shows, as after the build
          $value(undefined)
          pick()

          expect(control.value).toBe('1')
          expect($value()).toBe(undefined)
        })

        it('should follow a read-only accessor without writing back', () => {
          const $selected = vi.fn(() => 'green')
          const { container } = render(() => select({
            value: $selected
          })(
            option({
              value: 'red'
            })('Red'),
            option({
              value: 'green'
            })('Green'),
            option({
              value: 'blue'
            })('Blue')
          ))
          const combobox = container.querySelector('select')!

          expect(combobox.value).toBe('green')

          fireEvent.change(combobox, {
            target: {
              value: 'blue'
            }
          })

          expect(combobox.value).toBe('blue')
          expect($selected).not.toHaveBeenCalledWith('blue')
        })

        it('should select a plain value once the options are in', async () => {
          const { container } = render(() => select({
            value: 'blue'
          })(
            option({
              value: 'red'
            })('Red'),
            option({
              value: 'green'
            })('Green'),
            option({
              value: 'blue'
            })('Blue')
          ))

          await tick()

          expect(container.querySelector('select')!.value).toBe('blue')
        })

        it('should select the options built later', async () => {
          const value = signal('blue')
          const options = signal(['red'])

          render(DynamicOptions({
            value,
            options
          }))

          const combobox = screen.getByRole<HTMLSelectElement>('combobox')

          options([
            'red',
            'green',
            'blue'
          ])
          await tick()

          expect(combobox.value).toBe('blue')

          value('green')

          expect(combobox.value).toBe('green')
        })

        it('should follow the value of an option', async () => {
          const value = signal('blue')
          const $option = signal('red')
          const { container } = render(() => select({
            value
          })(
            option({
              value: 'green'
            })('Green'),
            option({
              value: $option
            })('Changing')
          ))
          const combobox = container.querySelector('select')!

          expect(combobox.value).toBe('green')

          $option('blue')
          await tick()

          expect(combobox.value).toBe('blue')
        })

        it('should set a default value once the options are in', async () => {
          const { container } = render(SelectDefaultValue())
          const combobox = container.querySelector('select')!

          await tick()

          expect(combobox.value).toBe('green')
          expect(container.querySelector('option[value="green"]')!.hasAttribute('selected')).toBe(true)
        })

        it('should reset a form to the default value', async () => {
          const { container } = render(() => form()(
            select({
              defaultValue: 'green'
            })(
              option({
                value: 'red'
              })('Red'),
              option({
                value: 'green'
              })('Green')
            )
          ))
          const combobox = container.querySelector('select')!

          await tick()

          expect(combobox.value).toBe('green')

          fireEvent.change(combobox, {
            target: {
              value: 'red'
            }
          })

          expect(combobox.value).toBe('red')

          container.querySelector('form')!.reset()

          expect(combobox.value).toBe('green')
        })

        it('should follow a default value one way', () => {
          const $default = signal('red')
          const { container } = render(() => select({
            defaultValue: $default
          })(
            option({
              value: 'red'
            })('Red'),
            option({
              value: 'green'
            })('Green')
          ))
          const combobox = container.querySelector('select')!

          expect(combobox.value).toBe('red')

          $default('green')

          expect(container.querySelector('option[value="green"]')!.hasAttribute('selected')).toBe(true)

          fireEvent.change(combobox, {
            target: {
              value: 'red'
            }
          })

          expect($default()).toBe('green')
        })

        it('should follow the text of an option without a value', async () => {
          const $label = signal('red')
          const { container } = render(() => select({
            value: 'blue'
          })(
            option()('green'),
            option()($label)
          ))
          const combobox = container.querySelector('select')!

          await tick()

          expect(combobox.value).toBe('green')

          $label('blue')
          await tick()

          expect(combobox.value).toBe('blue')
        })

        it('should build a select without a value', () => {
          const onChange = vi.fn()
          const { container } = render(() => select({
            onChange
          })(
            option({
              value: 'a'
            })('A'),
            option({
              value: 'b'
            })('B')
          ))
          const combobox = container.querySelector('select')!

          fireEvent.change(combobox, {
            target: {
              value: 'b'
            }
          })

          expect(onChange).toHaveBeenCalledTimes(1)
          expect(combobox.value).toBe('b')
        })
      })

      describe('types', () => {
        it('should tie the shape of the value to the control', () => {
          input({
            value: 'text'
          })
          input({
            type: 'number',
            value: 5
          })
          input({
            type: 'number',
            // @ts-expect-error what the user types is a string
            value: signal(5)
          })
          input({
            type: 'checkbox',
            checked: Indeterminate
          })
          input({
            type: 'checkbox',
            // @ts-expect-error only the Indeterminate symbol is the third state
            checked: Symbol('other')
          })
          textarea({
            // @ts-expect-error what the user types is a string
            value: signal(5)
          })
          select({
            value: signal('a')
          })
          select({
            multiple: true,
            value: signal(['a'])
          })
          select({
            // @ts-expect-error a single select holds one value
            value: signal(['a'])
          })
          select({
            multiple: true,
            // @ts-expect-error a multiple select holds a list
            value: signal('a')
          })
          select({
            multiple: signal(true),
            value: signal<string | readonly string[]>('a')
          })
          select({
            multiple: () => false,
            value: ['a']
          })
        })
      })

      describe('textarea', () => {
        it('should bind the value both ways', () => {
          const value = signal('Hello, world!')

          render(Textarea({
            value
          }))

          const textbox = screen.getByRole<HTMLTextAreaElement>('textbox')

          expect(textbox.value).toBe('Hello, world!')

          value('Hello, nanoviews!')

          expect(textbox.value).toBe('Hello, nanoviews!')

          fireEvent.input(textbox, {
            target: {
              value: 'user input'
            }
          })

          expect(textbox.value).toBe('user input')
          expect(value()).toBe('user input')
        })

        it('should set a default value as the text', () => {
          const { container } = render(TextareaDefaultValue())
          const textbox = container.querySelector('textarea')!

          expect(textbox.value).toBe('Default Value')
          expect(textbox.textContent).toBe('Default Value')
        })

        it('should reset a form to the default value', () => {
          const { container } = render(() => form()(
            textarea({
              defaultValue: 'text'
            })
          ))
          const textbox = container.querySelector('textarea')!

          fireEvent.input(textbox, {
            target: {
              value: 'typed'
            }
          })

          container.querySelector('form')!.reset()

          expect(textbox.value).toBe('text')
        })
      })
    })
  })
})
