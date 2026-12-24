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
import {
  button,
  div
} from './elements.js'
import { defineCustomEvent } from './customEvents.js'

declare module 'nanoviews' {
  interface CustomEvents {
    onDoublePress: (count: number) => void
    onReplaced: () => void
  }
}

const unwatch = vi.fn()

defineCustomEvent('onDoublePress', (element, handler) => {
  let count = 0
  const onPress = () => {
    if (++count % 2 === 0) {
      handler(count)
    }
  }

  element.addEventListener('click', onPress)

  return () => {
    element.removeEventListener('click', onPress)
    unwatch()
  }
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

        it('should run the cleanup when the element is unmounted', () => {
          const { unmount } = render(() => div({
            onDoublePress() {}
          })())

          unwatch.mockClear()
          unmount()

          expect(unwatch).toHaveBeenCalledTimes(1)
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
            expectTypeOf(element).toEqualTypeOf<HTMLElement | SVGElement>()
            expectTypeOf(handler).toEqualTypeOf<() => void>()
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
