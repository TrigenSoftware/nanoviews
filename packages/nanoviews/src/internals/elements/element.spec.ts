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
  screen,
  fireEvent
} from '@nanoviews/testing-library'
import {
  signal,
  effect
} from 'kida'
import * as Stories from './element.stories.js'
import { createElement } from './element.js'

const {
  StaticPrimitiveChild,
  ReactivePrimitiveChild,
  StaticPrimitiveAttribute,
  ReactivePrimitiveAttribute,
  Events,
  Children,
  NoChildren
} = composeStories(Stories)

describe('nanoviews', () => {
  describe('internals', () => {
    describe('elements', () => {
      describe('element', () => {
        it('should render static primitive child', () => {
          const { container } = render(StaticPrimitiveChild())

          expect(container.innerHTML).toBe('<b>Hello, world!</b>')
        })

        it('should render reactive primitive child', () => {
          const text = signal('Hello, world!')
          const { container } = render(ReactivePrimitiveChild({
            text
          }))

          expect(container.innerHTML).toBe('<b>Hello, world!</b>')

          text('Hello, nanoviews!')

          expect(container.innerHTML).toBe('<b>Hello, nanoviews!</b>')
        })

        it('should render bigint child', () => {
          const { container } = render(() => createElement('b')(
            9007199254740993n, ' ', signal(1n)
          ))

          expect(container.innerHTML).toBe('<b>9007199254740993 1</b>')
        })

        it('should render static primitive attribute', () => {
          const { container } = render(StaticPrimitiveAttribute())

          expect(container.innerHTML).toBe('<a href="#">Link!</a>')
        })

        it('should render reactive primitive attribute', () => {
          const href = signal<string | undefined>('#')
          const { container } = render(ReactivePrimitiveAttribute({
            href
          }))

          expect(container.innerHTML).toBe('<a href="#">Link!</a>')

          href('https://github.com/dangreen')

          expect(container.innerHTML).toBe('<a href="https://github.com/dangreen">Link!</a>')
        })

        it('should remove reactive attribute', () => {
          const href = signal<string | undefined>('#')
          const { container } = render(ReactivePrimitiveAttribute({
            href
          }))

          expect(container.innerHTML).toBe('<a href="#">Link!</a>')

          // @ts-expect-error - test case
          href(null)

          expect(container.innerHTML).toBe('<a>Link!</a>')

          href('#')

          expect(container.innerHTML).toBe('<a href="#">Link!</a>')

          href(undefined)

          expect(container.innerHTML).toBe('<a>Link!</a>')
        })

        it('should remove reactive fetchpriority from img and link', () => {
          const fetchPriority = signal<'high' | undefined>('high')
          const { container } = render(() => createElement('div')(
            createElement('img', {
              fetchPriority
            }),
            createElement('link', {
              fetchPriority
            })
          ))

          expect(container.innerHTML).toBe('<div><img fetchpriority="high"><link fetchpriority="high"></div>')

          fetchPriority(undefined)

          expect(container.innerHTML).toBe('<div><img><link></div>')
        })

        it('should render boolean reactive attribute', () => {
          const dataValue = signal<string | boolean>('#')
          const { container } = render(() => createElement('span', {
            'data-value': dataValue
          })('Data attribute test'))

          expect(container.innerHTML).toBe('<span data-value="#">Data attribute test</span>')

          dataValue(true)

          expect(container.innerHTML).toBe('<span data-value="true">Data attribute test</span>')

          dataValue(false)

          expect(container.innerHTML).toBe('<span data-value="false">Data attribute test</span>')
        })

        it('should remove boolean attribute on false', () => {
          const { container } = render(() => createElement('input', {
            type: 'checkbox',
            disabled: false,
            hidden: true
          }))

          expect(container.innerHTML).toBe('<input type="checkbox" hidden="true">')
        })

        it('should toggle reactive boolean attribute', () => {
          const disabled = signal(true)
          const { container } = render(() => createElement('button', {
            disabled
          })('Save'))
          const button = container.querySelector('button')!

          expect(button.disabled).toBe(true)

          disabled(false)

          expect(container.innerHTML).toBe('<button>Save</button>')
          expect(button.disabled).toBe(false)

          disabled(true)

          expect(container.innerHTML).toBe('<button disabled="true">Save</button>')
        })

        it('should keep false as a string on enumerated and aria attributes', () => {
          const hidden = signal(false)
          const { container } = render(() => createElement('div', {
            draggable: false,
            contentEditable: false,
            spellCheck: false,
            'aria-hidden': hidden
          })('Text'))

          expect(container.innerHTML).toBe('<div draggable="false" contenteditable="false" spellcheck="false" aria-hidden="false">Text</div>')

          hidden(true)

          expect(container.innerHTML).toBe('<div draggable="false" contenteditable="false" spellcheck="false" aria-hidden="true">Text</div>')
        })

        it('should handle events', () => {
          const onClick = vi.fn()
          const { container } = render(Events({
            onClick
          }))

          expect(container.innerHTML).toBe('<button>Click me!</button>')

          fireEvent.click(screen.getByRole('button'))

          expect(onClick).toHaveBeenCalled()
        })

        it('should type the targets of an event by the element', () => {
          createElement('input', {
            onInput(event) {
              expectTypeOf(event.target).toExtend<HTMLInputElement>()
              expectTypeOf(event.currentTarget).toExtend<HTMLInputElement>()
            },
            onKeyDown(event) {
              expectTypeOf(event.target).toExtend<HTMLInputElement>()
              expectTypeOf(event.currentTarget).toExtend<HTMLInputElement>()
            }
          })
        })

        it('should type an event by its own interface', () => {
          createElement('form', {
            onSubmit(event) {
              expectTypeOf(event.submitter).toEqualTypeOf<HTMLElement | null>()
              expectTypeOf(event.currentTarget).toExtend<HTMLFormElement>()
            }
          })
          createElement('input', {
            onBeforeInput(event) {
              expectTypeOf(event.data).toEqualTypeOf<string | null>()
              expectTypeOf(event.inputType).toEqualTypeOf<string>()
            }
          })
          createElement('video', {
            onEncrypted(event) {
              expectTypeOf(event.initDataType).toEqualTypeOf<string>()
            }
          })
        })

        it('should handle events that do not bubble', () => {
          const onFocus = vi.fn()
          const onPlay = vi.fn()
          const { container } = render(() => createElement('div')(
            createElement('input', {
              onFocus
            })(),
            createElement('video', {
              onPlay
            })()
          ))

          container.querySelector('input')!.dispatchEvent(new Event('focus'))
          container.querySelector('video')!.dispatchEvent(new Event('play'))

          expect(onFocus).toHaveBeenCalledTimes(1)
          expect(onPlay).toHaveBeenCalledTimes(1)
        })

        it('should handle capture events ahead of bubbling ones', () => {
          const calls: string[] = []
          const { container } = render(() => createElement('div', {
            onClickCapture: () => calls.push('outer capture'),
            onClick: () => calls.push('outer')
          })(
            createElement('button', {
              onClickCapture: () => calls.push('button capture'),
              onClick: () => calls.push('button')
            })()
          ))

          fireEvent.click(container.querySelector('button')!)

          expect(calls).toEqual([
            'outer capture',
            'button capture',
            'button',
            'outer'
          ])
        })

        it('should spell the double click prop the way the DOM spells the event', () => {
          const onDblClick = vi.fn()
          const { container } = render(() => createElement('button', {
            onDblClick
          })())

          fireEvent.dblClick(container.querySelector('button')!)

          expect(onDblClick).toHaveBeenCalledTimes(1)
        })

        it('should not read a pointer capture event as a capture handler', () => {
          const calls: string[] = []
          const { container } = render(() => createElement('div', {
            onGotPointerCaptureCapture: () => calls.push('capture')
          })(
            createElement('button', {
              onGotPointerCapture: () => calls.push('bubble')
            })()
          ))

          container.querySelector('button')!.dispatchEvent(
            new Event('gotpointercapture', {
              bubbles: true
            })
          )

          expect(calls).toEqual([
            'capture',
            'bubble'
          ])
        })

        it('should not subscribe the effect an event was dispatched from', () => {
          const $tick = signal(0)
          const reads: number[] = []
          let runs = 0
          const { container } = render(() => createElement('button', {
            onClick: () => reads.push($tick())
          })())
          const button = container.querySelector('button')!
          const stop = effect(() => {
            runs++
            $tick()
            button.click()
          })

          expect(runs).toBe(1)
          expect(reads).toEqual([0])

          $tick(1)

          // the handler read `$tick`, but it read it for itself: the effect
          // that dispatched the click is woken by its own dependency only
          expect(runs).toBe(2)
          expect(reads).toEqual([0, 1])

          stop()
        })

        it('should render children', () => {
          const { container } = render(Children())

          expect(container.innerHTML).toBe('<ul><li>One</li><li>Two</li><li>Three</li></ul>')
        })

        it('should render no elements without children', () => {
          const { container } = render(NoChildren())

          expect(container.innerHTML).toBe('<div><hr>^ hr, br &gt;<br>^ br, hr &gt;<hr></div>')
        })

        it('should render no nodes for empty and boolean children, but keep zero', () => {
          const { container } = render(() => createElement('div')(
            null,
            undefined,
            true,
            false,
            0
          ))

          expect(container.innerHTML).toBe('<div>0</div>')
          expect(container.childNodes.length).toBe(1)
        })
      })
    })
  })
})
