import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { FooterCopyright } from './FooterCopyright'

afterEach(cleanup)

describe('FooterCopyright', () => {
  it('displays the provided copyright notice', () => {
    render(<FooterCopyright copyright="© Example Company" />)

    expect(screen.getByText('© Example Company')).toBeInTheDocument()
  })
})
