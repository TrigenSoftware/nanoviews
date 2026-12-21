import type {
  Meta,
  StoryObj
} from '@nanoviews/storybook'
import {
  div,
  fragment,
  input,
  label,
  p
} from '../elements/index.js'
import { component$ } from './component.js'
import { useId } from './id.js'

const meta: Meta = {
  title: 'Component/Id'
}

export default meta

type Story = StoryObj<typeof meta>

const EmailField = component$(() => {
  const id = useId()

  return (
    div()(
      label({
        for: id
      })(
        'Email'
      ),
      input({
        id,
        type: 'email',
        'aria-describedby': `${id}-hint`
      }),
      p({
        id: `${id}-hint`
      })(
        'Only to sign in'
      )
    )
  )
})

/** Two of the same field: each label names its own input */
export const TwoFields: Story = {
  render: () => fragment(
    EmailField(),
    EmailField()
  )
}
