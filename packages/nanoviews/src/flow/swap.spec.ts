import {
  describe,
  it,
  expect,
  vi
} from 'vitest'
import { composeStories } from '@nanoviews/storybook'
import { render } from '@nanoviews/testing-library'
import {
  signal,
  inject,
  provide
} from 'kida'
import { context$ } from '../component/context.js'
import { b } from '../elements/elements.js'
import * as Stories from './swap.stories.js'
import { swap_ } from './swap.js'

const {
  StaticValue,
  ReactiveValue
} = composeStories(Stories)

function Theme$() {
  return signal('light')
}

describe('nanoviews', () => {
  describe('flow', () => {
    describe('swap', () => {
      it('should render a static value', () => {
        const { container } = render(StaticValue())

        expect(container.innerHTML).toBe('<b>static</b>')
      })

      it('should call the render once for a static value without subscribing', () => {
        const render_ = vi.fn((value: string) => b()(value))
        const { container } = render(() => swap_('static', render_))

        expect(container.innerHTML).toBe('<b>static</b>')
        expect(render_).toHaveBeenCalledTimes(1)
      })

      it('should build the child anew on every change', () => {
        const tab = signal('list')
        const { container } = render(ReactiveValue({
          tab
        }))
        const [first] = container.getElementsByTagName('b')

        expect(container.innerHTML).toBe('<b>list</b>')

        tab('grid')

        expect(container.innerHTML).toBe('<i>grid</i>')

        // the child is rebuilt, not updated: the node the first value made
        // is gone rather than reused
        tab('list')

        expect(container.innerHTML).toBe('<b>list</b>')
        expect(container.getElementsByTagName('b')[0]).not.toBe(first)
      })

      it('should build the child of a static value within the context it is placed in', () => {
        const { container } = render(() => context$(provide(Theme$, signal('dark')))(
          swap_('static', () => b()(
            inject(Theme$)
          ))
        ))

        expect(container.innerHTML).toBe('<b>dark</b>')
      })
    })
  })
})
