import {
  vi,
  describe,
  it,
  expect
} from 'vitest'
import { composeStories } from '@nanoviews/storybook'
import { render } from '@nanoviews/testing-library'
import { signal } from 'kida'
import type { Primitive } from '../types/index.js'
import { p } from '../../elements/elements.js'
import * as Stories from './text.stories.js'

const {
  StaticValue,
  ReactiveValue
} = composeStories(Stories)

describe('nanoviews', () => {
  describe('internals', () => {
    describe('elements', () => {
      describe('text', () => {
        it('should render static value', () => {
          const { container } = render(StaticValue())

          expect(container.textContent).toBe('Hello, world!')
        })

        it('should render reactive value', () => {
          const value = signal<Primitive>('Hello, world!')
          const { container } = render(ReactiveValue({
            value
          }))

          expect(container.textContent).toBe('Hello, world!')

          value('Hello, nanoviews!')

          expect(container.textContent).toBe('Hello, nanoviews!')
        })

        it('should be written only when the value changes', () => {
          const $plant = signal({
            name: 'Basil',
            watered: false
          })
          const { container } = render(() => (
            p()(() => $plant().name)
          ))
          const text = container.querySelector('p')!.firstChild as Text
          const write = vi.spyOn(CharacterData.prototype, 'data', 'set')

          $plant({
            name: 'Basil',
            watered: true
          })

          expect(write).not.toHaveBeenCalled()

          $plant({
            name: 'Mint',
            watered: true
          })

          expect(write).toHaveBeenCalledExactlyOnceWith('Mint')
          expect(text.data).toBe('Mint')
          write.mockRestore()
        })

        it('should render empty value as empty string, but keep zero', () => {
          const value = signal<Primitive>(null)
          const { container } = render(ReactiveValue({
            value
          }))

          expect(container.textContent).toBe('')

          value(undefined)

          expect(container.textContent).toBe('')

          value(0)

          expect(container.textContent).toBe('0')

          value('')

          expect(container.textContent).toBe('')
        })

        it('should render boolean value as empty string', () => {
          const value = signal<Primitive>(true)
          const { container } = render(ReactiveValue({
            value
          }))

          expect(container.textContent).toBe('')

          value('Hello, world!')

          expect(container.textContent).toBe('Hello, world!')

          value(false)

          expect(container.textContent).toBe('')
        })
      })
    })
  })
})
