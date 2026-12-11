import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { InquiryField } from './InquiryField'

afterEach(cleanup)

describe('InquiryField', () => {
  it('renders a required email input and associates the label', () => {
    render(
      <dl>
        <InquiryField
          id="inquiry-email"
          label="メールアドレス（必須）"
          name="email"
          fieldType="email"
          required
        />
      </dl>,
    )

    const emailInput = screen.getByLabelText('メールアドレス（必須）')

    expect(emailInput).toHaveAttribute('type', 'email')
    expect(emailInput).toHaveAttribute('name', 'email')
    expect(emailInput).toBeRequired()
  })

  it('renders a textarea with the configured rows', () => {
    render(
      <dl>
        <InquiryField
          id="inquiry-message"
          label="メッセージ本文"
          name="message"
          fieldType="textarea"
          rows={10}
        />
      </dl>,
    )

    const messageInput = screen.getByLabelText('メッセージ本文')

    expect(messageInput).toHaveAttribute('name', 'message')
    expect(messageInput).toHaveAttribute('rows', '10')
  })
})
