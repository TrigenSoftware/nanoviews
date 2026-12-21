import {
  describe,
  it,
  expect
} from 'vitest'
import { composeStories } from '@nanoviews/storybook'
import {
  render,
  screen
} from '@nanoviews/testing-library'
import * as Stories from './id.stories.js'

const {
  TwoFields,
  GivenId
} = composeStories(Stories)

describe('nanoviews', () => {
  describe('component', () => {
    describe('useId', () => {
      it('should wire the elements of each component to each other', () => {
        render(TwoFields())

        const [first, second] = screen.getAllByRole('textbox', {
          name: 'Email',
          description: 'Only to sign in'
        })

        expect(first.id).not.toBe(second.id)
      })

      it('should give ids of their own to two apps on one page', () => {
        render(TwoFields())
        render(TwoFields())

        const ids = Array.from(document.querySelectorAll('[id]'), element => element.id)

        expect(ids).toHaveLength(8)
        expect(new Set(ids).size).toBe(8)
      })

      it('should keep to the id it is given', () => {
        render(GivenId())

        const field = screen.getByRole('textbox', {
          name: 'Email',
          description: 'Only to sign in'
        })

        expect(field.id).toBe('email')
      })
    })
  })
})
