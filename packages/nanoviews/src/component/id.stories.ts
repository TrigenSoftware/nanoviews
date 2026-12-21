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

interface EmailFieldProps {
  id?: string
}

const EmailField = component$((props: EmailFieldProps) => {
  const id = useId(props.id)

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

/** The id comes from outside, so a link to the field can name it: the hint follows it */
export const GivenId: Story = {
  render: () => EmailField({
    id: 'email'
  })
}
