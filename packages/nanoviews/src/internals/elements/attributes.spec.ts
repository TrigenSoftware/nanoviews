import {
  vi,
  describe,
  it,
  expect,
  expectTypeOf
} from 'vitest'
import { composeStories } from '@nanoviews/storybook'
import {
  render,
  screen
} from '@nanoviews/testing-library'
import { signal } from 'kida'
import { button } from '../../elements/elements.js'
import { input } from '../../elements/controls.js'
import { effect$ } from '../../component/effect.js'
import { show_ } from '../../flow/show.js'
import * as Stories from './attributes.stories.js'

const {
  AutoFocus,
  ReactiveAutoFocus,
  StaticStyle,
  ReactiveStyle,
  StyleCustomProperties,
  StyleMultiWordProperties,
  StyleChangingShape
} = composeStories(Stories)

describe('nanoviews', () => {
  describe('internals', () => {
    describe('elements', () => {
      describe('attributes', () => {
        describe('autoFocus', () => {
          it('should focus element by static value', () => {
            render(AutoFocus())

            const textbox = screen.getByRole('textbox')

            expect(textbox.ownerDocument.activeElement).toBe(textbox)
          })

          it('should focus element by reactive value', () => {
            render(ReactiveAutoFocus())

            const textbox = screen.getByRole('textbox')

            expect(textbox.ownerDocument.activeElement).toBe(textbox)
          })

          it('should not focus element by a false value', () => {
            const { container } = render(() => button({
              autoFocus: false
            })('Not focused'))
            const target = container.querySelector('button')!

            expect(target.ownerDocument.activeElement).not.toBe(target)
            expect(target.hasAttribute('autofocus')).toBe(false)
          })
        })

        describe('reactive value', () => {
          it('should be written only when it changes', () => {
            const $plant = signal({
              name: 'Basil',
              watered: false
            })
            const { container } = render(() => button({
              title: () => $plant().name,
              disabled: () => $plant().name === 'Mint'
            })('Water'))
            const target = container.querySelector('button')!
            const setAttribute = vi.spyOn(target, 'setAttribute')
            const removeAttribute = vi.spyOn(target, 'removeAttribute')

            $plant({
              name: 'Basil',
              watered: true
            })

            expect(setAttribute).not.toHaveBeenCalled()
            expect(removeAttribute).not.toHaveBeenCalled()

            $plant({
              name: 'Mint',
              watered: true
            })

            expect(setAttribute.mock.calls).toEqual([['title', 'Mint'], ['disabled', true]])
            expect(removeAttribute).not.toHaveBeenCalled()
          })
        })

        describe('style', () => {
          it('should render static value', () => {
            const { container } = render(StaticStyle())

            expect(container.innerHTML).toBe('<div style="color: green;">Hello, world!</div>')
          })

          it('should render reactive value', () => {
            const color = signal('green')
            const { container } = render(ReactiveStyle({
              color
            }))

            expect(container.innerHTML).toBe('<div style="color: green;">Hello, world!</div>')

            color('red')

            expect(container.innerHTML).toBe('<div style="color: red;">Hello, world!</div>')
          })

          it('should render custom properties', () => {
            const color = signal('green')
            const { container } = render(StyleCustomProperties({
              color
            }))

            expect(container.innerHTML).toBe('<div style="--accent: green; --gap: 4px;">Hello, world!</div>')

            color('red')

            expect(container.innerHTML).toBe('<div style="--accent: red; --gap: 4px;">Hello, world!</div>')
          })

          it('should render multi-word properties', () => {
            const color = signal('green')
            const { container } = render(StyleMultiWordProperties({
              color
            }))

            expect(container.innerHTML).toBe('<div style="background-color: green; font-size: 12px;">Hello, world!</div>')

            color('red')

            expect(container.innerHTML).toBe('<div style="background-color: red; font-size: 12px;">Hello, world!</div>')
          })

          it('should drop the properties the new object no longer names', () => {
            const bold = signal(true)
            const { container } = render(StyleChangingShape({
              bold
            }))

            expect(container.innerHTML).toBe('<div style="font-weight: bold; color: red;">Hello, world!</div>')

            bold(false)

            expect(container.innerHTML).toBe('<div style="color: blue;">Hello, world!</div>')

            bold(true)

            expect(container.innerHTML).toBe('<div style="color: red; font-weight: bold;">Hello, world!</div>')
          })
        })

        describe('ref', () => {
          it('should set ref', () => {
            const ref = signal<Element | null>(null)

            render(() => button({
              ref
            })('Click me!'))

            expect(ref()).toBeInstanceOf(HTMLButtonElement)
          })

          it('should drop the element on unmount', () => {
            const ref = signal<Element | null>(null)
            const { unmount } = render(() => button({
              ref
            })('Click me!'))

            expect(ref()).toBeInstanceOf(HTMLButtonElement)

            unmount()

            expect(ref()).toBe(null)
          })

          it('should take a signal of the element it sits on', () => {
            const ref = signal<HTMLButtonElement | null>(null)

            render(() => button({
              ref
            })('Click me!'))

            // the point of the precise type: no cast to reach the element's own
            // surface
            expectTypeOf(ref()).toEqualTypeOf<HTMLButtonElement | null>()
            expect(ref()!.type).toBe('submit')
          })

          it('should call a callback with the element, then with null on unmount', () => {
            const seen: (Element | null)[] = []
            const { unmount } = render(() => button({
              ref: (element: HTMLButtonElement | null) => {
                seen.push(element)
              }
            })('Click me!'))

            expect(seen).toHaveLength(1)
            expect(seen[0]).toBeInstanceOf(HTMLButtonElement)

            unmount()

            expect(seen).toEqual([
              expect.any(HTMLButtonElement),
              null
            ])
          })

          it('should keep the element while a `show_` hides it', () => {
            const $visible = signal(true)
            const ref = signal<Element | null>(null)
            const { unmount } = render(() => show_($visible, () => button({
              ref
            })('Click me!')))
            const target = screen.getByRole('button')

            $visible(false)

            expect(target.isConnected).toBe(false)
            expect(ref()).toBe(target)

            $visible(true)

            expect(target.isConnected).toBe(true)
            expect(ref()).toBe(target)

            unmount()

            expect(ref()).toBe(null)
          })

          it('should call a callback of a `show_` once for the element and once for the unmount', () => {
            const $visible = signal(true)
            const seen: (Element | null)[] = []
            const { unmount } = render(() => show_($visible, () => button({
              ref: (element) => {
                seen.push(element)
              }
            })('Click me!')))
            const target = screen.getByRole('button')

            $visible(false)
            $visible(true)
            unmount()

            expect(seen).toEqual([target, null])
          })

          it('should drop the element of a `show_` that was never shown on unmount', () => {
            const ref = signal<Element | null>(null)
            const { unmount } = render(() => show_(signal(false), () => button({
              ref
            })('Click me!')))

            expect(ref()).toBeInstanceOf(HTMLButtonElement)

            unmount()

            expect(ref()).toBe(null)
          })

          it('should stop an effect opened in a callback while a `show_` hides the element', () => {
            const $visible = signal(true)
            const log: string[] = []
            const { unmount } = render(() => show_($visible, () => button({
              ref: (element) => {
                if (element) {
                  effect$(() => {
                    log.push('start')

                    return () => log.push('stop')
                  })
                }
              }
            })('Click me!')))

            $visible(false)

            expect(log).toEqual(['start', 'stop'])

            $visible(true)

            expect(log).toEqual(['start', 'stop', 'start'])

            unmount()

            expect(log).toEqual(['start', 'stop', 'start', 'stop'])
          })

          it('should pass over an undefined ref', () => {
            const { container } = render(() => button({
              ref: undefined
            })('Click me!'))

            expect(container.innerHTML).toBe('<button>Click me!</button>')
          })

          it('should hand the element to every ref of a list, then null on unmount', () => {
            const ref = signal<Element | null>(null)
            const seen: (Element | null)[] = []
            const { unmount } = render(() => button({
              ref: [
                ref,
                (element) => {
                  seen.push(element)
                }
              ]
            })('Click me!'))
            const target = screen.getByRole('button')

            expect(ref()).toBe(target)
            expect(seen).toEqual([target])

            unmount()

            expect(ref()).toBe(null)
            expect(seen).toEqual([target, null])
          })

          it('should pass over an undefined ref in a list', () => {
            const ref = signal<Element | null>(null)

            render(() => button({
              ref: [undefined, ref]
            })('Click me!'))

            expect(ref()).toBeInstanceOf(HTMLButtonElement)
          })

          it('should take a list in a list', () => {
            const ref = signal<Element | null>(null)
            const nested = signal<Element | null>(null)

            render(() => button({
              ref: [ref, [nested, undefined]]
            })('Click me!'))

            expect(ref()).toBeInstanceOf(HTMLButtonElement)
            expect(nested()).toBe(ref())
          })

          it('should take a callback or a signal of the element, its tree or any element', () => {
            const seen: (Element | null)[] = []

            button({
              // an untyped arrow is typed as the element
              ref: element => element?.type
            })
            button({
              ref: element => seen.push(element)
            })
            button({
              ref: (element: HTMLButtonElement | null) => element
            })
            button({
              ref: (element: HTMLElement | null) => element
            })
            button({
              ref: (element: Element | null) => element
            })
            button({
              ref: signal<HTMLButtonElement | null>(null)
            })
            button({
              ref: signal<HTMLElement | null>(null)
            })
            button({
              ref: signal<Element | null>(null)
            })
            button({
              // so is an untyped arrow of a list
              ref: [element => element?.type, signal<HTMLElement | null>(null)]
            })
          })

          it('should reject a signal of a different element', () => {
            const ref = signal<HTMLInputElement | null>(null)

            button({
              // @ts-expect-error the button is not an input
              ref
            })('Click me!')
            button({
              // @ts-expect-error the button is not an input
              ref: [ref]
            })('Click me!')

            input({
              ref
            })
          })

          it('should reject a callback of a different element', () => {
            const ref = (element: HTMLInputElement | null) => element

            button({
              // @ts-expect-error the button is not an input
              ref
            })('Click me!')
            button({
              // @ts-expect-error the button is not an input
              ref: [ref]
            })('Click me!')

            input({
              ref
            })
          })
        })
      })
    })
  })
})
