import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { InquirySubmit } from './InquirySubmit'

afterEach(cleanup)

describe('InquirySubmit', () => {
  it('renders a submit button', () => {
    render(<InquirySubmit />)

    expect(screen.getByRole('button', { name: '送信' })).toHaveAttribute(
      'type',
      'submit',
    )
  })
})
