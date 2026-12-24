import {
  vi,
  describe,
  it,
  expect,
  expectTypeOf
} from 'vitest'
import { render } from '@nanoviews/testing-library'
import {
  effect,
  signal
} from 'kida'
import {
  circle,
  svg
} from '../svg/index.js'
import { effect$ } from '../component/index.js'
import { if_ } from '../flow/index.js'
import {
  button,
  div
} from './elements.js'
import { defineCustomEvent } from './customEvents.js'

declare module 'nanoviews' {
  interface CustomEvents {
    onDoublePress: (count: number) => void
    onFocused: () => void
    onReplaced: () => void
  }
}

defineCustomEvent('onDoublePress', (element, handler) => {
  let count = 0

  element.addEventListener('click', () => {
    if (++count % 2 === 0) {
      handler(count)
    }
  })
})

function press(element: Element) {
  element.dispatchEvent(new Event('click'))
}

describe('nanoviews', () => {
  describe('elements', () => {
    describe('customEvents', () => {
      describe('defineCustomEvent', () => {
        it('should call the handler of an element', () => {
          const onDoublePress = vi.fn()
          const { container } = render(() => button({
            onDoublePress
          })('Press twice'))
          const target = container.querySelector('button')!

          press(target)

          expect(onDoublePress).not.toHaveBeenCalled()

          press(target)

          expect(onDoublePress).toHaveBeenCalledExactlyOnceWith(2)
          expect(container.innerHTML).toBe('<button>Press twice</button>')
        })

        it('should call the handler of an SVG element', () => {
          const onDoublePress = vi.fn()
          const { container } = render(() => svg()(
            circle({
              onDoublePress
            })
          ))
          const target = container.querySelector('circle')!

          press(target)
          press(target)

          expect(onDoublePress).toHaveBeenCalledExactlyOnceWith(2)
        })

        it('should listen from the start, as the handler of a DOM event does', () => {
          const onFocus = vi.fn()
          const onFocused = vi.fn()

          defineCustomEvent('onFocused', (element, handler) => {
            element.addEventListener('focus', handler)
          })
          render(() => button({
            autoFocus: true,
            onFocus,
            onFocused
          })())

          expect(onFocus).toHaveBeenCalledTimes(1)
          expect(onFocused).toHaveBeenCalledTimes(1)
        })

        it('should keep an effect of the definition with the element', () => {
          const $shown = signal(true)
          const start = vi.fn()
          const stop = vi.fn()

          defineCustomEvent('onReplaced', () => {
            effect$(() => {
              start()

              return stop
            })
          })
          render(() => if_($shown)(
            () => div({
              onReplaced() {}
            })()
          ))

          expect(start).toHaveBeenCalledTimes(1)
          expect(stop).not.toHaveBeenCalled()

          $shown(false)

          expect(start).toHaveBeenCalledTimes(1)
          expect(stop).toHaveBeenCalledTimes(1)
        })

        it('should not subscribe the effect the handler was called from', () => {
          const $tick = signal(0)
          const reads: number[] = []
          let runs = 0
          const { container } = render(() => button({
            onDoublePress: () => reads.push($tick())
          })())
          const target = container.querySelector('button')!
          const stop = effect(() => {
            runs++
            press(target)
            press(target)
          })

          $tick(1)

          expect(runs).toBe(1)
          expect(reads).toEqual([0])

          stop()
        })

        it('should replace the event defined under the same name', () => {
          const first = vi.fn()
          const second = vi.fn()

          defineCustomEvent('onReplaced', first)
          defineCustomEvent('onReplaced', second)
          render(() => div({
            onReplaced() {}
          })())

          expect(first).not.toHaveBeenCalled()
          expect(second).toHaveBeenCalledTimes(1)
        })

        it('should infer the types from `CustomEvents`', () => {
          const onText = (text: string) => text
          const onTriplePress = () => {}

          defineCustomEvent('onReplaced', (element, handler) => {
            expectTypeOf(element).toExtend<HTMLElement | SVGElement>()
            expectTypeOf(handler).toEqualTypeOf<() => void>()
            element.addEventListener('pointerdown', (event) => {
              expectTypeOf(event).toEqualTypeOf<PointerEvent>()
            })
          })

          div({
            onDoublePress: count => expectTypeOf(count).toEqualTypeOf<number>(),
            onReplaced: undefined
          })
          button({
            // @ts-expect-error The handler takes a number
            onDoublePress: onText
          })
          button({
            // @ts-expect-error The event is not in `CustomEvents`
            onTriplePress
          })
          // @ts-expect-error The event is not in `CustomEvents`
          defineCustomEvent('onTriplePress', () => {})
        })
      })
    })
  })
})
